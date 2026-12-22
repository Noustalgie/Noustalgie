// Serveur de test du parcours de commande : les vraies fonctions api/generate-pdf.js et api/create-checkout.js,
// avec PDFShift, Cloudinary, Vercel Blob, Stripe et Print API simulés (aucun appel réseau, aucune commande).
// Lancé par outils/parcours-commande.py ; écrit son port sur la sortie standard.
const http = require('http'), https = require('https'), path = require('path'), { EventEmitter } = require('events');
const { Readable } = require('stream');
const R = path.join(__dirname, '..') + '/';
const { PDFDocument } = require('pdf-lib');
Object.assign(process.env, { CLOUDINARY_CLOUD_NAME: 'daxkn7pyb', CLOUDINARY_API_KEY: 'k', CLOUDINARY_API_SECRET: 'secret-parcours', PDFSHIFT_API_KEY: 'p',
  STRIPE_SECRET_KEY: 'sk_test', PRINTAPI_CLIENT_ID: 'c', PRINTAPI_SECRET: 's', PROMO_CODES: 'MOITIE:50', BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_pn0gzrd7trvtdgd4_parcours' });
delete process.env.NOTIFY_EMAIL; delete process.env.RESEND_API_KEY;

let dernierStripe = null, n = 0, basseDef = 0;   // basseDef : photos glissées dans le PDF en data: (version écran) faute de version HD
// PDF simulés : ce que PDFShift a « fabriqué » (pages, format), téléchargé ensuite par l'assemblage ; fichiers déposés sur Vercel Blob,
// relus avec pdf-lib (nombre et taille des pages, renvoyés au test par /__dernier)
const pdfs = {}, blobs = {}, MMPT = mm => mm * 72 / 25.4;
async function fauxPdf({ pages, format }) {
  const [w, h] = String(format).replace(/mm/g, '').split('x').map(Number).map(MMPT), d = await PDFDocument.create();
  for (let i = 0; i < pages; i++) d.addPage([w, h]);
  return Buffer.from(await d.save());
}
https.request = (opts, cb) => {
  const req = new EventEmitter(), ch = [];
  req.write = b => { ch.push(Buffer.isBuffer(b) ? b : Buffer.from(String(b))); }; req.setTimeout = () => {}; req.destroy = () => {};
  req.end = () => setImmediate(async () => {
    const raw = Buffer.concat(ch), body = raw.toString(), ici = `https://${opts.hostname}${opts.path}`;
    let out = {}, status = 200, bin = null;
    if (opts.hostname === 'api.pdfshift.io') {
      const q = JSON.parse(body), pages = (String(q.source).match(/class="page"/g) || []).length;
      // Morceau de plus de 8 pages : refusé comme trop lourd (plus de 15 Mo chez PDFShift), le site doit le couper en deux
      if (/-(pa-inner|full)-\d+\.pdf$/.test(q.filename || '') && pages > 8) { status = 400; out = { success: false, error: `Document size too big: the document is ${(pages * 1.9).toFixed(1)} Mb` }; }
      else { const url = `https://pdfshift.s3.amazonaws.com/parcours/${++n}.pdf`; pdfs[url] = { pages, format: q.format }; out = { url, filesize: 4000000 }; }
    }
    else if (opts.method === 'GET' && pdfs[ici]) bin = await fauxPdf(pdfs[ici]);
    else if (opts.hostname === 'vercel.com' && opts.method === 'PUT') {
      const pathname = new URLSearchParams(opts.path.split('?')[1]).get('pathname').replace(/\.pdf$/, `-${++n}.pdf`);
      const url = `https://pn0gzrd7trvtdgd4.public.blob.vercel-storage.com/${pathname}`, d = await PDFDocument.load(raw);
      blobs[url] = { pages: d.getPageCount(), tailles: [...new Set(d.getPages().map(pg => { const t = pg.getSize(); return `${(t.width * 25.4 / 72).toFixed(1)}x${(t.height * 25.4 / 72).toFixed(1)}`; }))] };
      out = { url, pathname };
    }
    else if (opts.hostname === 'api.cloudinary.com' && /\/image\/upload$/.test(opts.path)) out = { public_id: `noustalgie/photos/relais/${++n}` };   // photo relayée (/api/tools?fn=photo)
    else if (opts.hostname === 'api.cloudinary.com') { const id = new URLSearchParams(body).get('public_id'); out = { secure_url: `https://res.cloudinary.com/daxkn7pyb/raw/upload/v1/noustalgie/pdf/${id}` }; }
    else if (opts.hostname === 'api.stripe.com' && /^\/v1\/coupons\//.test(opts.path)) {
      // Cartes cadeaux : CADEAUTEST0001 valable, CADEAUDEJA0001 déjà utilisée, tout autre code inconnu
      const id = opts.path.split('/').pop(), c = { id, object: 'coupon', amount_off: 4999, currency: 'eur', max_redemptions: 1, metadata: { type: 'cadeau' } };
      if (id === 'CADEAUTEST0001') out = Object.assign(c, { valid: true, times_redeemed: 0 });
      else if (id === 'CADEAUDEJA0001') out = Object.assign(c, { valid: false, times_redeemed: 1 });
      else { status = 404; out = { error: { message: 'No such coupon' } }; }
    }
    else if (opts.hostname === 'api.stripe.com') { dernierStripe = Object.fromEntries(new URLSearchParams(body)); out = { id: 'cs_test_parcours', url: 'https://checkout.stripe.com/c/pay/cs_test_parcours' }; }
    else if (/printapi/.test(opts.hostname)) out = opts.path === '/v2/oauth' ? { access_token: 't', expires_in: 14400 } : {};
    // Vraie réponse en flux, par petits paquets comme sur le réseau : une lettre accentuée coupée entre deux paquets doit rester lisible
    const buf = bin || Buffer.from(JSON.stringify(out)), taille = bin ? 65536 : 100, paquets = [];
    for (let i = 0; i < buf.length; i += taille) paquets.push(buf.subarray(i, i + taille));
    const res = Readable.from(paquets, { objectMode: false }); res.statusCode = status; res.headers = {};
    cb(res);
  });
  return req;
};
https.get = (u, o, cb) => {
  if (typeof o === 'function') { cb = o; o = {}; }
  if (typeof u === 'string') { const x = new URL(u); u = Object.assign({ hostname: x.hostname, path: x.pathname + x.search }, o); }
  const r = https.request(Object.assign({ method: 'GET' }, u), cb); r.end(); return r;
};

const H = { '/api/generate-pdf': require(R + 'api/generate-pdf.js'), '/api/create-checkout': require(R + 'api/create-checkout.js'), '/api/promo': require(R + 'api/tools.js'),
  '/api/sign-upload': require(R + 'api/tools.js'), '/api/tools': require(R + 'api/tools.js') };

// IA simulée (réponse au format OpenAI) : légendes, histoire ; « panne » renvoie une erreur 500 comme un OpenAI indisponible
let ia = 'ok';
const HISTOIRE = { title: 'Emma & Hugo', chapters: ['Le début', 'Nos jours ordinaires', 'Ce qu’on construit', 'Et maintenant', 'Toujours'].map(t => ({ title: t, text: 'Un texte de test écrit par l’IA simulée pour ce chapitre.' })),
  notes: Array.from({ length: 8 }, (_, i) => `Mot doux ${i + 1}`), love: Array.from({ length: 8 }, (_, i) => `Chose ${i + 1}`), quote: 'Une citation.', film: 'Un film.',
  disputes: ['Le lait', 'La série', 'La route', 'Le chauffage'], wishlist: ['Un voyage', 'Un lever de soleil', 'Danser', 'Cuisiner', 'Relire ce livre', 'Continuer'],
  weather: 'Beau temps.', letter: 'Une lettre.', journal_prompt: 'Écrivez ici.', closing: 'À suivre.' };
function reponseIA(body) {
  const txt = JSON.stringify(body.messages || '');
  const m = txt.match(/with exactly (\d+) items/);
  const contenu = m ? { items: Array.from({ length: +m[1] }, (_, i) => ({ caption: `Légende ${i + 1}`, scene: 'une scène de test' })) } : HISTOIRE;
  return { choices: [{ message: { content: JSON.stringify(contenu) } }] };
}
const alertes = [];
http.createServer((rq, rs) => {
  let data = ''; rq.on('data', c => data += c); rq.on('end', () => {
    const u = new URL(rq.url, 'http://x'), envoyer = (code, j) => { rs.writeHead(code, { 'Content-Type': 'application/json' }); rs.end(JSON.stringify(j)); };
    if (u.pathname === '/__dernier') { const d = { stripe: dernierStripe, alertes: alertes.splice(0), basse_def: basseDef, blobs: Object.assign({}, blobs) }; dernierStripe = null; basseDef = 0; for (const k in blobs) delete blobs[k]; return envoyer(200, d); }
    let body = {}; try { body = JSON.parse(data || '{}'); } catch (e) {}
    if (u.searchParams.get('fn') === 'alerte') { alertes.push(body); return envoyer(200, { ok: true }); }
    if (u.pathname === '/__ia') { ia = u.searchParams.get('mode') || 'ok'; return envoyer(200, { ia }); }
    if (u.pathname === '/api/chat' || u.pathname === '/api/compose') return ia === 'panne' ? envoyer(500, { error: { message: 'Service IA indisponible.' } }) : envoyer(200, reponseIA(body));
    if (u.pathname === '/api/generate-pdf' && typeof body.html === 'string' && (!body.kind || body.kind === 'pa-inner')) basseDef = Math.max(basseDef, (body.html.match(/<img[^>]+src="data:image/g) || []).length);
    const h = H[u.pathname]; if (!h) return envoyer(200, {});
    const req = { method: rq.method, headers: { origin: 'https://noustalgie.fr', 'x-forwarded-for': '10.0.' + (++n % 250) + '.1' }, body, query: Object.fromEntries(u.searchParams), url: rq.url };
    if (u.pathname === '/api/promo') req.query.fn = 'promo';
    if (u.pathname === '/api/sign-upload') req.query.fn = 'sign-upload';
    const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this; }, json(j) { envoyer(this.code, j); return this; }, end() { rs.writeHead(this.code); rs.end(); return this; }, send(t) { rs.writeHead(this.code); rs.end(String(t)); return this; } };
    Promise.resolve(h(req, res)).catch(e => envoyer(500, { error: e.message }));
  });
}).listen(0, '127.0.0.1', function () { console.log(this.address().port); });
