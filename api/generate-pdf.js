// api/generate-pdf.js — HTML de l'album → PDF 21×21 cm (ou A4 portrait 21×29,7 cm) via PDFShift
// Mode "url" (v2) : PDFShift héberge le PDF, puis Cloudinary en garde une copie.
// Aucun fichier lourd ne transite par Vercel → plus de limite de 4,5 Mo, photos en pleine qualité.
const https = require('https');
const crypto = require('crypto');
const { isAllowedOrigin, applyCors, rateLimit, parseBody } = require('./_lib/security');
const { uploadRemote, pdfProof, checkProof } = require('./_lib/cloudinary');
const PA = require('./_lib/printapi');
const Blob = require('./_lib/blob');

// Fichiers Print API (fond perdu compris) : pages intérieures, couverture d'un seul tenant, affiche 30 × 40, cadre 15 × 15, aimant 5 × 5
const PA_KINDS = {
  'pa-inner': (album, book) => ({ pages: PA.innerCount(album), format: PA.INNER_MM[book] }),
  'pa-cover': (album, book) => ({ pages: 1, format: `${PA.coverWidthMm(PA.innerCount(album), book)}mmx${PA.COVER_H[book]}mm` }),
  affiche: () => ({ pages: 1, format: '300mmx400mm' }),
  cadre: () => ({ pages: 1, format: '156mmx156mm' }),
  aimant: () => ({ pages: 1, format: '56mmx56mm' }),
};

const MAX_HTML = 4 * 1024 * 1024;

/* ── Fichiers d'impression à 300 dpi, en morceaux ──
   PDFShift refuse un PDF de plus de 15 Mo : les pages intérieures (et le livre complet quand Prodigi l'imprime) sont fabriquées par
   morceaux de quelques pages, photos à pleine définition (mode url + part = n° de la première page du morceau dans le fichier), puis
   assemblées ici (mode merge) avec pdf-lib et déposées sur Vercel Blob (Cloudinary gratuit refuse plus de 10 Mo).
   Chaque morceau porte une preuve (n° de première page, nombre de pages) : l'assemblage n'accepte que des morceaux faits ici,
   contigus, au bon format et au bon total de pages, puis signe le fichier assemblé comme un fichier fait d'un seul tenant. */
const PART_KINDS = ['pa-inner', 'full'];
const partTag = (K, album, book, from, pages) => `part:${K}:${album}:${book}:${from}:${pages}`;
const PART_HOST = /^https:\/\/pdfshift[a-z0-9.-]*\.amazonaws\.com\//;   // morceaux hébergés par PDFShift (paramètre filename)
const MM = mm => mm * 72 / 25.4;
function download(url, max) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout: 30000 }, r => {
      if (r.statusCode !== 200) { r.resume(); return reject(new Error(`téléchargement ${r.statusCode}`)); }
      const ch = []; let n = 0;
      r.on('data', c => { n += c.length; if (n > max) { req.destroy(); reject(new Error('morceau trop lourd')); } else ch.push(c); });
      r.on('end', () => resolve(Buffer.concat(ch)));
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('téléchargement trop long')); });
    req.on('error', reject);
  });
}
async function merge(res, { kind, albumPages, parts }, book) {
  const K = PART_KINDS.includes(kind) ? kind : null, album = parseInt(albumPages, 10);
  if (!K || ![24, 36, 50].includes(album)) return res.status(400).json({ error: 'Fichier d’impression invalide.' });
  if (!Blob.configured()) return res.status(500).json({ error: 'Stockage des fichiers indisponible.' });
  const want = K === 'pa-inner' ? PA_KINDS['pa-inner'](album, book) : { pages: album, format: book === 'a4' ? '210mmx297mm' : '210mmx210mm' };
  const P = (Array.isArray(parts) ? parts : []).map(p => ({ url: String((p && p.url) || ''), from: parseInt(p && p.from, 10), pages: parseInt(p && p.pages, 10), proof: p && p.proof }))
    .sort((a, b) => a.from - b.from);
  if (!P.length || P.length > 60) return res.status(400).json({ error: 'Fichier d’impression invalide.' });
  let next = 0;
  for (const p of P) {
    if (!PART_HOST.test(p.url) || p.from !== next || !(p.pages >= 1) || !checkProof(p.url, partTag(K, album, book, p.from, p.pages), p.proof)) return res.status(400).json({ error: 'Morceau du fichier invalide.' });
    next += p.pages;
  }
  if (next !== want.pages) return res.status(400).json({ error: 'Nombre de pages invalide.' });
  const [W, H] = want.format.replace(/mm/g, '').split('x').map(Number).map(MM);
  const { PDFDocument } = require('pdf-lib');
  const files = await Promise.all(P.map(p => download(p.url, 16 * 1024 * 1024)));
  const out = await PDFDocument.create();
  for (let i = 0; i < P.length; i++) {
    const src = await PDFDocument.load(files[i], { updateMetadata: false });
    if (src.getPageCount() !== P[i].pages) throw new Error(`morceau ${i} : ${src.getPageCount()} pages au lieu de ${P[i].pages}`);
    for (const pg of await out.copyPages(src, src.getPageIndices())) {
      const { width, height } = pg.getSize();
      if (Math.abs(width - W) > 3 || Math.abs(height - H) > 3) throw new Error(`morceau ${i} : page de ${width.toFixed(1)} × ${height.toFixed(1)} pt au lieu de ${W.toFixed(1)} × ${H.toFixed(1)}`);
      out.addPage(pg);
    }
  }
  out.setProducer('Noustalgie'); out.setCreator('Noustalgie');
  const bytes = Buffer.from(await out.save({ useObjectStreams: false }));   // PDF 1.4 classique, sans flux d'objets : lu par tous les flux d'impression
  const ref = `album-${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(5).toString('hex')}`;
  const b = await Blob.put(`pdf/${ref}-${K}.pdf`, bytes, 'application/pdf');
  // Même preuve qu'un fichier fait d'un seul tenant : create-checkout.js n'y voit pas de différence
  const tag = K === 'pa-inner' ? `pa-inner:${album}` + (book === 'a4' ? ':a4' : '') : (book === 'a4' ? `a4:${album}` : album);
  return res.json({ url: b.url, pages: next, kind: K, proof: pdfProof(b.url, tag), size: bytes.length, parts: P.length });
}

