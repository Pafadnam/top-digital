/* TOP Digital : maquettes interactives des réalisations (chargé à la demande depuis app.js).
   Chaque maquette est un vrai mini-site : on le fait défiler, on clique, il réagit
   (réservation, panier, prise de rendez-vous, galerie), en version ordinateur ou téléphone. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ILL=window.TD_ILL||{};
const ill=(n,...a)=>ILL[n]?ILL[n](...a):'';
const fcfa=n=>n.toLocaleString('fr-FR').replace(/ | /g,' ')+' FCFA';
const WA='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
const ARR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" fill="currentColor"/></svg>';

/* ---------- TOP 3D Studio : portfolio cinématographique ---------- */
function top3d(){ const P=[['Résidence Les Manguiers','Rendu extérieur · Ouaga 2000','a'],['Siège Faso Invest','Animation 3D · 45 s','b'],['Villa Koulouba','Visite virtuelle 360°','c'],['Hôtel Silmandé','Rendu intérieur · Lobby','d']];
  return `<div class="d3">
  <header class="d3-nav"><b>TOP 3D <span>STUDIO</span></b><nav><a>Projets</a><a>Services</a><a>Studio</a></nav><a class="d3-btn sm" data-act="toast" data-msg="Demande envoyée : réponse sous 24 h">Demander un rendu</a></header>
  <section class="d3-hero"><div class="d3-hero-img" data-px=".35">${ill('building','dl3h')}</div><div class="d3-shade"></div>
    <div class="d3-hc"><span class="d3-eb" data-r>Studio de création 3D · Ouagadougou</span><h1 data-r class="d3-split"><span>Des images</span><span>qui font</span><span><em>décider.</em></span></h1>
    <p data-r>Rendus, animations et visites virtuelles qui vendent un projet avant la première pierre.</p><div class="d3-ctas" data-r><a class="d3-btn" data-go=".d3-work">Voir les projets ${ARR}</a><a class="d3-btn ghost" data-act="toast" data-msg="Lecture du showreel">Showreel 0:48</a></div></div>
    <div class="d3-scroll"><i></i>Défiler</div></section>
  <section class="d3-stats">${[[120,'+','rendus livrés'],[48,' h','pour un premier rendu'],[98,' %','de clients satisfaits'],[4,'K','résolution standard']].map(([n,u,l])=>`<div data-r><b data-count="${n}" data-suf="${u}">0${u}</b><small>${l}</small></div>`).join('')}</section>
  <section class="d3-work"><div class="d3-h"><span class="d3-eb">Projets récents</span><h2 data-r>Survolez un projet.</h2></div>
    <div class="d3-list">${P.map(([t,m,k],i)=>`<a class="d3-row" data-r data-img="${k}"><small>0${i+1}</small><b>${t}</b><span>${m}</span><i>${ARR}</i></a>`).join('')}
      <div class="d3-peek" aria-hidden="true">${P.map(([,,k])=>`<div data-k="${k}">${ill('building','dl3'+k)}</div>`).join('')}</div></div></section>
  <section class="d3-marq" aria-hidden="true"><div>${'Rendus extérieurs · Rendus intérieurs · Animations 3D · Visites virtuelles · Plans masse · '.repeat(3)}</div></section>
  <section class="d3-serv">${[['Rendus photoréalistes','Lumière du soir, matériaux réels, ambiance vivante.'],['Animations 3D','Un film de 30 à 90 s pour vos présentations et réseaux.'],['Visites virtuelles','Le client se promène dans le projet depuis son téléphone.']].map(([t,d],i)=>`<div class="d3-card" data-r style="--d:${i*.1}s"><small>0${i+1}</small><h3>${t}</h3><p>${d}</p></div>`).join('')}</section>
  <section class="d3-cta" data-r><h2>Votre projet mérite d'être vu.</h2><a class="d3-btn" data-act="toast" data-msg="Brief reçu : devis sous 24 h">Envoyer mon brief ${ARR}</a></section>
  <footer class="d3-foot"><b>TOP 3D STUDIO</b><span>Ouagadougou · Burkina Faso</span></footer>
  <a class="dl-wa" data-act="toast" data-msg="Ouverture de WhatsApp">${WA}</a></div>`; }

