// Essai de la fabrication à 300 dpi (branche essai-300ppp, jamais fusionnée, refusée en production) : rejoue sur le vrai serveur
// les requêtes capturées du site (album de 50 pages carré, 36 pages A4, photos d'essai de 2600 px sur Cloudinary).
//   ?fn=essai300&cas=carre50|a4_36&etape=morceaux&de=0&a=5   → morceaux fabriqués par PDFShift, en parallèle
//   ?fn=essai300&cas=…&etape=couverture                       → couverture Print API (un seul fichier)
//   ?fn=essai300&cas=…&etape=assembler&parts=[…]               → assemblage pdf-lib + Vercel Blob
const crypto = require('crypto');
const CAP = require('./essai300.json');
const run = body => new Promise(resolve => {
  const req = { method: 'POST', headers: { origin: 'https://noustalgie.fr', 'x-forwarded-for': 'essai-' + crypto.randomBytes(4).toString('hex') }, body };
  const res = { c: 200, setHeader() {}, status(c) { this.c = c; return this; }, json(j) { resolve({ code: this.c, j }); }, end() { resolve({ code: this.c }); } };
  Promise.resolve().then(() => require('../generate-pdf')(req, res)).catch(e => resolve({ code: 'exception', e: String(e && e.stack || e) }));
});
module.exports = async (req, res) => {
  if (process.env.VERCEL_ENV === 'production') return res.status(404).json({ error: 'Not found' });
  const q = req.query || {}, cas = CAP[q.cas];
  if (!cas) return res.status(400).json({ error: 'cas=carre50|a4_36' });
  const t0 = Date.now();
  if (q.etape === 'morceaux') {
    const de = +q.de || 0, a = Math.min(cas.parts.length, +q.a || cas.parts.length);
    const out = await Promise.all(cas.parts.slice(de, a).map(async b => { const t = Date.now(), r = await run(b); return { from: b.part, ms: Date.now() - t, ...r }; }));
    return res.json({ ms: Date.now() - t0, out });
  }
  if (q.etape === 'couverture') return res.json({ ms: Date.now() - t0, ...(await run(cas.cover)) });
  if (q.etape === 'assembler') {
    const parts = JSON.parse(q.parts);
    const b = { mode: 'merge', kind: 'pa-inner', albumPages: cas.parts[0].albumPages, book: cas.parts[0].book, parts };
    return res.json({ ms: Date.now() - t0, ...(await run(b)) });
  }
  return res.status(400).json({ error: 'etape=morceaux|couverture|assembler' });
};
