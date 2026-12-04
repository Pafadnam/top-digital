/* TOP Digital : maquettes interactives des réalisations (chargé à la demande depuis app.js).
   Six vrais mini-sites, chacun construit sur les codes des sites les mieux notés de son secteur
   (prix Awwwards, sélections des meilleurs sites de restaurants, de cliniques, de boutiques),
   avec des photos réelles libres de droit (Unsplash). Rien n'est posé sur les photos : les textes
   sont toujours à côté ou en dessous. Effets de profondeur : parallaxe, images qui s'ouvrent au
   défilement, galeries horizontales en 3D, cartes empilées, inclinaison à la souris. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const fcfa=n=>n.toLocaleString('fr-FR').replace(/\s/g,' ')+' FCFA';
const IMG='/assets/img/demos/';
const ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" fill="currentColor"/></svg>';
const WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>';
// photo : conteneur qui recadre + image (parallaxe optionnelle). Jamais de texte par-dessus.
function ph(src,alt,o={}){ const {px=0,cls='',eager=false,ratio='',k=''}=o;
  return `<div class="ph ${cls}"${ratio?` style="aspect-ratio:${ratio}"`:''}${k?` data-k="${k}"`:''}><img src="${IMG}${src}.webp" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"${px?` data-px="${px}"`:''}></div>`; }
const lines=(arr,cls='')=>arr.map((l,i)=>`<span class="ln ${cls}" style="--i:${i}"><span>${l}</span></span>`).join('');
const picks=(key,vals,on)=>`<div class="pk" data-pick="${key}">${vals.map(v=>`<button type="button" data-v="${v}" aria-pressed="${v===on}">${v}</button>`).join('')}</div>`;

/* ======================================================================
   1. ATELIER LATÉRITE · architectes (inspiré des sites d'agences d'architecture primés :
   grand titre, image d'ouverture qui s'agrandit au défilement, projets en galerie horizontale 3D)
   ====================================================================== */
