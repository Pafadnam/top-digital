// Génère le site statique dans dist/ : une vraie page HTML par adresse,
// avec titre, description, balises Open Graph, données structurées, sitemap, robots.txt et llms.txt.
// Usage : node build.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES, NOT_FOUND } from './src/pages.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const SITE = CFG.siteUrl.replace(/\/$/, '');
const VERSION = Date.now().toString(36);
const TODAY = new Date().toISOString().slice(0, 10);

const read = p => fs.readFileSync(path.join(SRC, p), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const abs = p => SITE + p;

const layout = read('layout.html');
const partial = n => read(`partials/${n}.html`);
const P = { sprite: partial('sprite'), intro: partial('intro'), header: partial('header'), footer: partial('footer'), overlays: partial('overlays') };
// mode maintenance : un message s'affiche par-dessus chaque page (le contenu reste lisible par Google)
const M = CFG.maintenance || {};
const MAINT = M.enabled ? partial('maintenance')
  .replace('{{M_TITLE}}', esc(M.title || 'Site en maintenance'))
  .replace('{{M_MESSAGE}}', esc(M.message || 'Nous revenons très vite.'))
  .replace('{{M_RETURN}}', M.returnDate ? `<p class="maint-date">Retour prévu : <strong>${esc(M.returnDate)}</strong></p>` : '')
  .replace('{{M_WA}}', CFG.whatsapp).split('{{M_MAIL}}').join(esc(CFG.email)) : '';

/* ---------- données structurées (schema.org) ---------- */
const ORG_ID = SITE + '/#organisation';
const SITE_ID = SITE + '/#site';
const organisation = {
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORG_ID,
  name: CFG.siteName,
  alternateName: CFG.alternateNames,
  slogan: CFG.slogan,
  description: 'Agence digitale à Ouagadougou (Burkina Faso) : création de sites internet, identités visuelles et logos, création graphique et motion design, pour les entreprises du Burkina Faso, d’Afrique et du monde, à distance.',
  url: SITE + '/',
  logo: { '@type': 'ImageObject', url: abs('/assets/img/logo-512.png'), width: 512, height: 512 },
  image: abs('/assets/img/og-image.png'),
  telephone: CFG.phone,
  email: CFG.email,
  foundingDate: CFG.foundingYear,
  founder: { '@type': 'Person', '@id': SITE + '/a-propos/#fondateur', name: CFG.founder, jobTitle: 'Fondateur et directeur de création' },
  address: { '@type': 'PostalAddress', addressLocality: CFG.city, addressRegion: CFG.region, addressCountry: CFG.country },
  areaServed: [
    { '@type': 'Country', name: 'Burkina Faso' }, { '@type': 'Country', name: 'Côte d’Ivoire' }, { '@type': 'Country', name: 'Sénégal' },
    { '@type': 'Country', name: 'Togo' }, { '@type': 'Country', name: 'Mali' }, { '@type': 'Country', name: 'Bénin' },
    { '@type': 'Country', name: 'République démocratique du Congo' }, { '@type': 'Country', name: 'France' }, { '@type': 'Country', name: 'Canada' }
  ],
  priceRange: '75 000 – 500 000 FCFA',
  currenciesAccepted: 'XOF',
  paymentAccepted: 'Mobile money, virement bancaire',
  knowsLanguage: 'fr',
  contactPoint: [{ '@type': 'ContactPoint', telephone: CFG.phone, email: CFG.email, contactType: 'customer service', availableLanguage: ['French'], areaServed: 'Worldwide' }],
  knowsAbout: ['Création de site internet', 'Site vitrine', 'Portfolio en ligne', 'Boutique en ligne', 'Référencement local', 'Création de logo', 'Identité visuelle', 'Charte graphique', 'Création graphique', 'Affiches et flyers', 'Visuels pour les réseaux sociaux', 'Motion design', 'Vidéo animée'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Services de TOP Digital',
    itemListElement: PAGES.filter(p => p.service).map(p => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': abs(p.path) + '#service', name: p.service.name, url: abs(p.path) } }))
  }
};
if (CFG.sameAs.length) organisation.sameAs = CFG.sameAs;

const website = {
  '@type': 'WebSite', '@id': SITE_ID, url: SITE + '/', name: CFG.siteName,
  alternateName: CFG.alternateNames, inLanguage: 'fr', publisher: { '@id': ORG_ID }
};

function faqFrom(html) {
  const out = [];
  const re = /<details class="faq-item"[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<div class="faq-a">([\s\S]*?)<\/div>\s*<\/details>/g;
  let m; while ((m = re.exec(html))) out.push({ '@type': 'Question', name: strip(m[1]), acceptedAnswer: { '@type': 'Answer', text: strip(m[2]) } });
  return out;
}

function graphFor(page, html) {
  const url = abs(page.path === '/404.html' ? '/404.html' : page.path);
  const g = [];
  if (page.key === 'accueil') g.push(organisation, website);
  const crumbs = [{ name: 'Accueil', path: '/' }];
  if (page.parent) { const par = PAGES.find(p => p.key === page.parent); crumbs.push({ name: par.crumb, path: par.path }); }
  if (page.key !== 'accueil') crumbs.push({ name: page.crumb, path: page.path });
  const webpage = {
    '@type': page.key === 'a-propos' ? 'AboutPage' : page.key === 'contact' ? 'ContactPage' : page.key === 'faq' ? 'FAQPage' : 'WebPage',
    '@id': url + '#page', url, name: page.title, description: page.description, inLanguage: 'fr',
    isPartOf: { '@id': SITE_ID }, about: { '@id': ORG_ID }, dateModified: TODAY,
    author: { '@type': 'Person', '@id': SITE + '/a-propos/#fondateur', name: CFG.founder, url: SITE + '/a-propos/' }, publisher: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs('/assets/img/og-image.png') }
  };
  if (crumbs.length > 1) {
    webpage.breadcrumb = { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })) };
  }
  const faq = faqFrom(html);
  if (faq.length) {
    if (webpage['@type'] === 'FAQPage') webpage.mainEntity = faq;
    else g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq, isPartOf: { '@id': url + '#page' } });
  }
  g.push(webpage);
  if (page.service) {
    const s = { '@type': 'Service', '@id': url + '#service', name: page.service.name, serviceType: page.service.type, description: page.service.desc, url, provider: { '@id': ORG_ID }, areaServed: organisation.areaServed, availableChannel: { '@type': 'ServiceChannel', serviceUrl: abs('/contact/'), servicePhone: CFG.phone } };
    if (page.service.price) s.offers = { '@type': 'Offer', price: page.service.price, priceCurrency: 'XOF', url: abs('/tarifs/'), availability: 'https://schema.org/InStock', priceSpecification: { '@type': 'PriceSpecification', minPrice: page.service.price, priceCurrency: 'XOF' } };
    g.push(s);
  }
  if (page.key === 'a-propos') g.push({ '@type': 'Person', '@id': SITE + '/a-propos/#fondateur', name: CFG.founder, jobTitle: 'Fondateur et directeur de création de TOP Digital', worksFor: { '@id': ORG_ID }, nationality: 'Burkina Faso', knowsAbout: ['Web design', 'Création de sites internet', 'Identité de marque', 'Design graphique', 'Motion design', 'Animation 3D'] });
  if (page.key !== 'accueil') g.unshift({ '@type': 'Organization', '@id': ORG_ID, name: CFG.siteName, url: SITE + '/' });
  return { '@context': 'https://schema.org', '@graph': g };
}