/* ---------- Restaurant Le Baobab : vitrine + réservation ---------- */
function baobab(){ const M={plats:[['rizgras','Riz gras au poulet','Riz parfumé à la tomate, poulet braisé.',2500],['to','Tô sauce gombo','Tô de maïs, sauce gombo, poisson fumé.',1500],['rizgras','Poulet bicyclette','Poulet fermier braisé au feu de bois.',4500]],grill:[['brochette','Brochettes de bœuf','Marinées, oignons, piment doux.',3000],['brochette','Brochettes de mouton','Épices du marché, attiéké.',3500],['brochette','Capitaine braisé','Poisson entier, alloco, sauce tomate.',6000]],boissons:[['to','Bissap maison','Fleurs d\'hibiscus, menthe, glacé.',800],['to','Jus de gingembre','Gingembre frais pressé, citron.',800],['to','Dêguê','Mil et lait caillé sucré.',1000]]};
  const card=([v,n,d,p],k)=>`<div class="db-dish" data-r style="--d:${k*.08}s"><div class="db-dimg">${ill('plate',v,'dlb'+n.length+k)}</div><div><b>${n}</b><p>${d}</p></div><span>${fcfa(p)}</span></div>`;
  return `<div class="db">
  <header class="db-nav"><span class="db-logo">${ill('baobab','#FFF6E9')}<b>Le Baobab</b></span><nav><a data-go=".db-menu">La carte</a><a data-go=".db-resa">Réserver</a><a data-go=".db-info">Nous trouver</a></nav><a class="db-btn sm" data-go=".db-resa">Réserver</a></header>
  <section class="db-hero"><div class="db-hc"><span class="db-eb" data-r><i class="db-live"></i>Ouvert aujourd'hui · 11 h – 23 h</span><h1 data-r>Une table,<br><em>mille saveurs.</em></h1><p data-r>Cuisine burkinabè généreuse, servie à l'ombre du grand baobab.</p>
    <div class="db-ctas" data-r><a class="db-btn" data-go=".db-resa">Réserver une table</a><a class="db-btn ghost" data-go=".db-menu">Voir la carte</a></div>
    <div class="db-rate" data-r><span class="db-stars">${STAR.repeat(5)}</span><b>4,8</b><small>· 312 avis Google</small></div></div>
    <div class="db-art"><div class="db-plate" data-px="-.12">${ill('plate','rizgras','dlbh')}</div><div class="db-steam"><i></i><i></i><i></i></div><div class="db-tag" data-r><small>Plat du jour</small><b>Poulet bicyclette</b><span>4 500 FCFA</span></div></div></section>
  <section class="db-menu"><div class="db-h"><span class="db-eb">La carte</span><h2 data-r>Nos incontournables</h2></div>
    <div class="db-tabs" role="tablist">${[['plats','Plats'],['grill','Grillades'],['boissons','Boissons']].map(([k,l],i)=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${!i}">${l}</button>`).join('')}</div>
    ${Object.entries(M).map(([k,a],i)=>`<div class="db-list" data-panel="${k}"${i?' hidden':''}>${a.map(card).join('')}</div>`).join('')}</section>
  <section class="db-resa"><div class="db-rl"><span class="db-eb">Réservation</span><h2 data-r>Votre table en 10 secondes.</h2><p data-r>Choisissez, envoyez : nous confirmons sur WhatsApp.</p></div>
    <div class="db-form" data-r><label>Nombre de personnes</label><div class="db-chips" data-pick="n">${[2,3,4,6,8].map((n,i)=>`<button type="button" aria-pressed="${i===0}" data-v="${n}">${n}</button>`).join('')}</div>
      <label>Heure</label><div class="db-chips" data-pick="h">${['12 h 00','13 h 00','19 h 30','20 h 30','21 h 00'].map((h,i)=>`<button type="button" aria-pressed="${i===2}" data-v="${h}">${h}</button>`).join('')}</div>
      <div class="db-msg"><small>Message prêt à envoyer</small><p data-out>Bonjour, je souhaite réserver une table pour <b>2</b> personnes ce soir à <b>19 h 30</b>.</p></div>
      <a class="db-btn wa" data-act="toast" data-msg="Message envoyé : le restaurant confirme en quelques minutes">${WA}Envoyer sur WhatsApp</a></div></section>
  <section class="db-info"><div data-r><h3>Nous trouver</h3><p>Avenue Kwame Nkrumah, Ouagadougou<br>Parking gratuit · Terrasse ombragée</p><a class="db-link" data-act="toast" data-msg="Ouverture de Google Maps">Itinéraire ${ARR}</a></div>
    <div data-r><h3>Horaires</h3><p>Lundi – samedi : 11 h – 23 h<br>Dimanche : 12 h – 22 h</p></div><div class="db-map" data-r><i></i><span>Le Baobab</span></div></section>
  <footer class="db-foot"><span class="db-logo">${ill('baobab','#FFF6E9')}<b>Le Baobab</b></span><small>Cuisine burkinabè · Ouagadougou</small></footer>
  <a class="dl-wa" data-go=".db-resa">${WA}</a></div>`; }

/* ---------- Awa K. Photographie : galerie plein écran ---------- */
function awa(){ const G=[['portrait','Portraits','Fatou, Gorom-Gorom'],['savanna','Voyages','Savane au crépuscule'],['fabric','Mariages','Faso Dan Fani'],['city','Voyages','Ouaga by night'],['portrait','Portraits','Ismaël, Bobo'],['savanna','Mariages','Cérémonie à Koudougou']];
  return `<div class="da">
  <header class="da-nav"><b>AWA K.</b><nav><a data-go=".da-gal">Séries</a><a data-go=".da-price">Tarifs</a><a data-go=".da-book">Contact</a></nav></header>
  <section class="da-hero"><div class="da-hi" data-px=".3">${ill('savanna','dlah')}</div><div class="da-hc"><small data-r>Photographe · Portrait &amp; voyage</small><h1 data-r>La lumière<br><em>du Faso.</em></h1></div><span class="da-count" data-r>01 / 06</span></section>
  <section class="da-intro" data-r><p>Je photographie les visages, les fêtes et les paysages du Burkina Faso avec une lumière naturelle et sincère.</p></section>
  <section class="da-gal"><div class="da-filt">${['Tout','Portraits','Mariages','Voyages'].map((t,i)=>`<button type="button" aria-pressed="${!i}" data-f="${i?t:'*'}">${t}</button>`).join('')}</div>
    <div class="da-grid">${G.map(([k,c,t],i)=>`<figure class="da-ph s${i%3}" data-r data-c="${c}" tabindex="0" style="--d:${i*.06}s"><div>${ill(k,'dla'+i)}</div><figcaption><small>${c}</small><b>${t}</b></figcaption></figure>`).join('')}</div></section>
  <section class="da-price"><h2 data-r>Tarifs clairs.</h2><div class="da-pcards">${[['Portrait','45 000','1 h · 15 photos retouchées'],['Événement','150 000','Demi-journée · 80 photos'],['Mariage','350 000','Journée · album inclus']].map(([t,p,d],i)=>`<div class="da-pc${i===1?' hot':''}" data-r style="--d:${i*.08}s"><small>${t}</small><b>${p}<span> FCFA</span></b><p>${d}</p></div>`).join('')}</div></section>
  <section class="da-book" data-r><h2>Réservons votre séance.</h2><a class="da-btn" data-act="toast" data-msg="Demande envoyée à Awa">${WA}Écrire à Awa</a></section>
  <div class="da-lb" hidden><button type="button" class="da-x" aria-label="Fermer">×</button><div class="da-lbi"></div><p></p></div></div>`; }

/* ---------- Clinique Lumière : prise de rendez-vous ---------- */
function lumiere(){ const days=['Lun 8','Mar 9','Mer 10','Jeu 11','Ven 12','Sam 13'];
  return `<div class="dc">
  <header class="dc-nav"><span class="dc-logo"><i></i>Clinique Lumière</span><nav><a data-go=".dc-serv">Spécialités</a><a data-go=".dc-team">Médecins</a><a data-go=".dc-price">Tarifs</a></nav><a class="dc-urg"><i></i>Urgences 24 h/24 · 25 30 00 00</a></header>
  <section class="dc-hero"><div class="dc-hc"><span class="dc-eb" data-r>Centre médical · Ouagadougou</span><h1 data-r>Votre santé mérite<br><em>la lumière.</em></h1><p data-r>Consultations, analyses et suivi de grossesse. Rendez-vous en ligne en moins d'une minute.</p>
    <div class="dc-trust" data-r><div><b>4,9</b><small>${STAR} 520 avis</small></div><div><b>12</b><small>médecins</small></div><div><b>15 min</b><small>d'attente en moyenne</small></div></div></div>
    <div class="dc-book" data-r><b class="dc-bt">Prendre rendez-vous</b>
      <label>Spécialité</label><div class="dc-chips" data-pick="s">${['Médecine générale','Pédiatrie','Gynécologie','Laboratoire'].map((t,i)=>`<button type="button" aria-pressed="${!i}" data-v="${t}">${t}</button>`).join('')}</div>
      <label>Jour</label><div class="dc-days" data-pick="d">${days.map((d,i)=>`<button type="button" aria-pressed="${i===1}" data-v="${d}"><small>${d.split(' ')[0]}</small><b>${d.split(' ')[1]}</b></button>`).join('')}</div>
      <label>Heure</label><div class="dc-chips" data-pick="h">${['08:00','09:30','11:00','14:30','16:00'].map((h,i)=>`<button type="button" aria-pressed="${i===1}" data-v="${h}"${i===2?' disabled':''}>${h}</button>`).join('')}</div>
      <a class="dc-btn" data-act="book">Confirmer le rendez-vous</a>
      <div class="dc-ok" hidden><span>✓</span><b>Rendez-vous confirmé</b><p data-out></p><small>Un rappel vous sera envoyé par SMS la veille.</small></div></div></section>
  <section class="dc-serv"><h2 data-r>Nos spécialités</h2><div class="dc-sg">${[['Médecine générale','Consultation, certificat, suivi chronique'],['Pédiatrie','Vaccins et suivi de croissance'],['Gynécologie','Suivi de grossesse, échographie'],['Laboratoire','Résultats en ligne sous 24 h']].map(([t,d],i)=>`<div class="dc-s" data-r style="--d:${i*.07}s"><i><svg viewBox="0 0 24 24"><path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z" fill="currentColor"/></svg></i><b>${t}</b><p>${d}</p></div>`).join('')}</div></section>
  <section class="dc-team"><h2 data-r>Une équipe à votre écoute</h2><div class="dc-tg">${[['Dr A. Ouédraogo','Médecin généraliste','AO','#0E6BA8'],['Dr M. Sawadogo','Pédiatre','MS','#2EC4B6'],['Dr F. Kaboré','Gynécologue','FK','#5B8DEF']].map(([n,r,a,c],i)=>`<div class="dc-doc" data-r style="--d:${i*.08}s"><span style="--c:${c}">${a}</span><b>${n}</b><small>${r}</small><em>${STAR} 4,9</em></div>`).join('')}</div></section>
  <section class="dc-price"><h2 data-r>Des tarifs affichés, sans surprise</h2><div class="dc-pl" data-r>${[['Consultation générale','5 000'],['Consultation pédiatrique','7 500'],['Échographie','15 000'],['Bilan sanguin complet','12 000']].map(([t,p])=>`<div><span>${t}</span><b>${p} FCFA</b></div>`).join('')}</div></section>
  <section class="dc-quote" data-r><p>« Rendez-vous pris le matin, consultation l'après-midi. Accueil chaleureux et médecins attentifs. »</p><small>Mariam, patiente depuis 2023</small></section>
  <footer class="dc-foot"><span class="dc-logo"><i></i>Clinique Lumière</span><small>Lundi – samedi · 7 h – 20 h · Urgences 24 h/24</small></footer></div>`; }

/* ---------- Kôrô Market : boutique en ligne ---------- */
function koro(){ const PR=[['Miel pur du Sahel','250 g','#FFC53D',3500,'miel'],['Beurre de karité','200 g','#F6F1E7',2500,'karite'],['Sirop de bissap','50 cl','#C2185B',2000,'bissap'],['Mangues séchées','150 g','#FF9F1C',1800,'mangue'],['Soumbala artisanal','100 g','#6D4C2F',1200,'epice'],['Savon au karité','120 g','#E6F4EC',1500,'karite']];
  return `<div class="dk">
  <div class="dk-top">Livraison offerte dès 15 000 FCFA à Ouagadougou · Paiement Orange Money et Moov Money</div>
  <header class="dk-nav"><span class="dk-logo">${ill('basket','#0F7A4E')}<b>kôrô</b><small>market</small></span><nav><a data-go=".dk-shop">Boutique</a><a data-go=".dk-story">Producteurs</a></nav><button type="button" class="dk-cartbtn" data-act="cart" aria-label="Ouvrir le panier"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11l2-8H6.2" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="9" cy="20" r="1.6" fill="currentColor"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/></svg><b data-cn>0</b></button></header>
  <section class="dk-hero"><div class="dk-hc"><span class="dk-eb" data-r>Récolte de saison</span><h1 data-r>Le meilleur<br>du Faso,<br><em>livré chez vous.</em></h1><p data-r>Miel, karité, bissap : directement des coopératives, livrés en 24 h.</p><a class="dk-btn" data-r data-go=".dk-shop">Découvrir la boutique ${ARR}</a></div>
    <div class="dk-art"><div class="dk-blob" data-px="-.1"></div><div class="km-jar j1" data-px="-.18"><span class="lid"></span><div class="lb"><b>kôrô</b><small>Miel pur</small><em>250 g</em></div></div><div class="km-jar j2" data-px="-.06"><span class="lid"></span><div class="lb"><b>kôrô</b><small>Beurre de karité</small><em>200 g</em></div></div></div></section>
  <section class="dk-shop"><div class="dk-h"><h2 data-r>Nos produits</h2><div class="dk-cats">${['Tout','Épicerie','Beauté','Boissons'].map((t,i)=>`<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
    <div class="dk-grid">${PR.map(([n,w,c,p,k],i)=>`<div class="dk-p" data-r style="--d:${i*.06}s;--pc:${c}"><div class="dk-pi"><div class="dk-jar"><span></span><b>kôrô</b><small>${n.split(' ')[0]}</small></div>${i===0?'<em>Best-seller</em>':''}</div><b>${n}</b><small>${w}</small><div class="dk-pf"><span>${fcfa(p)}</span><button type="button" data-add="${i}" data-n="${n}" data-p="${p}" aria-label="Ajouter ${n} au panier">+</button></div></div>`).join('')}</div></section>
  <section class="dk-story"><div data-r><span class="dk-eb">Nos producteurs</span><h2>48 coopératives,<br>surtout des femmes.</h2><p>Chaque achat est payé au juste prix aux productrices de karité et de miel.</p></div><div class="dk-nums">${[['48','coopératives'],['24 h','livraison'],['4,9/5','avis clients']].map(([b,s])=>`<div data-r><b>${b}</b><small>${s}</small></div>`).join('')}</div></section>
  <footer class="dk-foot"><span class="dk-logo">${ill('basket','#F6F1E7')}<b>kôrô</b><small>market</small></span><small>Paiement sécurisé · Orange Money · Moov Money · Carte</small></footer>
  <aside class="dk-cart" aria-label="Panier"><div class="dk-ch"><b>Votre panier</b><button type="button" data-act="cart" aria-label="Fermer le panier">×</button></div>
    <div class="dk-free"><small data-free>Plus que 15 000 FCFA pour la livraison offerte</small><i><b data-bar></b></i></div><div class="dk-items" data-items><p class="dk-empty">Votre panier est vide.</p></div>
    <div class="dk-cf"><div><span>Total</span><b data-total>0 FCFA</b></div><div class="dk-pay"><span>Orange Money</span><span>Moov Money</span><span>Carte</span></div><a class="dk-btn" data-act="toast" data-msg="Paiement mobile : code de validation envoyé par SMS">Payer maintenant</a></div></aside></div>`; }

const DEMOS={
  top3d:{title:'TOP 3D Studio',url:'top3dstudio.bf',build:top3d,dark:true},
  baobab:{title:'Restaurant Le Baobab',url:'lebaobab.bf',build:baobab},
  awa:{title:'Awa K. Photographie',url:'awak.photo',build:awa,dark:true},
  lumiere:{title:'Clinique Lumière',url:'cliniquelumiere.bf',build:lumiere},
  koro:{title:'Kôrô Market',url:'koro.bf',build:koro}
};

let root=null, lastFocus=null, io=null, raf=0;
function shell(){ const d=document.createElement('div'); d.className='dl'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="dl-top"><div class="dl-info"><b data-t></b><small>Maquette interactive · faites défiler, cliquez, testez</small></div>
    <div class="dl-dev" role="group" aria-label="Affichage"><button type="button" data-dev="desk" aria-pressed="true">Ordinateur</button><button type="button" data-dev="mob" aria-pressed="false">Téléphone</button></div>
    <a class="btn dl-cta" href="/contact/">Je veux un site comme celui-ci</a><button type="button" class="dl-x" aria-label="Fermer la maquette">×</button></div>
  <div class="dl-stage"><div class="dl-frame"><div class="dl-bar"><i></i><i></i><i></i><span data-u></span></div><div class="dl-site" tabindex="0"></div><div class="dl-over"></div><div class="dl-toast" role="status" aria-live="polite"></div></div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',onClick); d.addEventListener('keydown',e=>{ if(e.key==='Escape'){ const lb=$('.da-lb:not([hidden])',d); if(lb){ lb.hidden=true; return; } close(); } if(e.key==='Enter'&&e.target.matches('.da-ph')) e.target.click(); });
  $('.dl-cta',d).addEventListener('click',()=>close(true));
  return d; }

function open(id){ const D=DEMOS[id]; if(!D) return false; if(!root) root=shell(); lastFocus=document.activeElement;
  root.setAttribute('aria-label','Maquette interactive : '+D.title); $('[data-t]',root).textContent=D.title; $('[data-u]',root).textContent=D.url;
  const site=$('.dl-site',root); site.className='dl-site'+(D.dark?' dark':''); site.innerHTML=D.build(); site.scrollTop=0; root.dataset.id=id;
  const over=$('.dl-over',root); over.innerHTML=''; $$('.dl-wa,.dk-cart,.da-lb',site).forEach(el=>over.appendChild(el));
  CART.clear(); setDev('desk'); root.classList.add('open'); document.body.classList.add('lock');
  // apparitions au défilement, compteurs
  if(io) io.disconnect(); io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); $$('[data-count]',e.target).forEach(count); if(e.target.matches('[data-count]')) count(e.target); }),{root:site,threshold:.18});
  $$('[data-r],.d3-stats>div',site).forEach(el=>io.observe(el));
  site.onscroll=()=>{ if(!raf) raf=requestAnimationFrame(parallax); }; parallax();
  requestAnimationFrame(()=>{ $('.dl-x',root).focus({preventScroll:true}); });
  if(id==='top3d') peek(site);
  return true; }
