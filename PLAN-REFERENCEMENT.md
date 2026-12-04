# TOP Digital : plan de référencement (Google et intelligences artificielles)

Le code du site est prêt pour Google et les IA (ChatGPT, Claude, Perplexity, Gemini, Copilot). Le classement dépend maintenant surtout d’actions **hors du code**, que vous seul pouvez faire. Faites-les dans l’ordre.

> **Ce qu’il faut savoir.** Personne ne peut garantir la 1re place sur Google : celui qui vous la promet ment. « TOP Digital » seul est un nom générique que Google comprend comme « meilleures agences digitales » ; les premiers résultats sont aujourd’hui des classements (Clutch, DesignRush…). Les recherches réalistes à viser sont : **« TOP Digital Ouagadougou »**, **« TOP Digital Burkina »**, **« agence digitale Ouagadougou »**, **« création site internet Ouagadougou / Burkina Faso »**, **« création logo Ouagadougou »**, **« graphiste Ouagadougou »**, **« motion design Burkina »**. Le classement se mesure seulement après la mise en ligne, et prend en général de 4 à 12 semaines.

---

## Ce qui est déjà fait dans le site

- 13 vraies pages avec une adresse propre chacune (une page par service), et non plus une seule page.
- Titres, descriptions, balises canoniques et images de partage (Facebook, WhatsApp, LinkedIn) sur chaque page.
- Données structurées Schema.org : entreprise locale (`ProfessionalService`), site, services avec prix en FCFA, FAQ, fil d’Ariane, fondateur.
- Texte complet lisible sans JavaScript, pour les robots des IA qui n’exécutent pas le JavaScript.
- `robots.txt` qui autorise Google, Bing et les robots des IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended…).
- `sitemap.xml`, `llms.txt` et `llms-full.txt` (résumé du site destiné aux IA).
- Favicon, icônes, manifeste, page 404, formulaires Netlify, en-têtes de sécurité et de cache (`netlify.toml`).
- Contrôle automatique : `npm run check` → « Aucun problème détecté ».

---

## Étape 1 : nom de domaine (jour 1)

1. Achetez un domaine. Idéal : **topdigital.bf** (registre burkinabè, signal local fort) ; sinon **topdigital-bf.com** ou **topdigital.africa**.
2. Ouvrez `site.config.json` et remplacez `siteUrl` par l’adresse réelle (par exemple `https://www.topdigital.bf`).
3. Régénérez le site :

```powershell
npm run build
```

## Étape 2 : mise en ligne sur Netlify (jour 1, gratuit)

1. Créez un compte sur netlify.com.
2. Le plus simple : glissez le dossier `dist` dans « Deploy manually ». Mieux : mettez le projet sur GitHub et reliez-le à Netlify (chaque modification se publie seule ; `netlify.toml` est déjà configuré).
3. Dans Netlify → Domain management, ajoutez votre domaine et activez le HTTPS (automatique).
4. Dans Netlify → Forms, activez la détection des formulaires et une notification e-mail vers topdigital226@gmail.com.

## Étape 3 : Google Search Console (jour 1 ou 2)

1. Allez sur search.google.com/search-console et ajoutez une propriété **Domaine**.
2. Validez par enregistrement DNS (ou copiez le code de la balise dans `googleSiteVerification` de `site.config.json`, puis `npm run build` et republiez).
3. Menu **Sitemaps** : envoyez `sitemap.xml`.
4. Menu **Inspection de l’URL** : collez l’adresse de l’accueil puis « Demander l’indexation ». Recommencez pour les pages services et tarifs.

## Étape 4 : Bing Webmaster Tools (jour 2) : indispensable pour ChatGPT et Copilot

ChatGPT et Copilot s’appuient en grande partie sur l’index de Bing.

1. Allez sur bing.com/webmasters et importez directement votre site depuis Google Search Console.
2. Envoyez le sitemap.
3. Facultatif : IndexNow. Mettez une clé (32 caractères hexadécimaux) dans `indexNowKey` de `site.config.json` ; le build crée le fichier de clé.

## Étape 5 : fiche Google Business Profile (semaine 1) : la plus importante pour Ouagadougou

C’est elle qui vous fait apparaître dans la carte Google et en tête des recherches « près de moi ».

1. Allez sur business.google.com et créez la fiche **TOP Digital**.
2. Catégorie principale : **Concepteur de sites Web**. Catégories secondaires : Graphiste, Agence de marketing, Service de production vidéo.
3. Adresse : Ouagadougou (vous pouvez masquer l’adresse précise et indiquer une zone desservie).
4. Téléphone : +226 01 21 71 81. Site : votre domaine. Horaires réels.
5. Validez la fiche (vidéo, appel ou courrier selon ce que Google propose).
6. Ajoutez au moins 10 photos : logo, couverture, captures de réalisations, l’équipe.
7. Ajoutez vos services avec les prix du site.
8. Publiez un post chaque semaine (une réalisation, une offre, un conseil).