/* ---------- rendu d'une page ---------- */
function breadcrumbHTML(page) {
  if (page.key === 'accueil' || page.noindex) return '';
  const items = [['Accueil', '/']];
  if (page.parent) { const par = PAGES.find(p => p.key === page.parent); items.push([par.crumb, par.path]); }
  items.push([page.crumb, null]);
  return `<nav class="crumbs wrap" aria-label="Fil d'Ariane"><ol>${items.map(([n, h]) => h ? `<li><a href="${h}">${n}</a></li>` : `<li aria-current="page">${n}</li>`).join('')}</ol></nav>\n`;
}

function render(page) {
  let main = read(`pages/${page.file}`).replace(/(<section class="page"[^>]*?)\s+hidden>/, '$1>');
  const crumbs = breadcrumbHTML(page);
  // le fil d'Ariane se place juste après l'ouverture de la section
  if (crumbs) main = main.replace(/(<section class="page"[^>]*>)/, `$1\n${crumbs}`);
  // signature de l'auteur (E-E-A-T) en bas des pages services et de la FAQ
  if (page.service || page.key === 'faq') {
    const d = new Date(TODAY).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    main = main.replace(/<\/section>\s*$/, `  <div class="wrap byline"><span class="av" aria-hidden="true">KP</span><p>Rédigé par <a href="/a-propos/">${CFG.founder}</a>, fondateur et directeur de création de TOP Digital. Mis à jour le <time datetime="${TODAY}">${d}</time>.</p></div>\n</section>\n`);
  }
  let header = P.header;
  if (!page.noindex) header = header.split(`<a href="${page.path}">`).join(`<a href="${page.path}" aria-current="page">`);
  const parent = page.parent && PAGES.find(p => p.key === page.parent);
  if (parent) header = header.split(`<a href="${parent.path}">`).join(`<a href="${parent.path}" aria-current="true">`);
  const verify = [
    CFG.googleSiteVerification && `<meta name="google-site-verification" content="${esc(CFG.googleSiteVerification)}">`,
    CFG.bingSiteVerification && `<meta name="msvalidate.01" content="${esc(CFG.bingSiteVerification)}">`
  ].filter(Boolean).map(s => s + '\n').join('');
  const canonical = page.noindex ? SITE + '/' : abs(page.path);
  const ld = JSON.stringify(graphFor(page, main)).replace(/</g, '\\u003c');
  const vars = {
    TITLE: esc(page.title), OG_TITLE: esc(page.ogTitle || page.title), DESCRIPTION: esc(page.description), CANONICAL: canonical,
    ROBOTS: page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    OG_TYPE: page.ogType || 'website', SITE, VERIFY: verify, VERSION, JSONLD: ld, KEY: page.key,
    SPRITE: P.sprite, INTRO: P.intro.replace('<div class="intro" id="intro"', '<div class="intro" id="intro" hidden'),
    HEADER: header, MAIN: main, FOOTER: P.footer, OVERLAYS: P.overlays + (MAINT ? `\n${MAINT}` : '')
  };
  return layout.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
}