function close(keepLock){ if(!root||!root.classList.contains('open')) return; root.classList.remove('open'); if(!keepLock&&!document.querySelector('.modal.open')) document.body.classList.remove('lock'); if(io) io.disconnect(); lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true}); }
function setDev(v){ $$('[data-dev]',root).forEach(b=>b.setAttribute('aria-pressed',b.dataset.dev===v)); $('.dl-frame',root).classList.toggle('mob',v==='mob'); }
function parallax(){ raf=0; const site=$('.dl-site',root); if(!site) return; const y=site.scrollTop; if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('[data-px]',site).forEach(el=>{ el.style.transform=`translate3d(0,${(y*+el.dataset.px).toFixed(1)}px,0)`; }); }
function count(el){ if(el._c) return; el._c=1; const n=+el.dataset.count, suf=el.dataset.suf||'', t0=performance.now();
  (function f(t){ const k=Math.min(1,(t-t0)/1400), e=1-Math.pow(1-k,3); el.textContent=Math.round(n*e)+suf; if(k<1) requestAnimationFrame(f); })(t0); }
function toast(msg){ const t=$('.dl-toast',root); t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2600); }
function peek(site){ const box=$('.d3-peek',site); $$('.d3-row',site).forEach(r=>{ const show=()=>{ $$('[data-k]',box).forEach(d=>d.classList.toggle('on',d.dataset.k===r.dataset.img)); box.classList.add('on'); };
  r.addEventListener('mouseenter',show); r.addEventListener('focus',show); r.addEventListener('mouseleave',()=>box.classList.remove('on')); });
  $('.d3-list',site).addEventListener('mousemove',e=>{ const b=$('.d3-list',site).getBoundingClientRect(); box.style.transform=`translate(${e.clientX-b.left}px,${e.clientY-b.top}px)`; }); }