function archi(){
  const P=[['hero','Résidence Wend-Panga','Ouaga 2000','2025','Logements · R+3'],['rock','Lodge de la Falaise','Sindou','2024','Hôtellerie'],['sun','Centre culturel Sya','Bobo-Dioulasso','2023','Équipement public'],['grid','Tour Kadiogo','Ouagadougou','2024','Bureaux · R+12'],['brick','Villa Nong-Taaba','Koudougou','2022','Maison individuelle'],['glass','Résidence Les Flamboyants','Ouaga 2000','2025','Logements']];
  const S=[['void','01','Écouter le terrain','Nous marchons votre parcelle à différentes heures : soleil, vents dominants, voisinage, accès. Chaque projet commence par là.'],['sun','02','Dessiner avec le climat','Brise-soleil, ventilation traversante, murs épais en latérite : le confort sans climatiseur partout.'],['brick','03','Montrer avant de bâtir','Plans, maquette 3D et visite virtuelle : vous validez chaque pièce avant le premier parpaing.'],['rock','04','Suivre le chantier','Un architecte référent sur place chaque semaine, un compte rendu photo, un budget tenu.']];
  const X=[['Architecture durable','Bâtiments bioclimatiques, matériaux locaux (latérite, terre comprimée), réduction des coûts d’énergie.'],['Urbanisme et lotissement','Plans de masse, études de faisabilité, dossiers de permis de construire et de lotir.'],['Architecture intérieure','Aménagement, mobilier sur mesure, choix des matériaux et de la lumière.'],['Ingénierie et économie','Structures, métrés, appels d’offres et maîtrise du budget de construction.']];
  return `<div class="xa">
  <header class="xa-nav"><a class="xa-logo" data-go=".xa-hero">ATELIER<b>LATÉRITE</b></a>
    <nav><a data-go=".xa-pj">Projets</a><a data-go=".xa-story">Approche</a><a data-go=".xa-ex">Expertises</a><a data-go=".xa-ct">Contact</a></nav>
    <a class="xa-btn" data-go=".xa-ct">Démarrer un projet ${ARR}</a></header>
  <section class="xa-hero">
    <p class="xa-eye" data-r>Architecture · Urbanisme · Intérieur — Ouagadougou</p>
    <h1 data-r>${lines(['Bâtir juste,','bâtir pour','<em>durer.</em>'])}</h1>
    <div class="xa-intro" data-r style="--d:.3s"><p>Depuis 2007, nous concevons des maisons, des bureaux et des équipements publics adaptés au climat du Sahel : frais, lumineux, construits pour plusieurs générations.</p><a class="xa-link" data-go=".xa-pj">Voir les projets ${ARR}</a></div>
  </section>
  <figure class="xa-grow" data-grow>${ph('archi/hero','Résidence en briques de latérite sur plusieurs niveaux, ciel nuageux',{px:.08,eager:true})}
    <figcaption><span>Résidence Wend-Panga</span><span>Ouaga 2000 — livrée en 2025</span></figcaption></figure>
  <section class="xa-nums">${[['18','ans d’expérience'],['140','projets livrés'],['9','prix et distinctions'],['32','architectes et ingénieurs']].map(([n,l],i)=>`<div data-r style="--d:${i*.08}s"><b data-count="${n}">0</b><span>${l}</span></div>`).join('')}</section>
  <section class="xa-pj hs" data-hs data-3d><div class="hs-pin">
    <div class="xa-pjh"><h2>Projets sélectionnés</h2><p>Faites défiler : la galerie avance.</p><div class="hs-bar"><i></i></div></div>
    <div class="hs-view"><div class="hs-track">${P.map(([k,t,l,y,c],i)=>`<article class="xa-card">${ph('archi/'+k,t+', '+l,{ratio:'4/3'})}<div class="xa-cap"><span>${String(i+1).padStart(2,'0')}</span><h3>${t}</h3><p>${l} · ${y}</p><small>${c}</small></div></article>`).join('')}</div></div>
  </div></section>
  <section class="xa-story"><div class="xa-sfig">${S.map(([k],i)=>ph('archi/'+k,'Étape '+(i+1)+' de notre méthode',{cls:i?'':'on',k:String(i)})).join('')}</div>
    <div class="xa-steps"><h2 data-r>Notre approche</h2>${S.map(([,n,t,d],i)=>`<div class="xa-step${i?'':' on'}" data-k="${i}"><span>${n}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section class="xa-ex"><h2 data-r>Expertises</h2>${X.map(([t,d],i)=>`<div class="xa-acc" data-r style="--d:${i*.06}s"><button type="button" data-acc aria-expanded="${i===0}"><span>0${i+1}</span>${t}<i aria-hidden="true">+</i></button><p${i?' hidden':''}>${d}</p></div>`).join('')}</section>
  <div class="xa-mq" aria-hidden="true"><div>${'Prix de l’habitat durable 2024 · Sélection Biennale Sahel 2023 · Mention Concours Assemblée régionale 2022 · '.repeat(3)}</div></div>
  <section class="xa-ct"><h2 data-r>${lines(['Parlons de','votre terrain.'])}</h2>
    <div class="xa-form" data-r><label>Votre projet</label>${picks('t',['Villa','Immeuble','Équipement public','Intérieur'],'Villa')}
      <label>Budget estimé</label>${picks('b',['< 50 M','50 – 150 M','150 M +'],'50 – 150 M')}
      <button type="button" class="xa-btn" data-act="toast" data-msg="Demande envoyée : un architecte vous rappelle sous 48 h.">Recevoir un premier rendez-vous ${ARR}</button></div>
    <div class="xa-addr" data-r><p>Avenue Kwame Nkrumah, Ouagadougou</p><p>+226 25 00 00 00 · bonjour@atelier-laterite.bf</p></div></section>
  <footer class="xa-ft"><span>© 2026 Atelier Latérite</span><span>Architecture · Urbanisme · Design</span></footer></div>`; }

/* ======================================================================
   2. TOP 3D STUDIO · rendus et films 3D (inspiré des studios de visualisation primés :
   comparateur modèle blanc / rendu final, cartes de projets empilées, cartes inclinables)
   ====================================================================== */
function top3d(){
  const C=[['living','Villa Koulouba','Rendu intérieur · séjour','Images 4K, 3 points de vue'],['lux','Penthouse Ouaga 2000','Ambiance de nuit','Film 45 s, éclairage réel'],['room','Hôtel Silmandé','Suite panoramique','Visite virtuelle 360°'],['bath','Résidence Les Manguiers','Salle d’eau et patio','Planche commerciale']];
  const SV=[['stair','Rendus photoréalistes','Extérieurs et intérieurs, jour ou nuit, prêts pour vos panneaux et vos réseaux.'],['calm','Films d’animation 3D','Un parcours caméra fluide, de la rue jusqu’au salon, avec musique et logo.'],['room','Visites virtuelles 360°','Vos clients se promènent dans le bien depuis leur téléphone, avant sa construction.']];
  return `<div class="x3">
  <header class="x3-nav"><a class="x3-logo" data-go=".x3-hero">TOP<b>3D</b>STUDIO</a><nav><a data-go=".x3-stk">Projets</a><a data-go=".x3-sv">Services</a><a data-go=".x3-pr">Tarifs</a></nav><a class="x3-btn" data-go=".x3-ct">Devis en 24 h</a></header>
  <section class="x3-hero"><h1 data-r>${lines(['Voyez votre projet','avant qu’il existe.'])}</h1>
    <p class="x3-lead" data-r style="--d:.25s">Rendus photoréalistes, films et visites 360° pour promoteurs, architectes et agences immobilières. Premier rendu en 48 h.</p>
    <div class="x3-ba" data-r data-ba role="slider" tabindex="0" aria-label="Comparer le modèle blanc et le rendu final" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" style="--x:50%">
      <img src="${IMG}top3d/living.webp" alt="Rendu final d’un séjour lumineux" fetchpriority="high" decoding="async">
      <div class="x3-clay"><img src="${IMG}top3d/living.webp" alt="" decoding="async"></div><span class="x3-hd" aria-hidden="true"><i>${ARR}</i></span></div>
    <div class="x3-legend"><span>← Modèle blanc</span><span>Glissez pour comparer</span><span>Rendu final →</span></div></section>
  <section class="x3-stats">${[['320','rendus livrés'],['48','heures pour un premier rendu',' h'],['4','K : la définition de nos images']].map(([n,l,s],i)=>`<div data-r style="--d:${i*.08}s"><b data-count="${n}" data-suf="${s||''}">0</b><span>${l}</span></div>`).join('')}</section>
  <section class="x3-stk" data-stack><h2 class="x3-h2" data-r>Projets récents</h2>${C.map(([k,t,s,d],i)=>`<article class="x3-card" style="--i:${i}">${ph('top3d/'+k,t+', '+s,{px:.06})}<div class="x3-ci"><span>0${i+1} / 0${C.length}</span><h3>${t}</h3><p>${s}</p><small>${d}</small><a class="x3-more" data-act="toast" data-msg="Le film du projet s’ouvrirait ici.">Voir le projet ${ARR}</a></div></article>`).join('')}</section>
  <section class="x3-sv"><h2 class="x3-h2" data-r>Ce que nous créons</h2><div class="x3-svg">${SV.map(([k,t,d],i)=>`<div class="x3-sc" data-tilt data-r style="--d:${i*.1}s">${ph('top3d/'+k,t,{ratio:'4/3'})}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section class="x3-pr"><h2 class="x3-h2" data-r>Tarifs</h2><div class="x3-prg">${[['Rendu intérieur','60 000','par point de vue','2 séries de retouches'],['Rendu extérieur','75 000','par point de vue','Jour, nuit ou drone'],['Film 3D 30 s','350 000','montage compris','Musique et sous-titres']].map(([t,p,u,d],i)=>`<div class="x3-pc${i===1?' hot':''}" data-tilt data-r style="--d:${i*.08}s"><h3>${t}</h3><b>${p} <small>FCFA</small></b><span>${u}</span><p>${d}</p></div>`).join('')}</div></section>
  <section class="x3-ct"><h2 data-r>${lines(['Envoyez vos plans,','recevez une image en 48 h.'])}</h2><a class="x3-btn big" data-act="toast" data-msg="Ouverture de WhatsApp avec votre demande de devis.">${WA} Envoyer mes plans sur WhatsApp</a></section>
  <footer class="x3-ft"><span>TOP 3D Studio · une marque de TOP Digital</span><span>Ouagadougou</span></footer></div>`; }

/* ======================================================================
   3. LE BAOBAB · restaurant (inspiré des sites de restaurants les plus cités : la carte d'abord,
   photos des plats qui changent au survol, terrasse en grand, réservation en deux clics)
   ====================================================================== */
function baobab(){
  const M={plats:[['chicken','Riz gras au poulet','Riz parfumé à la tomate, poulet fermier braisé.',3000],['stew','Ragoût en canari','Viande mijotée 4 h, légumes du marché.',3500],['bowl','Sauce arachide','Pâte d’arachide, bœuf, riz blanc ou tô.',2500],['skillet','Poêlée du jardin','Riz sauté, légumes croquants, herbes fraîches.',2500]],
    grill:[['hero','Capitaine braisé','Poisson entier, riz rouge, brochettes, piment doux.',6500],['grill','Plateau du Baobab','Brochettes, poulet, poisson : à partager.',12000],['fire','Côte de bœuf au feu de bois','Marinade soumbala, alloco.',9000],['spread','Table du dimanche','Six plats pour quatre, sur réservation.',22000]],
    douce:[['beignets','Beignets au miel','Beignets de mil, miel du Sahel.',1500],['bissap','Bissap maison','Hibiscus, menthe, gingembre, glacé.',1000],['bowl','Dêguê','Mil, lait caillé, sucre de canne.',1200]]};
  const row=(k,n,d,p,on)=>`<li class="xb-it${on?' on':''}" data-pv="${k}" tabindex="0">${ph('baobab/'+k,n,{cls:'xb-th'})}<div><h3>${n}</h3><p>${d}</p></div><b>${p.toLocaleString('fr-FR')}</b></li>`;
  const prev=[...new Set(Object.values(M).flat().map(x=>x[0]))];
  return `<div class="xb">
  <div class="xb-top">Ouvert ce soir · 11 h – 23 h · Ouaga 2000, avenue de l’UEMOA</div>
  <header class="xb-nav"><a class="xb-logo" data-go=".xb-hero">Le Baobab</a><nav><a data-go=".xb-menu">La carte</a><a data-go=".xb-ter">La terrasse</a><a data-go=".xb-res">Réserver</a></nav><a class="xb-btn" data-go=".xb-res">Réserver une table</a></header>
  <section class="xb-hero"><div class="xb-ht">
      <p class="xb-eye" data-r>Maquis chic · cuisine du Faso</p>
      <h1 data-r>${lines(['La cuisine du Faso,','au feu de bois.'])}</h1>
      <p class="xb-lead" data-r style="--d:.25s">Riz gras, capitaine braisé, bissap maison : les recettes de nos mères, servies sous le grand baobab.</p>
      <div class="xb-cta" data-r style="--d:.35s"><a class="xb-btn" data-go=".xb-res">Réserver ce soir</a><a class="xb-ghost" data-go=".xb-menu">Voir la carte ${ARR}</a></div>
      <p class="xb-rate" data-r style="--d:.45s"><span>${STAR.repeat(5)}</span> 4,8 sur Google · 1 240 avis</p></div>
    <div class="xb-hv"><div class="xb-arch" data-depth="6">${ph('baobab/hero','Riz rouge, capitaine grillé, brochettes et légumes frais',{px:.06,eager:true})}</div>
      <div class="xb-fl a" data-depth="-16">${ph('baobab/grill','Plateau de grillades')}</div><div class="xb-fl b" data-depth="22">${ph('baobab/bissap','Verre de bissap glacé')}</div></div></section>
  <div class="xb-mq" aria-hidden="true"><div>${'Riz gras · Capitaine braisé · Brochettes · Tô sauce gombo · Bissap maison · Beignets au miel · '.repeat(3)}</div></div>
  <section class="xb-menu"><div class="xb-mh"><h2 data-r>La carte</h2><div class="xb-tabs" role="tablist">${[['plats','Plats'],['grill','Grillades'],['douce','Douceurs et boissons']].map(([k,l],i)=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${!i}">${l}</button>`).join('')}</div></div>
    <div class="xb-mg"><div class="xb-pv" aria-hidden="true">${prev.map((k,i)=>ph('baobab/'+k,'',{cls:i?'':'on',k})).join('')}</div>
      <div>${Object.entries(M).map(([k,items],j)=>`<ul class="xb-list" data-panel="${k}"${j?' hidden':''}>${items.map((x,i)=>row(...x,!i&&!j)).join('')}</ul>`).join('')}<p class="xb-note">Prix en FCFA. Plats à emporter sur commande WhatsApp.</p></div></div></section>
  <section class="xb-ter"><figure class="xb-grow" data-grow>${ph('baobab/night','Jardin du restaurant éclairé de lampions la nuit',{px:.06})}</figure>
    <div class="xb-tt"><h2 data-r>La terrasse, sous les lampions</h2><p data-r>Tous les soirs dès 18 h. Musique live le vendredi.</p>
      <ul data-r><li><b>120</b> couverts</li><li><b>Parking</b> gardé</li><li><b>Wi-Fi</b> gratuit</li></ul></div></section>
  <section class="xb-res"><div class="xb-rf"><h2 data-r>Réserver une table</h2>
      <label>Nombre de personnes</label>${picks('n',['2','4','6','8+'],'4')}
      <label>Jour</label>${picks('j',['Ce soir','Demain','Samedi'],'Ce soir')}
      <label>Heure</label>${picks('h',['19 h','19 h 30','20 h','20 h 30','21 h'],'20 h')}</div>
    <div class="xb-wa" data-r><p class="xb-wl">Votre message WhatsApp</p><div class="xb-bub" data-out>Bonjour, je souhaite réserver une table pour <b>4</b> personnes <b>ce soir</b> à <b>20 h</b>.</div>
      <button type="button" class="xb-send" data-act="toast" data-msg="Ouverture de WhatsApp : le restaurant confirme en quelques minutes.">${WA} Envoyer sur WhatsApp</button></div></section>
  <section class="xb-info"><div data-r><h3>Horaires</h3><p>Lundi – samedi : 11 h – 23 h<br>Dimanche : 12 h – 22 h</p></div><div data-r style="--d:.08s"><h3>Adresse</h3><p>Avenue de l’UEMOA, Ouaga 2000<br>à 200 m du rond-point</p></div><div data-r style="--d:.16s"><h3>Contact</h3><p>+226 70 00 00 00<br>bonjour@lebaobab.bf</p></div></section>
  <footer class="xb-ft">Le Baobab · Ouagadougou</footer>
  <a class="dl-wa" data-act="toast" data-msg="Ouverture de WhatsApp…" aria-label="Écrire sur WhatsApp">${WA}</a></div>`; }

/* ======================================================================
   4. AWA K. · photographe (inspiré des portfolios photo primés : galerie qui défile en 3D,
   séries filtrables, visionneuse plein écran)
   ====================================================================== */
function awa(){
  const G=[['a1','Portraits','Mariam, Ouagadougou'],['a3','Portraits','Tante Odile, Bobo'],['a6','Voyages','Fin du jour, Ziniaré'],['a2','Portraits','Clair-obscur'],['a7','Reportage','Retour du puits, Gorom-Gorom'],['a4','Portraits','Pagne et lunettes'],['a9','Portraits','Regard au ciel'],['a5','Mariages','Préparatifs, Koudougou'],['a8','Portraits','Studio, lumière chaude'],['a10','Mariages','La mariée, Ouaga']];
  return `<div class="xw">
  <header class="xw-nav"><a class="xw-logo" data-go=".xw-hero">Awa K.</a><nav><a data-go=".xw-ser">Séries</a><a data-go=".xw-tar">Tarifs</a><a data-go=".xw-ct">Contact</a></nav><a class="xw-btn" data-go=".xw-ct">Réserver une séance</a></header>
  <section class="xw-hero"><p class="xw-eye" data-r>Photographe · Ouagadougou</p><h1 data-r>${lines(['Des portraits','qui vous <em>ressemblent.</em>'])}</h1></section>
  <section class="xw-hs hs" data-hs data-3d><div class="hs-pin"><div class="hs-view"><div class="hs-track">${G.slice(0,8).map(([k,c,t])=>`<figure class="xw-f" data-lb="${k}" data-t="${t}" tabindex="0">${ph('awa/'+k,t,{ratio:'3/4'})}<figcaption>${t}</figcaption></figure>`).join('')}</div></div>
    <div class="xw-hint"><div class="hs-bar"><i></i></div><span>Faites défiler pour parcourir la série</span></div></div></section>
  <section class="xw-ser"><div class="xw-sh"><h2 data-r>Séries</h2><div class="flt" data-r>${['Tout','Portraits','Mariages','Reportage','Voyages'].map((f,i)=>`<button type="button" data-f="${i?f:'*'}" aria-pressed="${!i}">${f}</button>`).join('')}</div></div>
    <div class="xw-grid">${G.map(([k,c,t],i)=>`<figure class="xw-g" data-fc="${c}" data-lb="${k}" data-t="${t}" tabindex="0" data-r style="--d:${(i%3)*.07}s">${ph('awa/'+k,t)}<figcaption><b>${t}</b><span>${c}</span></figcaption></figure>`).join('')}</div></section>
  <section class="xw-ab">${ph('awa/a10','Portrait en studio',{px:.06,cls:'xw-abp'})}<div><h2 data-r>Quinze ans derrière l’objectif</h2><p data-r>Je photographie les gens comme ils sont, avec la lumière du Sahel. Séances en studio à Ouaga ou en extérieur, partout au Burkina.</p>
    <ul data-r><li><b data-count="15">0</b> ans de métier</li><li><b data-count="420">0</b> mariages</li><li><b data-count="48" data-suf=" h">0</b> pour vos premières photos</li></ul></div></section>
  <section class="xw-tar"><h2 data-r>Tarifs</h2><div class="xw-tg">${[['Portrait','35 000','1 h de séance · 15 photos retouchées'],['Famille','60 000','2 h · 30 photos · tirage offert'],['Mariage','dès 350 000','Journée complète · album imprimé']].map(([t,p,d],i)=>`<div class="xw-tc" data-tilt data-r style="--d:${i*.08}s"><h3>${t}</h3><b>${p} <small>FCFA</small></b><p>${d}</p></div>`).join('')}</div></section>
  <section class="xw-q"><blockquote data-r>« Awa a su nous mettre à l’aise en cinq minutes. Nos photos de mariage, on les regarde encore chaque semaine. »</blockquote><p data-r>Salimata et Issouf, mariés en 2025</p></section>
  <section class="xw-ct"><h2 data-r>Réservons votre séance</h2><div data-r>${picks('t',['Portrait','Famille','Mariage','Entreprise'],'Portrait')}<button type="button" class="xw-btn" data-act="toast" data-msg="Demande envoyée : Awa vous répond aujourd’hui.">Demander une date ${ARR}</button></div></section>
  <footer class="xw-ft">© Awa K. Photographie</footer>
  <div class="xw-lb" hidden role="dialog" aria-label="Photo en grand"><button type="button" class="xw-x" aria-label="Fermer">×</button><button type="button" class="xw-nv p" data-nv="-1" aria-label="Photo précédente">‹</button><img alt=""><p></p><button type="button" class="xw-nv n" data-nv="1" aria-label="Photo suivante">›</button></div></div>`; }

/* ======================================================================
   5. CLINIQUE LUMIÈRE (inspiré des sites de santé les mieux notés : prise de rendez-vous
   dès le premier écran, tarifs affichés, médecins présentés avec leur visage)
   ====================================================================== */
function lumiere(){
  const SP=[['Médecine générale','Consultations, certificats, suivi des maladies chroniques.','M12 4v16M4 12h16'],['Pédiatrie','Suivi de croissance, vaccins, urgences de l’enfant.','M12 21c-4-3-8-6-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-4 8-8 11z'],['Gynécologie','Suivi de grossesse, échographies, planning familial.','M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 10v8m-3-3h6'],['Cardiologie','ECG, holter, bilan cardiaque complet.','M3 12h4l2-5 4 10 2-5h6'],['Laboratoire','Analyses sanguines, résultats sous 24 h sur WhatsApp.','M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3'],['Imagerie','Radiographie et échographie sur place.','M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4']];
  const DR=[['drf','Dr Aminata Ouédraogo','Gynécologue'],['drm','Dr Karim Sawadogo','Médecin généraliste'],['drg','Dr Paul Zongo','Pédiatre']];
  const days=['Lun 8','Mar 9','Mer 10','Jeu 11','Ven 12','Sam 13'], hours=['08:30','09:00','10:15','11:00','14:30','15:45','16:30','17:15'];
  return `<div class="xl">
  <div class="xl-urg">Urgences 24 h/24 : <b>+226 25 00 00 00</b></div>
  <header class="xl-nav"><a class="xl-logo" data-go=".xl-hero"><i aria-hidden="true"></i>Clinique Lumière</a><nav><a data-go=".xl-sp">Spécialités</a><a data-go=".xl-dr">Médecins</a><a data-go=".xl-tx">Tarifs</a></nav><a class="xl-btn" data-go=".xl-bk">Prendre rendez-vous</a></header>
  <section class="xl-hero"><div class="xl-ht"><h1 data-r>${lines(['Des soins attentifs,','un rendez-vous','en une minute.'])}</h1>
      <div class="xl-bk" data-r style="--d:.2s"><label>Spécialité</label>${picks('s',['Médecine générale','Pédiatrie','Gynécologie','Cardiologie'],'Médecine générale')}
        <label>Jour</label>${picks('d',days,'Mar 9')}<label>Heure</label><div class="pk xl-h" data-pick="h">${hours.map((h,i)=>`<button type="button" data-v="${h}" aria-pressed="${h==='10:15'}"${i===1||i===5?' disabled':''}>${h}</button>`).join('')}</div>
        <button type="button" class="xl-btn wide" data-act="book">Confirmer le rendez-vous</button>
        <div class="xl-ok" hidden><b>Rendez-vous confirmé</b><span data-out></span><small>Un rappel vous sera envoyé par SMS la veille.</small></div></div></div>
    <div class="xl-hv">${ph('lumiere/hero','Médecin souriante en blouse blanche avec stéthoscope',{px:.05,eager:true,cls:'xl-hp'})}
      <ul class="xl-trust"><li><b>12</b> spécialités</li><li><b>24 h</b> pour vos résultats</li><li><b>Orange Money</b> accepté</li></ul></div></section>
  <section class="xl-sp"><h2 data-r>Nos spécialités</h2><div class="xl-spg">${SP.map(([t,d,p],i)=>`<div class="xl-sc" data-tilt data-r style="--d:${(i%3)*.07}s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section class="xl-pa">${ph('lumiere/child','Médecin recevant une jeune patiente en consultation',{px:.06,cls:'xl-pap'})}<div><h2 data-r>Un parcours simple, du rendez-vous aux résultats</h2>
    <ol>${[['Réservez en ligne','Choisissez le jour et l’heure : pas d’attente à l’accueil.'],['Consultez à l’heure','Votre médecin vous reçoit au créneau prévu.'],['Recevez vos résultats','Analyses et comptes rendus envoyés sur WhatsApp.']].map(([t,d],i)=>`<li data-r style="--d:${i*.1}s"><span>${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>
  <section class="xl-dr"><h2 data-r>Nos médecins</h2><div class="xl-drg">${DR.map(([k,n,s],i)=>`<div class="xl-dc" data-r style="--d:${i*.08}s">${ph('lumiere/'+k,n,{ratio:'4/5'})}<h3>${n}</h3><p>${s}</p><a data-go=".xl-bk">Prendre rendez-vous ${ARR}</a></div>`).join('')}</div></section>
  <section class="xl-tx"><div><h2 data-r>Des tarifs affichés, sans surprise</h2><p data-r>Paiement en espèces, par carte, Orange Money ou Moov Money. Prise en charge des principales assurances.</p></div>
    <table data-r><tbody>${[['Consultation de médecine générale','10 000'],['Consultation de spécialiste','15 000'],['Échographie','20 000'],['Bilan sanguin complet','25 000']].map(([t,p])=>`<tr><td>${t}</td><td>${p} FCFA</td></tr>`).join('')}</tbody></table></section>
  <section class="xl-pl"><h2 data-r>Un plateau technique moderne</h2><div class="xl-plg"><figure data-r>${ph('lumiere/surgery','Chirurgien au bloc opératoire',{ratio:'4/5'})}<figcaption>Bloc opératoire</figcaption></figure><figure data-r style="--d:.1s">${ph('lumiere/scan','Médecin montrant des images médicales sur une tablette',{ratio:'4/5'})}<figcaption>Imagerie et dossiers numériques</figcaption></figure></div></section>
  <footer class="xl-ft">Clinique Lumière · Secteur 15, Ouagadougou · +226 25 00 00 00</footer></div>`; }

/* ======================================================================
   6. KÔRÔ MARKET · épicerie en ligne (inspiré des boutiques en ligne de référence :
   grandes photos produits, ajout au panier sans quitter la page, livraison offerte visible)
   ====================================================================== */
function koro(){
  const PR=[['miel','Miel pur du Sahel','500 g','Épicerie',4500,'Meilleure vente'],['karite','Beurre de karité brut','250 g','Beauté',3000,''],['bissap','Sirop de bissap','75 cl','Épicerie',2500,'Nouveau'],['hibiscus','Fleurs d’hibiscus séchées','200 g','Épicerie',1500,''],['epices','Coffret d’épices du marché','6 épices','Épicerie',3500,''],['savon','Savon au karité','120 g','Beauté',1500,''],['panier','Panier tressé main','Ø 30 cm','Artisanat',7500,'Pièce unique']];
  return `<div class="xk">
  <div class="xk-bar" aria-hidden="true"><div>${'Livraison offerte dès 15 000 FCFA à Ouaga · Paiement Orange Money et Moov Money · Produits de producteurs du Burkina · '.repeat(3)}</div></div>
  <header class="xk-nav"><a class="xk-logo" data-go=".xk-hero">kôrô<i>market</i></a><nav><a data-go=".xk-shop">Boutique</a><a data-go=".xk-st">Producteurs</a></nav><button type="button" class="xk-cartbtn" data-act="cart" aria-label="Ouvrir le panier"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.5 12h-11zM9 7a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><b data-cn>0</b></button></header>
  <section class="xk-hero"><div class="xk-ht"><h1 data-r>${lines(['Le meilleur du marché,','livré chez vous.'])}</h1><p data-r style="--d:.2s">Miel, karité, bissap, épices : achetés directement aux producteurs, livrés en 24 h à Ouagadougou.</p>
      <div class="xk-cta" data-r style="--d:.3s"><a class="xk-btn" data-go=".xk-shop">Découvrir la boutique</a><span>${STAR.repeat(5)} 4,9 · 860 clients</span></div></div>
    <div class="xk-hv"><div class="xk-big" data-depth="5">${ph('koro/hero','Vendeuse d’épices sur un marché en plein air',{px:.05,eager:true})}</div><div class="xk-sm" data-depth="-14">${ph('koro/mielb','Miel coulant d’une cuillère en bois')}</div></div></section>
  <section class="xk-shop"><div class="xk-sh"><h2 data-r>La boutique</h2><div class="flt" data-r>${['Tout','Épicerie','Beauté','Artisanat'].map((f,i)=>`<button type="button" data-f="${i?f:'*'}" aria-pressed="${!i}">${f}</button>`).join('')}</div></div>
    <div class="xk-grid">${PR.map(([k,n,w,c,p,b],i)=>`<article class="xk-p" data-fc="${c}" data-r style="--d:${(i%4)*.06}s"><div class="xk-pi" data-tilt>${ph('koro/'+k,n,{ratio:'4/5'})}</div><div class="xk-pt"><div><h3>${n}</h3><p>${w}${b?` · <em>${b}</em>`:''}</p></div><b>${fcfa(p)}</b></div><button type="button" class="xk-add" data-add="${k}" data-n="${n}" data-p="${p}">Ajouter au panier</button></article>`).join('')}</div></section>
  <section class="xk-st">${ph('koro/market','Marché couvert avec étals de fruits et légumes',{px:.06,cls:'xk-stp'})}<div><h2 data-r>Du producteur à votre porte</h2>
    <ol>${[['Nous choisissons','Coopératives de femmes, apiculteurs et artisans que nous visitons nous-mêmes.'],['Nous payons juste','Le producteur fixe son prix, payé le jour même par Orange Money.'],['Nous livrons vite','En 24 h à Ouaga, en 72 h dans les grandes villes du pays.']].map(([t,d],i)=>`<li data-r style="--d:${i*.1}s"><span>0${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>
  <section class="xk-rv"><h2 data-r>Ils ont goûté</h2><div class="xk-rg">${[['« Le miel est incroyable, rien à voir avec celui du supermarché. »','Rasmata, Ouaga 2000'],['« Commandé à 10 h, livré à 16 h. Paiement Orange Money, simple. »','Hamed, Pissy'],['« Le karité est pur, ma peau dit merci. Je recommande. »','Clarisse, Bobo-Dioulasso']].map(([q,a],i)=>`<blockquote data-r style="--d:${i*.08}s"><span>${STAR.repeat(5)}</span><p>${q}</p><cite>${a}</cite></blockquote>`).join('')}</div></section>
  <footer class="xk-ft"><span>kôrô market · Ouagadougou</span><span>Paiement : Orange Money · Moov Money · espèces à la livraison</span></footer>
  <aside class="xk-cart" aria-label="Panier"><div class="xk-ch"><b>Votre panier</b><button type="button" data-act="cart" aria-label="Fermer le panier">×</button></div>
    <div class="xk-free"><span data-free>Plus que 15 000 FCFA pour la livraison offerte</span><div><i data-bar></i></div></div>
    <div class="xk-items" data-items><p class="xk-empty">Votre panier est vide.</p></div>
    <div class="xk-cf"><div><span>Total</span><b data-total>0 FCFA</b></div><div class="xk-pay"><span>Orange Money</span><span>Moov Money</span></div><button type="button" class="xk-btn" data-act="toast" data-msg="Paiement mobile : vous recevez une demande de validation sur votre téléphone.">Commander</button></div></aside></div>`; }

const DEMOS={
  archi:{title:'Atelier Latérite · architectes',url:'atelier-laterite.bf',build:archi},
  top3d:{title:'TOP 3D Studio',url:'top3dstudio.bf',build:top3d,dark:true},
  baobab:{title:'Restaurant Le Baobab',url:'lebaobab.bf',build:baobab},
  awa:{title:'Awa K. Photographie',url:'awak.photo',build:awa,dark:true},
  lumiere:{title:'Clinique Lumière',url:'cliniquelumiere.bf',build:lumiere},
  koro:{title:'Kôrô Market',url:'koro.bf',build:koro}
};

/* ============================== moteur commun ============================== */
let root=null, lastFocus=null, io=null, raf=0, tiltEl=null, lbList=[], lbI=0;
const sc=()=>$('.dl-site',root);
function shell(){ const d=document.createElement('div'); d.className='dl'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="dl-top"><div class="dl-info"><b data-t></b><small>Maquette interactive · faites défiler, cliquez, testez</small></div>
    <div class="dl-dev" role="group" aria-label="Affichage"><button type="button" data-dev="desk" aria-pressed="true">Ordinateur</button><button type="button" data-dev="mob" aria-pressed="false">Téléphone</button></div>
    <a class="btn dl-cta" href="/contact/">Je veux un site comme celui-ci</a><button type="button" class="dl-x" aria-label="Fermer la maquette">×</button></div>
  <div class="dl-stage"><div class="dl-frame"><div class="dl-bar"><i></i><i></i><i></i><span data-u></span></div><div class="dl-site" tabindex="0"></div><div class="dl-over"></div><div class="dl-toast" role="status" aria-live="polite"></div></div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',onClick);
  d.addEventListener('keydown',e=>{ if(e.key==='Escape'){ const lb=$('.xw-lb:not([hidden])',d); if(lb){ lb.hidden=true; return; } const c=$('.xk-cart.on',d); if(c){ c.classList.remove('on'); return; } close(); }
    if(e.key==='Enter'&&e.target.matches('[data-lb],[data-pv]')) e.target.click();
    if(e.target.matches('[data-ba]')&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){ e.target._swept=true; const v=clamp((parseFloat(e.target.style.getPropertyValue('--x'))||50)+(e.key==='ArrowLeft'?-5:5),0,100); setBA(e.target,v); e.preventDefault(); } });
  d.addEventListener('pointermove',onMove,{passive:true});
  d.addEventListener('pointerover',e=>{ const r=e.target.closest&&e.target.closest('[data-pv]'); if(r) preview(r); });
  d.addEventListener('focusin',e=>{ const r=e.target.closest&&e.target.closest('[data-pv]'); if(r) preview(r); });
  d.addEventListener('pointerdown',e=>{ const b=e.target.closest('[data-ba]'); if(!b) return; try{ b.setPointerCapture(e.pointerId); }catch(_){} b._drag=true; dragBA(b,e); });
  d.addEventListener('pointerup',e=>{ const b=e.target.closest('[data-ba]'); if(b) b._drag=false; });
  $('.dl-cta',d).addEventListener('click',()=>close(true));
  addEventListener('resize',()=>{ if(root&&root.classList.contains('open')){ layout(); fx(); } },{passive:true});
  return d; }

function fonts(){ if(document.getElementById('td-demo-fonts')) return; const l=document.createElement('link'); l.id='td-demo-fonts'; l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&display=swap'; document.head.appendChild(l); }

function open(id){ const D=DEMOS[id]; if(!D) return false; fonts(); if(!root) root=shell(); lastFocus=document.activeElement;
  root.setAttribute('aria-label','Maquette interactive : '+D.title); $('[data-t]',root).textContent=D.title; $('[data-u]',root).textContent=D.url;
  const site=sc(); site.className='dl-site'+(D.dark?' dark':''); site.innerHTML=D.build(); site.scrollTop=0; root.dataset.id=id;
  const over=$('.dl-over',root); over.innerHTML=''; $$('.dl-wa,.xk-cart,.xw-lb',site).forEach(el=>over.appendChild(el));
  lbList=$$('.xw-grid [data-lb]',site).map(f=>[f.dataset.lb,f.dataset.t]);
  CART.clear(); setDev('desk'); root.classList.add('open'); document.body.classList.add('lock');
  if(io) io.disconnect(); io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const t=e.target; t.classList.add('in'); io.unobserve(t);
      $$('[data-count]',t).forEach(count); if(t.matches('[data-count]')) count(t); if(t.matches('[data-ba]')) sweep(t); }),{root:site,threshold:.15});
  $$('[data-r]',site).forEach(el=>io.observe(el));
  site.onscroll=()=>{ if(!raf) raf=requestAnimationFrame(fx); };
  layout(); fx(); requestAnimationFrame(()=>{ layout(); fx(); $('.dl-x',root).focus({preventScroll:true}); });
  return true; }
function close(keepLock){ if(!root||!root.classList.contains('open')) return; root.classList.remove('open'); if(!keepLock&&!document.querySelector('.modal.open')) document.body.classList.remove('lock'); if(io) io.disconnect(); lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true}); }
function setDev(v){ $$('[data-dev]',root).forEach(b=>b.setAttribute('aria-pressed',b.dataset.dev===v)); const f=$('.dl-frame',root); f.classList.toggle('mob',v==='mob');
  layout(); fx(); clearTimeout(f._t); f._t=setTimeout(()=>{ layout(); fx(); },650); }

// hauteurs : sections « galerie horizontale » (la hauteur de défilement = la largeur de la galerie)
function layout(){ const s=sc(); if(!s) return; const vh=s.clientHeight; s.style.setProperty('--vh',vh+'px');
  $$('[data-hs]',s).forEach(sec=>{ const tr=$('.hs-track',sec), v=$('.hs-view',sec); sec.style.height=(Math.max(0,tr.scrollWidth-v.clientWidth)+vh)+'px'; }); }

// tous les effets liés au défilement, calculés dans une seule image d'animation
function fx(){ raf=0; const s=sc(); if(!s) return; const vh=s.clientHeight, top=s.getBoundingClientRect().top, still=RM();
  if(!still) $$('[data-px]',s).forEach(el=>{ const r=el.parentNode.getBoundingClientRect(); if(r.bottom<top-200||r.top>top+vh+200) return; const c=r.top-top+r.height/2-vh/2; el.style.transform=`translate3d(0,${(-c*+el.dataset.px).toFixed(1)}px,0) scale(1.16)`; });
  $$('[data-grow]',s).forEach(el=>{ const r=el.getBoundingClientRect(); el.style.setProperty('--g',still?1:clamp((vh-(r.top-top))/(vh*.9)).toFixed(3)); });
  $$('[data-hs]',s).forEach(sec=>{ const tr=$('.hs-track',sec), v=$('.hs-view',sec), r=sec.getBoundingClientRect(), max=sec.offsetHeight-vh; const p=max>0?clamp(-(r.top-top)/max):0;
    tr.style.transform=`translate3d(${(-p*Math.max(0,tr.scrollWidth-v.clientWidth)).toFixed(1)}px,0,0)`; const b=$('.hs-bar i',sec); if(b) b.style.transform=`scaleX(${p.toFixed(3)})`;
    if(sec.hasAttribute('data-3d')&&!still){ const vr=v.getBoundingClientRect(), cx=vr.left+vr.width/2; [...tr.children].forEach(c=>{ const cr=c.getBoundingClientRect(); const d=clamp((cr.left+cr.width/2-cx)/vr.width,-1.2,1.2);
      c.style.transform=`rotateY(${(-d*24).toFixed(2)}deg) translateZ(${(-Math.abs(d)*140).toFixed(1)}px) scale(${(1-Math.abs(d)*.06).toFixed(3)})`; c.style.opacity=(1-Math.max(0,Math.abs(d)-.7)*.9).toFixed(3); }); } });
  $$('[data-stack]',s).forEach(st=>{ const cs=$$('.x3-card',st); cs.forEach((c,i)=>{ const n=cs[i+1]; if(!n||still){ c.style.transform=''; c.style.filter=''; return; }
    const p=clamp(1-(n.getBoundingClientRect().top-top-90)/(vh*.85)); c.style.transform=`scale(${(1-p*.07).toFixed(3)}) translateY(${(-p*18).toFixed(1)}px)`; c.style.filter=`brightness(${(1-p*.5).toFixed(3)})`; }); });
  $$('.xa-story',s).forEach(st=>{ let best=null, bd=1e9; $$('.xa-step',st).forEach(x=>{ const r=x.getBoundingClientRect(); const d=Math.abs(r.top-top+r.height/2-vh*.5); if(d<bd){ bd=d; best=x; } });
    if(best&&!best.classList.contains('on')){ const k=best.dataset.k; $$('.xa-step',st).forEach(x=>x.classList.toggle('on',x===best)); $$('.xa-sfig .ph',st).forEach(f=>f.classList.toggle('on',f.dataset.k===k)); } }); }

// souris : inclinaison 3D des cartes + profondeur des images flottantes
function onMove(e){ if(RM()) return; const t=e.target.closest&&e.target.closest('[data-tilt]');
  if(tiltEl&&tiltEl!==t){ tiltEl.style.transform=''; tiltEl=null; }
  if(t){ const r=t.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; t.style.transform=`perspective(900px) rotateX(${(-y*9).toFixed(2)}deg) rotateY(${(x*11).toFixed(2)}deg) translateZ(6px)`; t.style.setProperty('--gx',(x+.5)*100+'%'); t.style.setProperty('--gy',(y+.5)*100+'%'); tiltEl=t; }
  const s=sc(); if(!s) return; const b=s.getBoundingClientRect(), mx=(e.clientX-b.left)/b.width-.5, my=(e.clientY-b.top)/b.height-.5;
  $$('[data-depth]',s).forEach(el=>{ const k=+el.dataset.depth; el.style.translate=`${(mx*k).toFixed(1)}px ${(my*k).toFixed(1)}px`; });
  const ba=e.target.closest&&e.target.closest('[data-ba]'); if(ba&&ba._drag) dragBA(ba,e); }
function setBA(b,v){ b.style.setProperty('--x',v+'%'); b.setAttribute('aria-valuenow',Math.round(v)); }
function dragBA(b,e){ const r=b.getBoundingClientRect(); b._swept=true; setBA(b,clamp((e.clientX-r.left)/r.width*100,0,100)); }
function sweep(b){ if(RM()||b._swept) return; const t0=performance.now(); (function f(t){ if(b._swept) return; const k=Math.min(1,(t-t0)/2200); setBA(b,50+Math.sin(k*Math.PI*2)*28*(1-k)); if(k<1) requestAnimationFrame(f); })(t0); }
function preview(r){ const box=r.closest('[data-panel]')?r.closest('.xb-mg'):null; if(!box) return; $$('[data-pv]',box).forEach(x=>x.classList.toggle('on',x===r)); $$('.xb-pv .ph',box).forEach(p=>p.classList.toggle('on',p.dataset.k===r.dataset.pv)); }
function count(el){ if(el._c) return; el._c=1; const n=+el.dataset.count, suf=el.dataset.suf||'', t0=performance.now();
  (function f(t){ const k=Math.min(1,(t-t0)/1500), e=1-Math.pow(1-k,3); el.textContent=Math.round(n*e).toLocaleString('fr-FR')+suf; if(k<1) requestAnimationFrame(f); })(t0); }
function toast(msg){ const t=$('.dl-toast',root); t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2800); }
function showLB(i){ const lb=$('.xw-lb',root); if(!lb||!lbList.length) return; lbI=(i+lbList.length)%lbList.length; const [k,t]=lbList[lbI]; const im=$('img',lb); im.src=IMG+'awa/'+k+'.webp'; im.alt=t; $('p',lb).textContent=t; lb.hidden=false; $('.xw-x',lb).focus({preventScroll:true}); }

