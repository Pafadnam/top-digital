// Active ou désactive le mode maintenance, puis régénère le site.
//   npm run maintenance:on   → message de maintenance pour les visiteurs
//   npm run maintenance:off  → site normal
//   npm run maintenance:on -- "15 décembre"  → avec une date de retour
// Pendant la maintenance, ajoutez ?apercu à l’adresse pour voir le site normalement.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'site.config.json');
const mode = process.argv[2];
if (!['on', 'off'].includes(mode)) { console.error('Usage : node tools/maintenance.mjs on|off ["date de retour"]'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
cfg.maintenance = cfg.maintenance || {};
cfg.maintenance.enabled = mode === 'on';
if (mode === 'on' && process.argv[3] !== undefined) cfg.maintenance.returnDate = process.argv[3];
fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
console.log(`Mode maintenance ${mode === 'on' ? 'ACTIVÉ' : 'désactivé'}.`);
execFileSync(process.execPath, [path.join(ROOT, 'build.mjs')], { stdio: 'inherit' });
console.log(mode === 'on' ? 'Publiez le dossier dist/ sur Netlify. Aperçu du vrai site : ajoutez ?apercu à l’adresse.' : 'Publiez le dossier dist/ sur Netlify.');
