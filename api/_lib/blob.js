// api/_lib/blob.js — Vercel Blob : stockage des PDF d'impression trop lourds pour Cloudinary (10 Mo au plus en formule gratuite).
// Store « noustalgie-impression » (Francfort, public), relié au projet : variable BLOB_READ_WRITE_TOKEN.
// Mêmes requêtes que le module officiel @vercel/blob (API version 13), écrit à la main : le module tire des dépendances signalées
// vulnérables (npm audit, décembre 2026). Envoi, liste et suppression seulement.
const https = require('https');

const API = 'https://vercel.com/api/blob';
const token = () => process.env.BLOB_READ_WRITE_TOKEN || '';
const configured = () => !!token();

function call(method, pathAndQuery, body, headers) {
  return new Promise(resolve => {
    const u = new URL(API + pathAndQuery);
    const req = https.request({ hostname: u.hostname, path: u.pathname + u.search, method, timeout: 55000,
      headers: Object.assign({ authorization: 'Bearer ' + token(), 'x-api-version': '13', 'x-vercel-blob-store-id': token().split('_')[3] || '' },
        body ? { 'content-length': body.length } : {}, headers || {}) }, r => {
      const ch = []; r.on('data', c => ch.push(c));
      r.on('end', () => { const raw = Buffer.concat(ch).toString(); let j = null; try { j = JSON.parse(raw); } catch (e) {} resolve({ status: r.statusCode, body: j, raw }); });
    });
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, body: null, raw: 'timeout' }); });
    req.on('error', e => resolve({ status: 0, body: null, raw: 'réseau: ' + e.message }));
    if (body) req.write(body);
    req.end();
  });
}

// Envoi public, nom rendu unique par un suffixe aléatoire : renvoie { url, pathname, … }
async function put(pathname, buf, contentType) {
  const r = await call('PUT', '/?' + new URLSearchParams({ pathname }), buf, {
    'x-vercel-blob-access': 'public', 'x-add-random-suffix': '1', 'x-content-type': contentType || 'application/octet-stream',
    'x-content-length': String(buf.length), 'x-cache-control-max-age': '2592000' });
  if (r.status === 200 && r.body && r.body.url) return r.body;
  throw new Error(`Vercel Blob ${r.status}: ${String(r.raw).slice(0, 200)}`);
}

// Une page de la liste (1000 fichiers au plus) : { blobs: [{ url, pathname, size, uploadedAt }], cursor, hasMore }
async function list(prefix, cursor) {
  const q = new URLSearchParams({ limit: '1000' });
  if (prefix) q.set('prefix', prefix);
  if (cursor) q.set('cursor', cursor);
  const r = await call('GET', '?' + q.toString());
  return r.status === 200 && r.body && Array.isArray(r.body.blobs) ? r.body : null;
}

async function del(urls) {
  if (!urls || !urls.length) return true;
  const b = Buffer.from(JSON.stringify({ urls }));
  const r = await call('POST', '/delete', b, { 'content-type': 'application/json' });
  return r.status === 200;
}

module.exports = { configured, put, list, del };