const CART=new Map();
function renderCart(){ const o=$('.dl-over',root), s=sc(); let n=0,tot=0; CART.forEach(v=>{ n+=v.q; tot+=v.q*v.p; });
  $('[data-cn]',s).textContent=n; $('[data-total]',o).textContent=fcfa(tot);
  const left=Math.max(0,15000-tot); $('[data-free]',o).textContent=left?`Plus que ${fcfa(left)} pour la livraison offerte`:'Livraison offerte !'; $('[data-bar]',o).style.width=Math.min(100,tot/150)+'%';
  $('[data-items]',o).innerHTML=n?[...CART.entries()].map(([k,v])=>`<div class="xk-it"><img src="${IMG}koro/${k}.webp" alt=""><div><b>${v.n}</b><span>${v.q} × ${fcfa(v.p)}</span></div><div class="xk-q"><button type="button" data-q="-1" data-k="${k}" aria-label="Retirer un ${v.n}">−</button><button type="button" data-q="1" data-k="${k}" aria-label="Ajouter un ${v.n}">+</button></div></div>`).join(''):'<p class="xk-empty">Votre panier est vide.</p>'; }

function val(k){ const b=$(`[data-pick="${k}"] [aria-pressed="true"]`,sc()); return b?b.dataset.v:''; }
function onClick(e){ const s=sc(), frame=$('.dl-frame',root), t=e.target;
  if(t.closest('.dl-x')) return close();
  const dev=t.closest('[data-dev]'); if(dev) return setDev(dev.dataset.dev);
  if(!frame.contains(t)) return;
  const a=t.closest('a'); if(a) e.preventDefault();
  const go=t.closest('[data-go]'); if(go){ const el=$(go.dataset.go,s); if(el) s.scrollTo({top:el.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-56,behavior:RM()?'auto':'smooth'}); return; }
  const act=t.closest('[data-act]');
  if(act&&act.dataset.act==='toast') return toast(act.dataset.msg);
  if(act&&act.dataset.act==='cart') return $('.xk-cart',root).classList.toggle('on');
  if(act&&act.dataset.act==='book'){ $('.xl-ok [data-out]',s).textContent=`${val('s')} · ${val('d')} à ${val('h')}`; $('.xl-ok',s).hidden=false; act.hidden=true; return; }
  const pk=t.closest('[data-pick] button'); if(pk&&!pk.disabled){ $$('button',pk.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===pk));
    const out=$('.xb-bub[data-out]',s); if(out) out.innerHTML=`Bonjour, je souhaite réserver une table pour <b>${val('n')}</b> personnes <b>${val('j').toLowerCase()}</b> à <b>${val('h')}</b>.`;
    const ok=$('.xl-ok',s); if(ok&&!ok.hidden){ ok.hidden=true; $('[data-act="book"]',s).hidden=false; } return; }
  const tab=t.closest('[data-tab]'); if(tab){ $$('[data-tab]',s).forEach(b=>b.setAttribute('aria-selected',b===tab)); $$('[data-panel]',s).forEach(p=>{ p.hidden=p.dataset.panel!==tab.dataset.tab; }); const f=$(`[data-panel="${tab.dataset.tab}"] [data-pv]`,s); if(f) preview(f); return; }
  const acc=t.closest('[data-acc]'); if(acc){ const on=acc.getAttribute('aria-expanded')!=='true'; acc.setAttribute('aria-expanded',on); acc.nextElementSibling.hidden=!on; return; }
  const fl=t.closest('.flt button'); if(fl){ const box=fl.closest('section'); $$('.flt button',box).forEach(b=>b.setAttribute('aria-pressed',b===fl)); $$('[data-fc]',box).forEach(p=>p.classList.toggle('hid',fl.dataset.f!=='*'&&p.dataset.fc!==fl.dataset.f)); return; }
  const nv=t.closest('[data-nv]'); if(nv) return showLB(lbI+ +nv.dataset.nv);
  if(t.closest('.xw-x')||t.matches('.xw-lb')){ $('.xw-lb',root).hidden=true; return; }
  const lbf=t.closest('[data-lb]'); if(lbf){ const i=lbList.findIndex(x=>x[0]===lbf.dataset.lb); return showLB(i<0?0:i); }
  const add=t.closest('[data-add]'); if(add){ const k=add.dataset.add, c=CART.get(k)||{n:add.dataset.n,p:+add.dataset.p,q:0}; c.q++; CART.set(k,c); renderCart();
    add.classList.remove('pop'); void add.offsetWidth; add.classList.add('pop'); const b=$('.xk-cartbtn',s); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); toast(`${add.dataset.n} ajouté au panier`); return; }
  const q=t.closest('[data-q]'); if(q){ const c=CART.get(q.dataset.k); if(c){ c.q+=+q.dataset.q; if(c.q<=0) CART.delete(q.dataset.k); renderCart(); } return; }
}

window.TDDemos={open,has:id=>!!DEMOS[id]};
})();