**Règle d’or** : le nom, le téléphone et la ville doivent être écrits **exactement de la même façon** partout (site, Google, Facebook, annuaires).

## Étape 6 : avis clients (en continu)

1. Demandez un avis Google à chaque client satisfait : envoyez le lien direct « Demander des avis » de la fiche par WhatsApp.
2. Objectif : 10 avis la première année, puis 2 à 4 par mois.
3. Répondez à chaque avis, positif ou négatif.
4. N’achetez jamais de faux avis : Google les supprime et peut pénaliser la fiche.

## Étape 7 : réseaux sociaux (semaine 1 et 2)

1. Créez des pages au même nom **TOP Digital** sur Facebook, Instagram, TikTok, LinkedIn (page entreprise) et YouTube.
2. Mettez le lien du site dans chaque bio.
3. Copiez les adresses des profils dans `sameAs` de `site.config.json`, puis `npm run build` et republiez : Google et les IA relieront alors tous ces profils à votre entreprise.
4. Publiez 3 fois par semaine : avant/après, coulisses d’un projet, conseils courts en vidéo (TikTok et Reels).

## Étape 8 : liens et citations (mois 1 à 3)

Chaque mention de « TOP Digital » avec lien vers votre site renforce votre autorité.

- Annuaires : Pages Jaunes Burkina, GoAfricaOnline, Annuaire du Burkina, Afrikta, Clutch, DesignRush, Sortlist, Malt (profil du fondateur).
- Partenaires et clients : demandez un lien « Site réalisé par TOP Digital » en bas des sites que vous livrez.
- Presse et blogs locaux (LeFaso.net, Burkina24, Wakat Séra…) : proposez un article sur la création de l’agence ou un conseil numérique.
- Profil LinkedIn de PAFADNAM Kévin : indiquez « Fondateur de TOP Digital » avec le lien.

## Étape 9 : contenu régulier (à partir du mois 2)

Un nouvel article utile par mois aide Google et les IA à vous citer. Idées :

- « Combien coûte un site internet au Burkina Faso en 2027 ? »
- « Site internet ou page Facebook : que choisir pour son commerce ? »
- « Comment apparaître sur Google Maps à Ouagadougou ? »
- « 5 erreurs à éviter pour son logo »

Demandez-moi de les rédiger et de les ajouter au site : il suffit de créer la page dans `src/pages/` et une ligne dans `src/pages.mjs`.

## Étape 10 : mesurer (chaque mois)

- **Search Console** → Performances : recherches qui vous affichent, position moyenne, clics.
- **Fiche Google** → Performances : appels, itinéraires, visites.
- **Test IA** : demandez à ChatGPT, Claude, Perplexity et Gemini « Quelle agence pour créer un site internet à Ouagadougou ? » et « Qu’est-ce que TOP Digital Ouagadougou ? ». Les IA mettent de quelques semaines à quelques mois à intégrer un nouveau site.
- **Test Google** en navigation privée : « TOP Digital Ouagadougou », « agence digitale Ouagadougou », « création site internet Ouagadougou ».

---

## Commandes utiles

| Commande | Rôle |
|---|---|
| `npm run build` | Génère le site dans `dist/` |
| `npm run serve` | Aperçu local sur http://localhost:4321 |
| `npm run check` | Contrôle SEO de toutes les pages |
| `npm run images` | Régénère logo, favicon et image de partage |

## Mode maintenance

| Commande | Rôle |
|---|---|
| `npm run maintenance:on` | Affiche un message de maintenance aux visiteurs (le contenu reste lisible par Google) |
| `npm run maintenance:on -- "15 décembre"` | Idem, avec une date de retour |
| `npm run maintenance:off` | Remet le site normal |

Après chaque commande, publiez à nouveau le dossier `dist/` sur Netlify. Pendant la maintenance, ajoutez `?apercu` à l’adresse (par exemple `https://topdigital226.com/?apercu`) pour voir le vrai site.
Le titre et le message se modifient dans `site.config.json` (rubrique `maintenance`). Ne laissez pas la maintenance active plus de quelques jours.

## Adresse actuelle

Le site est en ligne sur `https://topdigital226.com` (domaine acheté chez Cloudflare le 4 décembre 2026, DNS : A `@` → 75.2.60.5 et CNAME `www` → topdigital226.netlify.app, en « DNS only »). L’ancienne adresse `topdigital226.netlify.app` est redirigée en 301 par `netlify.toml`. À faire dans Search Console : ajouter la propriété `https://topdigital226.com/`, envoyer `sitemap.xml`, puis utiliser « Changement d’adresse » depuis l’ancienne propriété.