function pdfshift(payloadObj, key) {
  const payload = Buffer.from(JSON.stringify(payloadObj));
  return new Promise((resolve, reject) => {
    const r2 = https.request({
      hostname: 'api.pdfshift.io', path: '/v3/convert/pdf', method: 'POST',
      headers: { Authorization: 'Basic ' + Buffer.from('api:' + key).toString('base64'), 'Content-Type': 'application/json', 'Content-Length': payload.length },
      timeout: 52000,
    }, r => {
      const chunks = [];
      r.on('data', c => chunks.push(c));
      r.on('end', () => resolve({ status: r.statusCode, body: Buffer.concat(chunks) }));
    });
    r2.on('error', reject);
    r2.on('timeout', () => { r2.destroy(); reject(new Error('Timeout PDFShift')); });
    r2.write(payload); r2.end();
  });
}

module.exports = async (req, res) => {
  applyCors(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).end();
  if (!isAllowedOrigin(req)) return res.status(403).json({ error: 'Origine non autorisée.' });
  // Un livre imprimé à 300 dpi demande une douzaine d'appels (morceaux, couverture, objets, assemblage), relances comprises
  if (!rateLimit(req, 'pdf', 80, 10 * 60 * 1000)) return res.status(429).json({ error: 'Trop de demandes, réessayez dans quelques minutes.' });

  try {
    const body = parseBody(req);
    const { html, mode, kind, albumPages, spineMm, book: livre, part } = body;
    const book = PA.bookOf(livre);   // 'a4' : livre A4 portrait, sinon carré
    if (mode === 'merge') return await merge(res, body, book);
    if (!html || typeof html !== 'string') return res.status(400).json({ error: 'HTML manquant' });
    if (html.length > MAX_HTML) return res.status(413).json({ error: 'Album trop lourd.' });
    const KEY = process.env.PDFSHIFT_API_KEY;
    if (!KEY) return res.status(500).json({ error: 'Configuration PDF incomplète.' });

    const base = { source: html, format: book === 'a4' ? '210mmx297mm' : '210mmx210mm', margin: '0', use_print: true, sandbox: false };

    if (mode === 'url') {
      const pages = (html.match(/class="page"/g) || []).length;
      // kind : 'full' (livre complet, format historique) · 'cover' (dos + tranche + face) · 'inner' (pages intérieures) · fichiers Print API (PA_KINDS)
      const pa = Object.prototype.hasOwnProperty.call(PA_KINDS, kind);
      const K = kind === 'cover' || kind === 'inner' || pa ? kind : 'full';
      const album = parseInt(albumPages, 10);
      let format = base.format, tag = pages;
      const from = part == null ? null : parseInt(part, 10);
      if (from != null) {
        // Morceau d'un fichier d'impression : pages from à from + pages - 1 du fichier, assemblées ensuite (mode merge)
        if (!PART_KINDS.includes(K) || ![24, 36, 50].includes(album)) return res.status(400).json({ error: 'Fichier d’impression invalide.' });
        const want = K === 'pa-inner' ? PA_KINDS['pa-inner'](album, book) : { pages: album, format: base.format };
        if (!(from >= 0) || !(pages >= 1) || from + pages > want.pages) return res.status(400).json({ error: 'Morceau du fichier invalide.' });
        const ref = `album-${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(5).toString('hex')}`;
        const out = await pdfshift({ ...base, format: want.format, filename: `${ref}-${K}-${from}.pdf`, wait_for: 'nstReady' }, KEY);
        let j = null; try { j = JSON.parse(out.body.toString()); } catch (e) {}
        const lourd = out.status === 400 && /document is ([\d.]+) ?Mb/i.exec(out.body.toString());
        if (lourd) return res.status(413).json({ error: 'too_big', sizeMb: parseFloat(lourd[1]) });
        if (out.status === 429) return res.status(429).json({ error: 'busy' });
        if (out.status !== 200 || !j || !j.url) throw new Error(`PDFShift ${out.status}: ${out.body.toString().slice(0, 300)}`);
        return res.json({ url: j.url, from, pages, kind: K, proof: pdfProof(j.url, partTag(K, album, book, from, pages)), size: j.filesize || null });
      }
      if (pa) {
        if (![24, 36, 50].includes(album)) return res.status(400).json({ error: 'Nombre de pages invalide.' });
        const want = PA_KINDS[K](album, book);
        if (pages !== want.pages) return res.status(400).json({ error: 'Fichier d’impression invalide.' });
        // La preuve porte le format du livre : un fichier A4 ne passe pas pour un carré (ni l'inverse) au paiement
        format = want.format; tag = `${K}:${album}` + (book === 'a4' && (K === 'pa-inner' || K === 'pa-cover') ? ':a4' : '');
      } else if (K === 'full') {
        if (![24, 36, 50].includes(pages)) return res.status(400).json({ error: 'Nombre de pages invalide.' });
        if (book === 'a4') tag = `a4:${pages}`;
      } else {
        if (book === 'a4') return res.status(400).json({ error: 'Fichier d’impression invalide.' });   // ancienne version à tranche (Prodigi) : carré seulement
        if (![24, 36, 50].includes(album)) return res.status(400).json({ error: 'Nombre de pages invalide.' });
        if (K === 'inner' && pages !== album - 2) return res.status(400).json({ error: 'Pages intérieures invalides.' });
        if (K === 'cover') {
          const w = Number(spineMm);
          if (pages !== 1 || !(w >= 2 && w <= 60)) return res.status(400).json({ error: 'Couverture invalide.' });
          format = `${(420 + w).toFixed(2)}mmx210mm`;
        }
        tag = `${K}:${album}`;
      }
      const ref = `album-${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(5).toString('hex')}`;
      const out = await pdfshift({ ...base, format, filename: ref + (K === 'full' ? '' : '-' + K) + '.pdf', wait_for: 'nstReady' }, KEY);
      let j = null; try { j = JSON.parse(out.body.toString()); } catch (e) {}
      // PDF au-delà de la limite de PDFShift : la taille réelle permet au site de relancer avec des photos plus légères
      const lourd = out.status === 400 && /document is ([\d.]+) ?Mb/i.exec(out.body.toString());
      if (lourd) { console.error('generate-pdf: PDF trop lourd,', lourd[1], 'Mo'); return res.status(413).json({ error: 'too_big', sizeMb: parseFloat(lourd[1]) }); }
      if (out.status !== 200 || !j || !j.url) throw new Error(`PDFShift ${out.status}: ${out.body.toString().slice(0, 300)}`);
      // Copie durable chez nous (30 jours, cf. cron cleanup) : Cloudinary, ou Vercel Blob au-delà de 10 Mo (limite de Cloudinary en
      // formule gratuite). Si les deux échouent, le lien PDFShift reste valable.
      const nom = ref + (K === 'full' ? '' : '-' + K) + '.pdf';
      const copy = j.filesize > 10e6 ? null : await uploadRemote({ url: j.url, resourceType: 'raw', folder: 'noustalgie/pdf', publicId: nom });
      let url = copy && copy.secure_url;
      if (!url && Blob.configured()) try { url = (await Blob.put('pdf/' + nom, await download(j.url, 16 * 1024 * 1024), 'application/pdf')).url; } catch (e) { console.error('generate-pdf: copie Blob,', e.message); }
      url = url || j.url;
      return res.json({ url, pages, kind: K, proof: pdfProof(url, tag), size: j.filesize || null });
    }

    // Ancien mode (compatibilité) : PDF renvoyé en base64
    const out = await pdfshift(base, KEY);
    if (out.status !== 200) throw new Error(`PDFShift ${out.status}: ${out.body.toString().slice(0, 300)}`);
    return res.json({ pdf: out.body.toString('base64') });
  } catch (e) {
    console.error('generate-pdf:', e.message);
    return res.status(500).json({ error: 'La génération du PDF a échoué.' });
  }
};
