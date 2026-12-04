# TOP Digital : site web

Site de l'agence **TOP Digital**, agence digitale à Ouagadougou (sites internet, identité visuelle, création graphique, motion design).

En ligne : https://topdigital226.com (domaine chez Cloudflare, site hébergé chez Netlify)

## Versions

Chaque version publiée porte une étiquette (onglet **Tags** sur GitHub) :

| Étiquette | Contenu |
|---|---|
| `v1.0` | Première mise en ligne : site d'une seule page |
| `v1.1` | Bouton 3D adapté aux écrans moyens |
| `v1.2` | Validation Google Search Console |
| `v1.3` | Sécurité : CSP, HSTS, limitation des requêtes, protection des formulaires |
| `v2.0` | Refonte : 13 pages indexables, référencement Google et IA, intro 3D avec voix off, mode maintenance |
| `v2.1` | Intro en hologramme 3D (WebGL) calée sur une voix off de 16 s, maquettes interactives des réalisations |
| `v2.2` | Intro sans écran d'accueil (démarre seule, la voix suit au premier geste), six maquettes refaites façon sites primés : photos réelles libres de droit, défilement en profondeur, galerie 3D, nouveau projet d'architectes |

Pour voir une ancienne version : sur GitHub, choisissez l'étiquette dans le menu des branches, ou en local `git checkout v1.3` (puis `git checkout main` pour revenir).

## Structure

| Dossier ou fichier | Rôle |
|---|---|
| `src/pages/` | Contenu de chaque page |
| `src/pages.mjs` | Titre, description et adresse de chaque page |
| `src/layout.html`, `src/partials/` | Gabarit commun : en-tête, pied de page, intro, maintenance |
| `assets/` | CSS, JavaScript, images, audio (voix off de l'intro dans `assets/audio/intro/`) ; `demos.js` et `demos.css` : maquettes interactives, chargées à la demande |
| `site.config.json` | Adresse du site, coordonnées, validation Google, mode maintenance |
| `build.mjs` | Génère le site complet dans `dist/` |
| `tools/` | Aperçu local, contrôle SEO, images, voix off, maintenance |
| `PLAN-REFERENCEMENT.md` | Étapes de référencement à faire hors du code |

## Commandes

| Commande | Rôle |
|---|---|
| `npm run build` | Génère le site dans `dist/` |
| `npm run serve` | Aperçu local sur http://localhost:4321 |
| `npm run check` | Contrôle SEO de toutes les pages |
| `npm run maintenance:on` / `npm run maintenance:off` | Active ou retire le message de maintenance |
| `python tools/make-voice.py` | Régénère la voix off de l'intro (une prise, avec l'instant de chaque changement d'hologramme) |

## Hébergement

Netlify est relié à ce dépôt : chaque envoi sur la branche `main` reconstruit le site (`node build.mjs`) et le met en ligne automatiquement. Une mise en ligne coûte 15 crédits sur les 300 crédits gratuits par mois : regroupez les modifications.

Les inscriptions et demandes de devis avec e-mail arrivent dans Netlify → **Forms** (formulaires `inscription` et `devis`).

## Sécurité

- **CSP** générée à chaque build dans `dist/_headers` : seuls les scripts du site (et l'empreinte exacte des scripts intégrés), Three.js depuis cdnjs et Google Fonts sont autorisés.
- **En-têtes** (`netlify.toml`) : HTTPS forcé (HSTS), interdiction d'afficher le site dans un cadre, capteurs et caméra désactivés.
- **Three.js** est chargé avec une empreinte d'intégrité (SRI).
- **Limitation des requêtes** : 240 requêtes par minute et par adresse IP, au-delà Netlify répond 429.
- **Formulaires** : champ piège pour les robots, délais minimum, nombre d'envois limité, champs nettoyés ; Netlify filtre aussi le spam.
- `/.well-known/security.txt` indique comment signaler une faille.

Contact : contact@topdigital226.com · WhatsApp +226 01 21 71 81
