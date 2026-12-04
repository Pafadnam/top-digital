// Génère favicon, icônes, logo carré et image de partage (Open Graph) à partir du logo vectoriel.
// Usage : npm run images
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG = path.join(ROOT, 'assets', 'img');
const STATIC = path.join(ROOT, 'static');
fs.mkdirSync(IMG, { recursive: true }); fs.mkdirSync(STATIC, { recursive: true });

// Emblème : le T et ses pixels (repris du logo)
const MARK_INNER = `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="353" x2="250" y2="0"><stop offset="0" stop-color="#0A3FC2"/><stop offset=".45" stop-color="#0B5CF5"/><stop offset="1" stop-color="#00AEEF"/></linearGradient></defs>
<rect x="-70" y="3" width="57" height="57" fill="#0B5CF5"/><rect x="-60" y="73" width="46" height="46" fill="#3A7BFF"/><rect x="-133" y="31" width="44" height="44" fill="#0B5CF5"/><rect x="-122" y="-50" width="34" height="34" fill="#00AEEF"/><rect x="-188" y="-6" width="31" height="31" fill="#00AEEF"/><path d="M0,0 H250 L220.88,80 H100 V316.60 L0,353 Z" fill="url(#g)"/>`;
const markSvg = (size, bg, pad = 0.12) => {
  const vb = 438, p = vb * pad, s = vb + 2 * p;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-188 - p} ${-67.5 - p} ${s} ${s}">${bg ? `<rect x="${-188 - p}" y="${-67.5 - p}" width="${s}" height="${s}" rx="${s * 0.18}" fill="${bg}"/>` : ''}${MARK_INNER}</svg>`;
};

// Logo complet (texte TOP Digital) extrait de l'en-tête
const header = fs.readFileSync(path.join(ROOT, 'src', 'partials', 'header.html'), 'utf8');
const wm = header.match(/<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" role="img" aria-label="TOP Digital"[\s\S]*?<\/svg>/)[0]
  .replace(/style="fill:var\(--logo-ink\)"/g, 'fill="#FFFFFF"').replace(/ role="img" aria-label="TOP Digital" focusable="false"/, '');
const wmInner = wm.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
 <radialGradient id="bg" cx=".72" cy=".38" r=".9"><stop offset="0" stop-color="#0B1F55"/><stop offset=".55" stop-color="#040B1F"/><stop offset="1" stop-color="#02060F"/></radialGradient>
 <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A7BFF" stop-opacity="0"/><stop offset=".5" stop-color="#3A7BFF" stop-opacity=".22"/><stop offset="1" stop-color="#3A7BFF" stop-opacity="0"/></linearGradient>
 <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#8CAAFF" stroke-opacity=".10"/></pattern>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/><rect width="1200" height="630" fill="url(#grid)"/>
<polygon points="520,0 640,0 360,630 240,630" fill="url(#beam)"/><polygon points="860,0 920,0 640,630 580,630" fill="url(#beam)" opacity=".6"/>
<svg x="70" y="78" width="760" height="150" viewBox="-114.29 -245.00 1412.24 275.69">${wmInner}</svg>
<text x="74" y="318" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="58" fill="#FFFFFF">Votre image, au top du digital.</text>
<text x="76" y="384" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#9FD9FF">Sites internet · Logos · Graphisme · Motion design</text>
<rect x="74" y="446" width="520" height="62" rx="31" fill="#0B5CF5"/>
<text x="104" y="487" font-family="Arial, sans-serif" font-weight="700" font-size="27" fill="#FFFFFF">Agence digitale · Ouagadougou</text>
<text x="76" y="572" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#C9D6F2">Dès 75 000 FCFA · livré en 7 jours · WhatsApp +226 01 21 71 81</text>
</svg>`;

const out = (f, buf) => { fs.writeFileSync(f, buf); console.log('✓', path.relative(ROOT, f), buf.length, 'octets'); };
const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

fs.writeFileSync(path.join(IMG, 'favicon.svg'), markSvg(64, '#040B1F', 0.1));
out(path.join(IMG, 'logo-512.png'), await png(markSvg(512, '#040B1F', 0.14)));
out(path.join(IMG, 'apple-touch-icon.png'), await png(markSvg(180, '#040B1F', 0.14)));
out(path.join(IMG, 'icon-192.png'), await png(markSvg(192, '#040B1F', 0.14)));
out(path.join(IMG, 'og-image.png'), await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toBuffer());
fs.writeFileSync(path.join(IMG, 'logo-topdigital.svg'), wm.replace(/fill="#FFFFFF"/g, 'fill="#0A1E52"'));

// favicon.ico (PNG 32×32 dans un conteneur ICO)
const p32 = await png(markSvg(32, '#040B1F', 0.08));
const ico = Buffer.alloc(22); ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt8(0, 8); ico.writeUInt8(0, 9); ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(p32.length, 14); ico.writeUInt32LE(22, 18);
out(path.join(STATIC, 'favicon.ico'), Buffer.concat([ico, p32]));

fs.writeFileSync(path.join(STATIC, 'site.webmanifest'), JSON.stringify({
  name: 'TOP Digital · Agence digitale', short_name: 'TOP Digital', lang: 'fr', start_url: '/', display: 'standalone',
  background_color: '#040B1F', theme_color: '#040B1F',
  icons: [{ src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/logo-512.png', sizes: '512x512', type: 'image/png' }, { src: '/assets/img/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
}, null, 2));
console.log('✓ images prêtes');