const CART=new Map();
function renderCart(site){ let n=0,tot=0; CART.forEach(v=>{ n+=v.q; tot+=v.q*v.p; });
  $('[data-cn]',site).textContent=n; $('[data-total]',site).textContent=fcfa(tot);
  const left=Math.max(0,15000-tot); $('[data-free]',site).textContent=left?`Plus que ${fcfa(left)} pour la livraison offerte`:'Livraison offerte !'; $('[data-bar]',site).style.width=Math.min(100,tot/150)+'%';
  $('[data-items]',site).innerHTML=n?[...CART.entries()].map(([k,v])=>`<div class="dk-it"><b>${v.n}</b><span>${v.q} × ${fcfa(v.p)}</span><div><button type="button" data-q="-1" data-k="${k}" aria-label="Retirer">−</button><button type="button" data-q="1" data-k="${k}" aria-label="Ajouter">+</button></div></div>`).join(''):'<p class="dk-empty">Votre panier est vide.</p>'; }

function onClick(e){ const sc=$('.dl-site',root), site=$('.dl-frame',root), t=e.target;
  if(t.closest('.dl-x')) return close();
  const dev=t.closest('[data-dev]'); if(dev) return setDev(dev.dataset.dev);
  if(!site.contains(t)) return;
  const a=t.closest('a'); if(a&&!a.closest('.dl-top')) e.preventDefault();
  const go=t.closest('[data-go]'); if(go){ const el=$(go.dataset.go,site); if(el) sc.scrollTo({top:el.offsetTop-60,behavior:'smooth'}); return; }
  const act=t.closest('[data-act]');
  if(act&&act.dataset.act==='toast') return toast(act.dataset.msg);
  if(act&&act.dataset.act==='cart') return $('.dk-cart',site).classList.toggle('on');
  if(act&&act.dataset.act==='book'){ const v=k=>$(`[data-pick="${k}"] [aria-pressed="true"]`,site).dataset.v; $('.dc-ok [data-out]',site).textContent=`${v('s')} · ${v('d')} à ${v('h')}`; $('.dc-ok',site).hidden=false; act.hidden=true; return; }
  const pick=t.closest('[data-pick] button'); if(pick&&!pick.disabled){ $$('button',pick.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===pick));
    const out=$('.db-msg [data-out]',site); if(out){ const v=k=>$(`[data-pick="${k}"] [aria-pressed="true"]`,site).dataset.v; out.innerHTML=`Bonjour, je souhaite réserver une table pour <b>${v('n')}</b> personnes ce soir à <b>${v('h')}</b>.`; }
    const ok=$('.dc-ok',site); if(ok&&!ok.hidden){ ok.hidden=true; $('[data-act="book"]',site).hidden=false; } return; }
  const tab=t.closest('[data-tab]'); if(tab){ $$('[data-tab]',site).forEach(b=>b.setAttribute('aria-selected',b===tab)); $$('[data-panel]',site).forEach(p=>{ p.hidden=p.dataset.panel!==tab.dataset.tab; $$('[data-r]',p).forEach(x=>x.classList.add('in')); }); return; }
  const f=t.closest('.da-filt button'); if(f){ $$('.da-filt button',site).forEach(b=>b.setAttribute('aria-pressed',b===f)); $$('.da-ph',site).forEach(p=>p.classList.toggle('hid',f.dataset.f!=='*'&&p.dataset.c!==f.dataset.f)); return; }
  const ph=t.closest('.da-ph'); if(ph){ const lb=$('.da-lb',site); $('.da-lbi',lb).innerHTML=$('div',ph).innerHTML; $('p',lb).textContent=$('b',ph).textContent; lb.hidden=false; $('.da-x',lb).focus(); return; }
  if(t.closest('.da-x')||t.matches('.da-lb')){ $('.da-lb',site).hidden=true; return; }
  const cat=t.closest('.dk-cats button'); if(cat){ $$('.dk-cats button',site).forEach(b=>b.setAttribute('aria-pressed',b===cat)); return; }
  const add=t.closest('[data-add]'); if(add){ const k=add.dataset.add, c=CART.get(k)||{n:add.dataset.n,p:+add.dataset.p,q:0}; c.q++; CART.set(k,c); renderCart(site); add.classList.remove('pop'); void add.offsetWidth; add.classList.add('pop'); const b=$('.dk-cartbtn',site); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); toast(`${add.dataset.n} ajouté au panier`); return; }
  const q=t.closest('[data-q]'); if(q){ const c=CART.get(q.dataset.k); if(c){ c.q+=+q.dataset.q; if(c.q<=0) CART.delete(q.dataset.k); renderCart(site); } return; }
}

window.TDDemos={open,has:id=>!!DEMOS[id]};
})();