/* ---------- écriture ---------- */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
const write = (rel, s) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
fs.cpSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), { recursive: true });
for (const f of ['favicon.ico', 'site.webmanifest']) if (fs.existsSync(path.join(ROOT, 'static', f))) fs.copyFileSync(path.join(ROOT, 'static', f), path.join(DIST, f));

for (const page of PAGES) write(page.path === '/' ? 'index.html' : page.path.slice(1) + 'index.html', render(page));
write('404.html', render(NOT_FOUND));

// sitemap.xml
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(p => `  <url><loc>${abs(p.path)}</loc><lastmod>${TODAY}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`);

// robots.txt : tous les moteurs et assistants IA sont les bienvenus
const AI_BOTS = ['Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended', 'DuckDuckBot', 'YandexBot', 'Meta-ExternalAgent', 'MistralAI-User', 'CCBot'];
write('robots.txt', `# TOP Digital · ${SITE}
# Moteurs de recherche et assistants IA : lecture autorisée de tout le site.
User-agent: *
Allow: /
Disallow: /404.html

${AI_BOTS.map(b => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`);

// llms.txt (résumé lisible par les IA) et llms-full.txt (texte intégral)
const pageText = page => {
  const html = read(`pages/${page.file}`).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<(h[1-3])[^>]*>/g, '\n\n## ').replace(/<\/(p|li|h[1-6]|summary|div)>/g, '\n');
  return strip(html.replace(/\n/g, ' ¶ ')).replace(/ ?¶ ?/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/\n\s+/g, '\n').trim();
};
write('llms.txt', `# TOP Digital

> TOP Digital est une agence digitale basée à Ouagadougou (Burkina Faso), fondée en ${CFG.foundingYear} par ${CFG.founder}, designer et directeur de création. Elle crée des sites internet (vitrines, portfolios, boutiques en ligne), des identités visuelles et logos, des créations graphiques (affiches, flyers, visuels pour les réseaux sociaux) et des vidéos en motion design, pour des clients au Burkina Faso, en Afrique de l’Ouest et dans le monde, entièrement à distance.

Informations clés :
- Site vitrine livré en 7 jours après réception des contenus ; site portfolio livré en 3 à 5 jours.
- Prix : site portfolio dès 75 000 FCFA, site vitrine PME dès 200 000 FCFA, maintenance dès 15 000 FCFA par mois. Identité visuelle, graphisme et motion design sur devis.
- Paiement : 50 % d’acompte à la commande, le solde à la livraison, par mobile money ou virement bancaire.
- Contact : WhatsApp ${CFG.phoneDisplay}, e-mail ${CFG.email}. Langue de travail : français.
- Un seul interlocuteur du premier message à la mise en ligne.

## Pages principales

${PAGES.filter(p => p.key !== 'mentions').map(p => `- [${p.crumb}](${abs(p.path)}): ${p.description}`).join('\n')}

## Autres

- [Texte intégral du site](${SITE}/llms-full.txt)
- [Mentions légales](${abs('/mentions-legales/')})
`);
write('llms-full.txt', `# TOP Digital · texte intégral du site (${SITE})\n\n` + PAGES.map(p => `# ${p.crumb}\nURL : ${abs(p.path)}\n\n${pageText(p)}`).join('\n\n---\n\n') + '\n');

