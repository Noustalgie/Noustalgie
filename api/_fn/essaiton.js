// Essai du ton des textes (branche essai-ton, jamais fusionnée, refusée en production) : consignes capturées du site, ancienne et
// nouvelle, envoyées au vrai modèle par la vraie route /api/chat.   ?fn=essaiton&v=ancien|nouveau&k=0|1
const crypto = require('crypto');
const CAP = require('./essaiton.json');
module.exports = async (req, res) => {
  if (process.env.VERCEL_ENV === 'production') return res.status(404).json({ error: 'Not found' });
  const q = req.query || {}, b = (CAP[q.v] || [])[+q.k || 0];
  if (!b) return res.status(400).json({ error: 'v=ancien|nouveau&k=0|1' });
  const out = await new Promise(resolve => {
    const rq = { method: 'POST', headers: { origin: 'https://noustalgie.fr', 'x-forwarded-for': 'essai-' + crypto.randomBytes(4).toString('hex') }, body: b };
    const rs = { c: 200, setHeader() {}, status(c) { this.c = c; return this; }, json(j) { resolve({ code: this.c, j }); }, end() { resolve({ code: this.c }); }, send(s) { resolve({ code: this.c, s }); } };
    Promise.resolve().then(() => require('../chat')(rq, rs)).catch(e => resolve({ code: 'exception', e: String(e) }));
  });
  let texte = null; try { texte = JSON.parse(out.j.choices[0].message.content); } catch (e) {}
  return res.json({ code: out.code, texte: texte || out });
};
