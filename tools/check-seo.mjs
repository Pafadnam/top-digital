// Contrôle SEO de dist/ : à lancer après chaque build (npm run check).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'assets') walk(p); } else if (f.endsWith('.html')) files.push(p); } })(DIST);

const exists = href => { const u = href.split('#')[0].split('?')[0]; if (!u) return true; const f = path.join(DIST, u.endsWith('/') ? u + 'index.html' : u); return fs.existsSync(f); };
const text = h => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const linkedFrom = {}, pageRel = [];
let problems = 0; const titles = new Map(), descs = new Map();
const rows = [];
for (const f of files) {
  const rel = '/' + path.relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  const h = fs.readFileSync(f, 'utf8');
  const issues = [];
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  const noindex = /noindex/.test(robots);
  const tlen = title.replace(/&[a-z#0-9]+;/g, 'x').length, dlen = desc.replace(/&[a-z#0-9]+;/g, 'x').length;
  if (!noindex && (tlen < 50 || tlen > 60)) issues.push(`titre de ${tlen} caractères (50 à 60 conseillés)`);
  if (dlen < 110 || dlen > 170) issues.push(`description de ${dlen} caractères (110 à 170 conseillés)`);
  const main = (h.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const h1 = (main.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) issues.push(`${h1} balises H1 (1 attendue)`);
  if (!/<link rel="canonical" href="https:\/\//.test(h)) issues.push('pas de canonique absolue');
  if (!/<html lang="fr/.test(h)) issues.push('langue absente');
  const ld = (h.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/) || [])[1];
  let types = [];
  try { const j = JSON.parse(ld); types = (j['@graph'] || [j]).map(x => [].concat(x['@type']).join('+')); } catch (e) { issues.push('JSON-LD invalide : ' + e.message); }
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) issues.push('image sans alt');
  for (const m of h.matchAll(/href="(\/[^"]*)"/g)) if (!exists(m[1])) issues.push('lien cassé ' + m[1]);
  const words = text(main).split(' ').length;
  if (!noindex && rel !== '/mentions-legales/' && words < 250) issues.push(`seulement ${words} mots`);
  if (!noindex) { if (titles.has(title)) issues.push('titre en double avec ' + titles.get(title)); titles.set(title, rel); if (descs.has(desc)) issues.push('description en double'); descs.set(desc, rel); }
  problems += issues.length;
  rows.push({ page: rel, mots: words, titre: tlen, desc: dlen, schema: types.join(', '), ok: issues.length ? '✗ ' + issues.join(' ; ') : '✓' });
}
for (const [r, ni] of pageRel) if (!ni && r !== '/' && !(linkedFrom[r] && linkedFrom[r].size)) { problems++; rows.push({ page: r, ok: '✗ page orpheline (aucun lien vers elle)' }); }
for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'favicon.ico', 'site.webmanifest', 'assets/img/og-image.png']) if (!fs.existsSync(path.join(DIST, f))) { problems++; rows.push({ page: f, ok: '✗ fichier manquant' }); }
const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].length;
console.table(rows);
console.log(`Sitemap : ${locs} adresses. ${problems ? problems + ' point(s) à corriger.' : 'Aucun problème détecté.'}`);
process.exitCode = problems ? 1 : 0;
