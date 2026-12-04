// Une entrée par page publiée. `file` est la section HTML dans src/pages/.
// title : 50 à 60 caractères visibles dans Google. description : 140 à 160 caractères.
export const PAGES = [
  {
    key: 'accueil', path: '/', file: 'accueil.html', priority: '1.0', changefreq: 'weekly',
    title: 'TOP Digital · Agence digitale à Ouagadougou, Burkina Faso',
    ogTitle: 'TOP Digital · Votre image, au top du digital',
    description: 'TOP Digital, agence digitale à Ouagadougou : création de sites internet dès 75 000 FCFA livrés en 7 jours, logos, identités visuelles, graphisme et motion design.',
    crumb: 'Accueil'
  },
  {
    key: 'services', path: '/services/', file: 'services.html', priority: '0.9', changefreq: 'monthly',
    title: 'Services · Sites web, logos, graphisme, vidéo | TOP Digital',
    description: 'Les services de TOP Digital : création de sites internet, logo et identité visuelle, graphisme pour les réseaux sociaux et motion design, à Ouagadougou et à distance.',
    crumb: 'Services'
  },
  {
    key: 'site-internet', path: '/creation-site-internet/', file: 'creation-site-internet.html', priority: '0.9', changefreq: 'monthly',
    title: 'Création de site internet à Ouagadougou dès 75 000 FCFA',
    description: 'Création de site internet au Burkina Faso : site vitrine, portfolio ou boutique, adapté au téléphone, WhatsApp et Google Maps inclus. Livré en 7 jours dès 75 000 FCFA.',
    crumb: 'Création de site internet', parent: 'services',
    service: { name: 'Création de site internet', type: 'Création de site web', price: '75000', desc: 'Sites vitrines, portfolios et boutiques en ligne adaptés au téléphone, avec WhatsApp, Google Maps et référencement local.' }
  },
  {
    key: 'identite', path: '/identite-visuelle-logo/', file: 'identite-visuelle-logo.html', priority: '0.8', changefreq: 'monthly',
    title: 'Création de logo et identité visuelle à Ouagadougou',
    description: 'Création de logo, charte graphique, cartes de visite et papeterie au Burkina Faso. Une identité visuelle professionnelle et cohérente, de l’enseigne à Instagram.',
    crumb: 'Identité visuelle et logo', parent: 'services',
    service: { name: 'Création de logo et identité visuelle', type: 'Design graphique', desc: 'Logo, charte graphique, cartes de visite, papeterie et kit réseaux sociaux.' }
  },
  {
    key: 'graphisme', path: '/creation-graphique/', file: 'creation-graphique.html', priority: '0.8', changefreq: 'monthly',
    title: 'Graphiste à Ouagadougou : affiches, flyers, visuels réseaux',
    description: 'Création graphique au Burkina Faso : affiches, flyers, menus, visuels Facebook et Instagram, bannières publicitaires. À l’unité ou en formule mensuelle.',
    crumb: 'Création graphique', parent: 'services',
    service: { name: 'Création graphique', type: 'Design graphique', desc: 'Affiches, flyers, menus, catalogues et visuels pour les réseaux sociaux.' }
  },
  {
    key: 'motion', path: '/motion-design/', file: 'motion-design.html', priority: '0.8', changefreq: 'monthly',
    title: 'Motion design et vidéo animée au Burkina Faso | TOP Digital',
    description: 'Vidéos animées en motion design : présentation d’entreprise, logo animé, spots de 15 à 60 secondes pour Facebook, Instagram, TikTok et votre site internet.',
    crumb: 'Motion design', parent: 'services',
    service: { name: 'Motion design et vidéo animée', type: 'Production vidéo animée', desc: 'Vidéos de présentation, logos animés et spots courts pour les réseaux sociaux.' }
  },
  {
    key: 'realisations', path: '/realisations/', file: 'realisations.html', priority: '0.7', changefreq: 'monthly',
    title: 'Réalisations : sites, logos et vidéos | TOP Digital',
    description: 'Découvrez les réalisations et projets de démonstration de TOP Digital : sites internet, identités visuelles, campagnes graphiques et vidéos animées.',
    crumb: 'Réalisations'
  },
  {
    key: 'solutions', path: '/solutions/', file: 'solutions.html', priority: '0.7', changefreq: 'monthly',
    title: 'Solutions digitales par secteur d’activité | TOP Digital',
    description: 'Restaurant, commerce, clinique, artiste, PME, ONG ou école : la solution digitale adaptée à votre activité, avec un seul interlocuteur et des prix fermes.',
    crumb: 'Solutions'
  },
  {
    key: 'tarifs', path: '/tarifs/', file: 'tarifs.html', priority: '0.9', changefreq: 'monthly',
    title: 'Prix d’un site internet au Burkina Faso : nos tarifs',
    description: 'Combien coûte un site internet ? Portfolio dès 75 000 FCFA, site vitrine PME dès 200 000 FCFA, maintenance dès 15 000 FCFA par mois. Estimez votre prix en direct.',
    crumb: 'Tarifs'
  },
  {
    key: 'a-propos', path: '/a-propos/', file: 'a-propos.html', priority: '0.6', changefreq: 'yearly',
    title: 'À propos de TOP Digital, agence digitale au Burkina Faso',
    description: 'TOP Digital, agence digitale fondée en 2026 à Ouagadougou par PAFADNAM Kévin : notre expertise en sites internet, identité visuelle, graphisme et motion design.',
    crumb: 'À propos', ogType: 'profile'
  },
  {
    key: 'faq', path: '/faq/', file: 'faq.html', priority: '0.7', changefreq: 'monthly',
    title: 'Questions fréquentes sur la création de site | TOP Digital',
    description: 'Délais, prix, paiement, nom de domaine, hébergement, référencement Google : toutes les réponses à vos questions avant de créer votre site internet avec TOP Digital.',
    crumb: 'Questions fréquentes'
  },
  {
    key: 'contact', path: '/contact/', file: 'contact.html', priority: '0.8', changefreq: 'yearly',
    title: 'Contact et devis gratuit | TOP Digital, Ouagadougou',
    description: 'Demandez votre devis gratuit en une minute ou écrivez à TOP Digital sur WhatsApp au +226 01 21 71 81. Ouagadougou, Burkina Faso, et partout à distance.',
    crumb: 'Contact'
  },
  {
    key: 'mentions', path: '/mentions-legales/', file: 'mentions-legales.html', priority: '0.2', changefreq: 'yearly',
    title: 'Mentions légales et confidentialité du site TOP Digital',
    description: 'Mentions légales du site TOP Digital, informations sur l’éditeur, l’hébergement et la protection de vos données personnelles.',
    crumb: 'Mentions légales'
  }
];

export const NOT_FOUND = {
  key: 'erreur', path: '/404.html', file: '404.html', noindex: true,
  title: 'Page introuvable | TOP Digital',
  description: 'Cette page n’existe pas ou a été déplacée. Retrouvez les services de TOP Digital, agence digitale à Ouagadougou.',
  crumb: 'Page introuvable'
};