// security.txt : comment signaler une faille (RFC 9116), valable un an
write('.well-known/security.txt', `# Signaler une faille de sécurité sur le site de TOP Digital
Contact: mailto:${CFG.email}
Expires: ${new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10)}T00:00:00.000Z
Preferred-Languages: fr, en
Canonical: ${SITE}/.well-known/security.txt
`);

// _headers : politique de sécurité du contenu (CSP). Les scripts intégrés à la page sont autorisés
// par leur empreinte exacte, calculée ici à chaque build : aucun autre script ne peut s'exécuter.
{
  const hashes = new Set();
  const scan = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
    if (f.isDirectory()) { if (f.name !== 'assets') scan(p); continue; }
    if (!f.name.endsWith('.html')) continue;
    for (const m of fs.readFileSync(p, 'utf8').matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g))
      hashes.add(`'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`); } };
  scan(DIST);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')} https://cdnjs.cloudflare.com`.replace(/  +/g, ' '),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob:", "media-src 'self'", "connect-src 'self'", "manifest-src 'self'",
    "worker-src 'none'", "frame-src 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
    "frame-ancestors 'none'", 'upgrade-insecure-requests'
  ].join('; ');
  write('_headers', `# Genere par build.mjs : ne pas modifier a la main.\n/*\n  Content-Security-Policy: ${csp}\n`);
}

// fichier de vérification IndexNow (Bing, Yandex, Seznam…) si une clé est fournie
if (CFG.indexNowKey) write(`${CFG.indexNowKey}.txt`, CFG.indexNowKey);

console.log(`✓ ${PAGES.length + 1} pages générées dans dist/ pour ${SITE} (version ${VERSION})`);
if (/topdigital\.bf/.test(SITE)) console.log('ℹ Vérifiez que "siteUrl" dans site.config.json est bien votre nom de domaine définitif.');
