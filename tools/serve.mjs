// Petit serveur local pour tester dist/ comme en ligne : http://localhost:4321
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = +process.env.PORT || 4321;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg' };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.extname(p) && !p.endsWith('/')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIST, p);
  if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); return res.end(fs.readFileSync(path.join(DIST, '404.html'))); }
    // même politique de sécurité (CSP) qu'en ligne, lue dans dist/_headers (sans la redirection https)
    let csp = ''; try { csp = (fs.readFileSync(path.join(DIST, '_headers'), 'utf8').match(/Content-Security-Policy: (.+)/) || [])[1] || ''; } catch (_) {}
    const h = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }; if (csp) h['Content-Security-Policy'] = csp.replace(/; upgrade-insecure-requests/, '');
    res.writeHead(200, h);
    res.end(buf);
  });
}).listen(PORT, () => console.log(`Site local : http://localhost:${PORT}`));
