/* Kodaro — scripts communs (v3 + couche premium v4 + personnalité) */
(function(){
'use strict';
document.body.classList.remove('no-js');
var EN = (document.documentElement.lang || '').slice(0,2) === 'en';
var $ = function(s,c){return (c||document).querySelector(s)};
var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var phone = window.matchMedia('(max-width: 700px)').matches;

/* En-tête */
var top = $('#top');
if (top) { var onS = function(){ top.classList.toggle('scrolled', window.scrollY > 8); }; onS(); window.addEventListener('scroll', onS, {passive:true}); }

/* Menu */
var burger = $('#burger'), menu = $('#menu');
if (burger && menu) {
  var setMenu = function(o){ menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? (EN ? 'Close menu' : 'Fermer le menu') : (EN ? 'Open menu' : 'Ouvrir le menu')); };
  burger.addEventListener('click', function(){ setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function(e){ if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  document.addEventListener('click', function(e){ if (menu.classList.contains('open') && !e.target.closest('#menu,#burger')) setMenu(false); });
}

/* Année */
$$('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });

/* Lecteurs vidéo : aperçu visible, version verticale sur téléphone, lecture unique */
$$('[data-player]').forEach(function(box){
  var v = $('video', box), b = $('.play', box), pv = $('.pv', box);
  if (!v) return;
  if (phone && v.dataset.vsrc) {
    var so = $('source', v); if (so) so.src = v.dataset.vsrc + '#t=0.1';
    v.poster = v.dataset.vposter; if (pv) pv.src = v.dataset.vposter;
    box.classList.add('v916'); v.load();
  }
  var hide = function(){ if (b) b.classList.add('hide'); if (pv) pv.classList.add('hide'); };
  if (b) b.addEventListener('click', function(){ v.controls = true; var p = v.play(); if (p && p.catch) p.catch(function(){}); hide(); });
  v.addEventListener('play', function(){
    hide();
    $$('video').forEach(function(o){ if (o !== v && !o.paused) o.pause(); });
  });
});

/* Notifications du hero */
$$('[data-toasts]').forEach(function(zone){
  var items = $$('.toast', zone), k = 0;
  if (!items.length) return;
  if (reduce) { items[0].classList.add('on'); return; }
  function next(){
    var cur = items[k % items.length], prev = items[(k - 1 + items.length) % items.length];
    if (k > 0) { prev.classList.remove('on'); prev.classList.add('off'); setTimeout(function(){ prev.classList.remove('off'); }, 500); }
    cur.classList.add('on'); k++;
  }
  setTimeout(next, 900); setInterval(next, 3400);
});

/* Chiffres animés */
var fmt = function(n, d){ return n.toLocaleString('fr-FR', {minimumFractionDigits:d, maximumFractionDigits:d}); };
function countUp(el){
  var to = parseFloat(el.dataset.count), d = parseInt(el.dataset.dec || '0', 10), t0 = null;
  if (reduce) { el.textContent = fmt(to, d); return; }
  function step(ts){ if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1300, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, d); if (p < 1) requestAnimationFrame(step); }
  requestAnimationFrame(step);
}
if ('IntersectionObserver' in window) {
  var cio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }); }, {threshold:.6});
  $$('[data-count]').forEach(function(el){ if (!el.closest('.xp-panel[hidden]')) cio.observe(el); });
}

/* Avant / après */
$$('.ba-w').forEach(function(w){
  var sw = $('.sw', w), bs = $$('button', sw), sc = $('[data-score]', w), auto = true;
  function set(s){ w.dataset.s = s; sw.dataset.s = s; bs.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.s === s); }); if (sc) sc.innerHTML = sc.dataset[s]; }
  bs.forEach(function(b){ b.addEventListener('click', function(){ auto = false; set(b.dataset.s); }); });
  if ('IntersectionObserver' in window && !reduce) {
    var o = new IntersectionObserver(function(es){ if (es[0].isIntersecting) { setTimeout(function(){ if (auto) set('avec'); }, 2400); o.disconnect(); } }, {threshold:.45});
    o.observe(w);
  }
  set('sans');
});

/* Explorateurs de fonctions (un par espace) */
$$('.xp').forEach(function(xp){
  var tabs = $$('[role=tab]', xp);
  function show(t, focus){
    tabs.forEach(function(o){ var on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; });
    $$('.xp-panel', xp).forEach(function(p){
      var on = p.id === t.getAttribute('aria-controls');
      p.hidden = !on; p.classList.toggle('on', on);
      if (on) {
        var a = $('.anim', p); if (a) { a.classList.remove('in'); void a.offsetWidth; a.classList.add('in'); }
        $$('[data-count]', p).forEach(countUp);
      }
    });
    if (focus) t.scrollIntoView({block:'nearest', inline:'center', behavior: reduce ? 'auto' : 'smooth'});
  }
  tabs.forEach(function(t, i){
    t.addEventListener('click', function(){ show(t, true); });
    t.addEventListener('keydown', function(e){
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); n.focus(); show(n, true); }
    });
  });
});

/* Une journée avec Kodaro */
$$('.jr').forEach(function(jr){
  var bs = $$('.jr-times button', jr), ss = $$('.jr-s', jr), cur = 0, auto = true, timer = null, DUR = 6500;
  function show(i){
    cur = i;
    bs.forEach(function(b, k){
      var on = k === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      var bar = $('i', b); bar.style.transition = 'none'; bar.style.width = '0';
      if (on && auto && !reduce) { void bar.offsetWidth; bar.style.transition = 'width ' + DUR + 'ms linear'; bar.style.width = '100%'; }
    });
    ss.forEach(function(s, k){ s.classList.toggle('on', k === i); s.hidden = k !== i; });
  }
  function loop(){ clearTimeout(timer); if (!auto || reduce) return; timer = setTimeout(function(){ show((cur + 1) % bs.length); loop(); }, DUR); }
  bs.forEach(function(b, i){
    b.addEventListener('click', function(){ auto = false; clearTimeout(timer); show(i); b.scrollIntoView({block:'nearest', inline:'center', behavior:'smooth'}); });
    b.addEventListener('keydown', function(e){
      var n = e.key === 'ArrowRight' ? (i + 1) % bs.length : e.key === 'ArrowLeft' ? (i - 1 + bs.length) % bs.length : null;
      if (n !== null) { e.preventDefault(); auto = false; clearTimeout(timer); show(n); bs[n].focus(); }
    });
  });
  show(0);
  if ('IntersectionObserver' in window) {
    var started = false;
    new IntersectionObserver(function(es){ if (es[0].isIntersecting && !started) { started = true; show(0); loop(); } }, {threshold:.3}).observe(jr);
  }
});

/* Sous-navigation des fonctionnalités : section active */
var sub = $$('.subnav a');
if (sub.length && 'IntersectionObserver' in window) {
  var so = new IntersectionObserver(function(es){ es.forEach(function(e){
    if (e.isIntersecting) sub.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
  }); }, {rootMargin:'-40% 0px -55% 0px'});
  $$('.esp').forEach(function(s){ so.observe(s); });
}

/* FAQ : ouverture douce, une question à la fois */
$$('.faq details').forEach(function(d){
  var sum = $('summary', d), ans = $('.ans', d);
  if (!sum || !ans) return;
  sum.addEventListener('click', function(e){
    if (reduce || !ans.animate) return;
    e.preventDefault();
    if (d.open) {
      var a = ans.animate([{height: ans.offsetHeight + 'px', opacity:1},{height:'0px', opacity:0}], {duration:280, easing:'ease-out'});
      a.onfinish = function(){ d.open = false; };
    } else {
      $$('details[open]', d.parentNode).forEach(function(o){ if (o !== d) o.open = false; });
      d.open = true;
      ans.animate([{height:'0px', opacity:0},{height: ans.offsetHeight + 'px', opacity:1}], {duration:320, easing:'ease-out'});
    }
  });
});

/* Formulaires : pré-remplissage depuis l'adresse, envoi, date minimale */
var q = new URLSearchParams(location.search);
['formule','sujet'].forEach(function(k){
  var v = q.get(k), sel = $('[name=' + k + ']');
  if (v && sel) $$('option', sel).forEach(function(o){ if (o.value === v) sel.value = v; });
});
$$('input[type=date]').forEach(function(d){ var t = new Date(); t.setDate(t.getDate() + 1); d.min = t.toISOString().slice(0,10); });
$$('form[data-send]').forEach(function(form){
  var btn = $('button[type=submit]', form), html = btn ? btn.innerHTML : '';
  form.addEventListener('submit', function(e){
    if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); return; }
    if (btn) { btn.disabled = true; btn.textContent = EN ? 'Sending…' : 'Envoi en cours…'; }
  });
  window.addEventListener('pageshow', function(){ if (btn) { btn.disabled = false; btn.innerHTML = html; } });
});
var sujet = $('select[name=sujet]'), dateBox = $('#demo-fields');
if (sujet && dateBox) {
  var sync = function(){ var on = sujet.value === 'Réserver une démo' || sujet.value === 'Book a demo'; dateBox.hidden = !on; $$('input,select', dateBox).forEach(function(i){ if (i.dataset.req) i.required = on; }); };
  sujet.addEventListener('change', sync); sync();
}

/* Apparitions au défilement */
if ('IntersectionObserver' in window && !reduce) {
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  $$('.rv').forEach(function(el){
    var sib = Array.prototype.filter.call(el.parentElement.children, function(c){ return c.classList.contains('rv'); });
    var i = sib.indexOf(el); if (sib.length > 1 && i > 0) el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
    io.observe(el);
  });
} else $$('.rv').forEach(function(el){ el.classList.add('in'); });
})();
/* Aperçu animé du premier onglet de chaque explorateur, quand il devient visible */
(function(){
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.xp .anim').forEach(function(a){ a.classList.add('in'); }); return; }
  var o = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { var a = e.target.querySelector('.xp-panel:not([hidden]) .anim'); if (a) a.classList.add('in'); o.unobserve(e.target); } }); }, {threshold:.25});
  document.querySelectorAll('.xp').forEach(function(x){ o.observe(x); });
})();

/* =====================================================================
   LIEN FAQ : ajouté au menu et au pied de page de toutes les pages
   ===================================================================== */
(function(){
  if ((document.documentElement.lang || 'fr').slice(0,2) === 'en') return;
  var ici = /faq\.html$/.test(location.pathname);
  function lien(txt){ var a = document.createElement('a'); a.href = 'faq.html'; a.textContent = txt; if (ici) a.setAttribute('aria-current', 'page'); return a; }
  var menu = document.getElementById('menu');
  if (menu && !menu.querySelector('a[href="faq.html"]')) {
    var t = menu.querySelector('a[href="tarifs.html"]');
    if (t) t.parentNode.insertBefore(lien('FAQ'), t.nextSibling); else menu.appendChild(lien('FAQ'));
  }
  var col = document.querySelector('footer nav.col[aria-label="Produit"]');
  if (col && !col.querySelector('a[href="faq.html"]')) {
    var t2 = col.querySelector('a[href="tarifs.html"]');
    if (t2) t2.parentNode.insertBefore(lien('Questions fréquentes'), t2.nextSibling); else col.appendChild(lien('Questions fréquentes'));
  }
})();

/* =====================================================================
   LIEN BLOG : ajouté au menu et au pied de page de toutes les pages
   ===================================================================== */
(function(){
  if ((document.documentElement.lang || 'fr').slice(0,2) === 'en') return;
  function lien(){ var a = document.createElement('a'); a.href = '/blog/'; a.textContent = 'Blog'; return a; }
  function poser(z){
    if (!z || z.querySelector('a[href="/blog/"], a[href="blog/"], a[href="/blog/index.html"]')) return;
    var t = z.querySelector('a[href="tarifs.html"], a[href="/tarifs.html"]');
    if (t) t.parentNode.insertBefore(lien(), t.nextSibling); else z.appendChild(lien());
  }
  poser(document.getElementById('menu'));
  poser(document.querySelector('footer nav.col[aria-label="Produit"]'));
})();

/* =====================================================================
   OFFRE FONDATEURS : nombre de places restantes
   >>> Pour mettre à jour le compteur, change seulement ce chiffre : <<<
   ===================================================================== */
var KODARO_PLACES_RESTANTES = 10;
var KODARO_PLACES_TOTAL = 10;

(function(){
  var left = Math.max(0, Math.min(KODARO_PLACES_TOTAL, KODARO_PLACES_RESTANTES)), total = KODARO_PLACES_TOTAL;
  var zones = Array.prototype.filter.call(document.querySelectorAll('.founders > div:first-child, .promo'), function(z){ return !z.closest('#restaurants'); });
  if (!zones.length) return;
  var css = document.createElement('style');
  css.textContent =
    '.seats{margin-top:14px;display:grid;gap:8px}' +
    '.seats .lbl{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800}' +
    '.seats .lbl i{width:8px;height:8px;border-radius:50%;background:#1fbf7c;animation:pulse 2s infinite}' +
    '.seats .bars{display:grid;grid-template-columns:repeat(' + total + ',1fr);gap:4px;max-width:320px}' +
    '.seats .bars span{height:8px;border-radius:99px;background:var(--lemon);transition:background .3s}' +
    '.seats .bars span.off{background:rgba(255,255,255,.14)}' +
    '.promo .seats .bars span{background:var(--ink)}.promo .seats .bars span.off{background:rgba(16,18,26,.18)}' +
    '.promo .seats .lbl i{background:#17784b}' +
    '.founders .seats .lbl{color:var(--t1)}';
  document.head.appendChild(css);
  var EN = (document.documentElement.lang || '').slice(0,2) === 'en';
  var txt = EN ? (left === 0 ? 'Offer full, thank you to our founders!'
          : left === 1 ? 'Only one spot left'
          : left <= 3 ? 'Only ' + left + ' spots left'
          : left + ' of ' + total + ' spots available')
          : left === 0 ? 'Offre complète, merci à nos fondateurs !'
          : left === 1 ? 'Plus qu’une seule place disponible'
          : left <= 3 ? 'Plus que ' + left + ' places disponibles'
          : left + ' places disponibles sur ' + total;
  var bars = '';
  for (var k = 0; k < total; k++) bars += '<span' + (k < total - left ? ' class="off"' : '') + '></span>';
  zones.forEach(function(z){
    var d = document.createElement('div');
    d.className = 'seats';
    d.innerHTML = '<span class="lbl"><i aria-hidden="true"></i>' + txt + '</span><div class="bars" aria-hidden="true">' + bars + '</div>';
    z.appendChild(d);
  });
})();

/* =====================================================================
   AGENDA DE DÉMO : tous les boutons « Réserver une démo » ouvrent Cal.com
   ===================================================================== */
var KODARO_AGENDA = 'https://cal.com/kodaro/demo';
(function(){
  var EN = (document.documentElement.lang || '').slice(0,2) === 'en';
  document.querySelectorAll('a[href*="sujet=R%C3%A9server+une+d%C3%A9mo"], a[href*="sujet=Book+a+demo"]').forEach(function(a){
    a.href = KODARO_AGENDA; a.target = '_blank'; a.rel = 'noopener';
  });
  var side = document.querySelector('.formpage .side'), next = side && side.querySelector('.next');
  if (next) {
    var d = document.createElement('div');
    d.style.cssText = 'display:grid;gap:8px';
    d.innerHTML = '<a class="btn main" href="' + KODARO_AGENDA + '" target="_blank" rel="noopener">' + (EN ? 'Pick a time now' : 'Choisir mon créneau maintenant') + '<svg class="i" aria-hidden="true"><use href="#arr"/></svg></a><small class="hint">' + (EN ? 'Instant booking in our calendar, or use the form below.' : 'Réservation immédiate dans notre agenda, ou utilisez le formulaire.') + '</small>';
    side.insertBefore(d, next);
  }
})();

/* =====================================================================
   STATISTIQUES DE VISITE (GoatCounter, sans cookies)
   ===================================================================== */
(function(){
  if (location.protocol === 'file:') return;
  var s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://kodaro.goatcounter.com/count');
  document.body.appendChild(s);
})();

/* =====================================================================
   ASSISTANT KODARO (bulle en bas à droite, sur toutes les pages)
   ===================================================================== */
(function(){
  if ((document.documentElement.lang || 'fr').slice(0,2) === 'en') return;
  var AGENDA = (typeof KODARO_AGENDA !== 'undefined') ? KODARO_AGENDA : 'https://cal.com/kodaro/demo';
  var css = document.createElement('style');
  css.textContent =
    '.kb-b{position:fixed;right:18px;bottom:22px;z-index:45;display:flex;align-items:center;gap:10px;height:62px;padding:0 20px 0 10px;border:1.5px solid rgba(243,230,0,.55);border-radius:999px;background:#10121a;color:#fff;font:800 15px/1 var(--font,system-ui);cursor:pointer;box-shadow:0 16px 38px -12px rgba(0,0,0,.75),0 0 0 6px rgba(243,230,0,.08);transition:transform .25s}' +
    '.kb-b:hover{transform:translateY(-3px)}.kb-k{display:block;width:44px;height:44px;flex:none}' +
    '.kb-b i{position:absolute;top:-2px;right:-2px;width:14px;height:14px;border-radius:50%;background:#25d366;border:2px solid #10121a}' +
    '.kb-p{position:fixed;right:18px;bottom:22px;z-index:60;width:390px;height:min(620px,calc(100vh - 44px));display:flex;flex-direction:column;background:#f8f6f0;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(16,18,26,.55);font-family:var(--font,system-ui);color:#10121a;animation:kbIn .3s cubic-bezier(.2,.7,.2,1)}' +
    '.kb-h{display:flex;align-items:center;gap:12px;padding:16px;background:#10121a;color:#fff}' +
    '.kb-h .av{width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.07);color:#f3e600;display:grid;place-items:center;font-weight:800;font-size:18px;flex:none;padding:4px}' +
    '.kb-h b{display:block;font-size:16px}.kb-h small{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#b9bcc8}.kb-h small:before{content:"";width:7px;height:7px;border-radius:50%;background:#25d366}' +
    '.kb-h button{margin-left:auto;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer}' +
    '.kb-f{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}' +
    '.kb-m{max-width:88%;padding:11px 14px;border-radius:18px;font-size:14.5px;line-height:1.5;animation:kbIn .3s ease;white-space:pre-line}' +
    '.kb-m.b{align-self:flex-start;background:#fff;border:1px solid #e5e1d6;border-bottom-left-radius:6px}' +
    '.kb-m.u{align-self:flex-end;background:#10121a;color:#fff;border-bottom-right-radius:6px}' +
    '.kb-m a{color:inherit;font-weight:800}' +
    '.kb-q{display:flex;flex-wrap:wrap;gap:7px}' +
    '.kb-q button,.kb-q a{font:700 13.5px/1.2 var(--font,system-ui);padding:9px 13px;border-radius:999px;border:1.5px solid #10121a;background:#fff;color:#10121a;cursor:pointer;text-decoration:none}' +
    '.kb-q .y{background:#f3e600;border-color:#f3e600}.kb-q .g{background:#25d366;border-color:#25d366;color:#fff}' +
    '.kb-t{display:flex;gap:8px;padding:12px;border-top:1px solid #e5e1d6;background:#fff}' +
    '.kb-t input{flex:1;min-width:0;height:46px;border-radius:999px;border:1.5px solid #e5e1d6;padding:0 16px;font:500 16px var(--font,system-ui);background:#f8f6f0;color:#10121a}' +
    '.kb-t button{width:46px;height:46px;border-radius:50%;border:0;background:#f3e600;color:#10121a;font-size:20px;font-weight:800;cursor:pointer;flex:none}' +
    '.kb-l{display:grid;gap:8px;background:#fff;border:1px solid #e5e1d6;border-radius:18px;padding:12px}' +
    '.kb-l input{height:44px;border-radius:12px;border:1.5px solid #e5e1d6;padding:0 12px;font:500 16px var(--font,system-ui)}' +
    '.kb-l button{height:46px;border-radius:999px;border:0;background:#10121a;color:#fff;font:800 15px var(--font,system-ui);cursor:pointer}' +
    '.kb-d{display:inline-flex;gap:4px}.kb-d span{width:7px;height:7px;border-radius:50%;background:#7a7f8e;animation:kbDot 1s infinite}.kb-d span:nth-child(2){animation-delay:.15s}.kb-d span:nth-child(3){animation-delay:.3s}' +
    '@keyframes kbIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes kbDot{0%,100%{opacity:.3}50%{opacity:1}}' +
    '@media(max-width:700px){.kb-b{bottom:calc(86px + env(safe-area-inset-bottom));right:14px;width:62px;height:62px;padding:0;justify-content:center}.kb-b>span:not(.kb-k){display:none}' +
    '.kb-p{inset:0;width:auto;height:auto;border-radius:0;padding-top:env(safe-area-inset-top)}.kb-t{padding-bottom:calc(12px + env(safe-area-inset-bottom))}}';
  document.head.appendChild(css);

  var R = {
    accueil: ['Bonjour 👋 Moi c’est Kodi, l’assistant Kodaro.\nKodaro gère tout ce qui fait tourner votre hôtel en coulisses : planning, heures, tâches, paie, chiffre d’affaires et prix, avec une IA intégrée.\nQue voulez-vous savoir ?', ['fonctions','tarifs','essai','rapporte','demo','humain']],
    fonctions: ['Kodaro réunit 14 fonctions dans une seule application :\n• L’assistant IA qui répond et remplit l’appli pour vous\n• Planning, absences et pointage\n• Remplacement express, et intérim en formule Complet\n• Tâches, consignes et incidents\n• Documents RH, attestations et bulletins\n• Heures sup et paie, primes, avances et notes de frais\n• RH : arrêts maladie, embauches et DPAE, contrats et fins de contrat\n• Litiges clients\n• Réservations au comptoir et encaissements, arrivée garantie par carte\n• Groupes de touristes et tarifs de groupe\n• Accueil du jour : météo, actualités, mot du jour\n• Comptes rendus en PDF\n• Chiffre d’affaires, marché en direct et prix conseillés par l’IA\n• Une vraie appli sur le téléphone de chacun, avec formation intégrée', ['video','tarifs','demo']],
    tarifs: ['Trois formules, par établissement et par mois, sans engagement :\n• Essentiel : 59 € (assistant, planning et absences, tâches, incidents, infos équipe et attestations, encaissements, accueil du jour, comptes rendus)\n• Pro : 99 € (+ remplacement express, pointage et heures sup, paie, arrêts maladie, embauches, contrats et fins de contrat, litiges, groupes et tarifs de groupe)\n• Complet : 179 € (+ chiffre d’affaires, marché en direct, prix conseillés par l’IA, intérim, alertes RH, événements de la région)\n• Entreprise : sur mesure, dès 3 établissements\nTVA non applicable.', ['essai','entreprise','rapporte','demo']],
    entreprise: ['Vous gérez plusieurs hôtels ? Dès 3 établissements, l’offre Entreprise est sur mesure :\n• Toutes les fonctions de Complet\n• Des accès séparés pour chaque hôtel\n• Une mise en place hôtel par hôtel, à votre rythme\n• Un seul interlocuteur : Arthur, le fondateur\nLe tarif dépend de votre nombre d’hôtels, avec 14 jours d’essai gratuit.', ['devis','demo','lead']],
    essai: ['Vous pouvez essayer Kodaro gratuitement pendant 14 jours, sur toutes les formules. Votre carte est demandée à l’inscription, mais rien n’est prélevé avant la fin de l’essai, et vous pouvez arrêter avant sans rien payer.\n⭐ Offre fondateurs : les 10 premiers hôtels ont 1 mois offert au lieu de 14 jours et gardent leur prix à vie tant qu’ils restent abonnés, en échange d’un avis sincère.', ['demo','lead','humain']],
    rapporte: ['D’après notre calculateur, un hôtel de 30 chambres avec 12 employés récupère environ 24 heures par mois : plannings, remplacements, paie, rapports.\nÀ 28 € de l’heure, c’est environ 670 € de valeur par mois, près de 7 fois le prix de la formule Pro. Faites votre propre calcul en un instant :', ['calcul','demo','tarifs']],
    demo: ['Une démo de 30 minutes suffit pour voir Kodaro avec votre équipe, vos postes et vos règles. Choisissez votre créneau, c’est immédiat :', ['agenda','lead']],
    securite: ['Chaque hôtel a ses données séparées et protégées. Chaque personne se connecte avec son propre compte, et voit seulement ce que son rôle permet : le directeur tout l’hôtel, l’employé ses propres données. Détails dans notre politique de confidentialité.', ['demo','humain']],
    installation: ['Rien à installer : Kodaro s’ouvre dans le navigateur et s’ajoute à l’écran d’accueil du téléphone comme une vraie application, sur iPhone et Android. Votre équipe est formée directement dans l’application, avec un parcours guidé.', ['demo','essai']],
    pms: ['Kodaro fonctionne seul, sans rien changer à vos outils actuels. Pour un lien avec votre logiciel de réservation (PMS), le mieux est d’en parler pendant la démo : on regarde votre cas précis.', ['agenda','humain']],
    ia: ['Dans l’application, l’assistant Kodaro (la bulle en bas à droite) fait deux choses :\n• Il répond à vos questions avec les vraies données de l’hôtel, et à toute autre demande (conseils, traduction, e-mails).\n• Il agit à votre place : « Mets Léa au bar samedi soir », « La clim de la 112 est en panne », « 4 200 hier dont 900 resto ». Il crée créneaux, tâches, incidents, absences, demandes de paie, saisies de CA… Il montre un récapitulatif, vous confirmez d’un toucher, et vous pouvez annuler.\nIl est inclus dans les 3 formules et respecte le rôle de chacun.', ['video','demo']],
    groupes: ['Avec la formule Pro ou Complet, Kodaro gère vos groupes de touristes : vous créez votre grille de tarifs par saison et par agence, et le devis se calcule tout seul (gratuités, repas, taxe de séjour, acompte). Votre prix plancher est toujours respecté, et des alertes vous préviennent avant chaque arrivée.', ['video','tarifs','demo']],
    rh: ['Kodaro s’occupe aussi des RH de l’hôtel, pour le directeur et les managers :\n• Dès Pro : arrêts maladie enregistrés et planning libéré en un toucher, dossiers d’embauche avec la checklist DPAE, mutuelle et visite médicale, contrats de travail en PDF (CDI, CDD, extra, saisonnier) et fins de contrat avec certificat de travail\n• Complet : alertes RH en plus (fins de CDD, périodes d’essai, formalités en retard)\nLes déclarations officielles (DPAE, DSN) restent faites par vous ou votre comptable.', ['tarifs','demo']],
    caisse: ['Dès la formule Essentiel, Kodaro suit les paiements de vos clients : réservation au comptoir en quelques secondes, arrivée garantie par carte bancaire (seuls les 4 derniers chiffres sont gardés), impayés et retards visibles d’un coup d’œil, relance par e-mail ou SMS déjà rédigée.', ['tarifs','demo']],
    humain: ['Arthur, le fondateur, vous répond sous 24 h. Écrivez-lui depuis la page Démo et contact, ou laissez vos coordonnées ici et il vous rappelle.', ['contact','lead']],
    merci: ['Avec plaisir ! Autre chose ?', ['fonctions','tarifs','demo']],
    inconnu: ['Bonne question ! Je préfère qu’Arthur vous réponde précisément. Écrivez-lui depuis la page Démo et contact, ou laissez vos coordonnées :', ['contact','lead','fonctions']]
  };
  var Q = {
    fonctions: 'Que fait Kodaro ?', tarifs: 'Les tarifs', essai: 'Essai gratuit et offre fondateurs', rapporte: 'Combien ça rapporte ?',
    demo: 'Réserver ma démo', humain: 'Parler à un humain', video: '▶ Voir la présentation', calcul: 'Faire mon calcul',
    agenda: '📅 Choisir mon créneau', lead: 'Être rappelé', contact: 'Écrire à Arthur',
    entreprise: 'J’ai plusieurs hôtels', devis: 'Demander mon tarif'
  };
  var MOTS = [
    ['entreprise', /(offre entreprise|formule entreprise|^entreprise|groupe h[ôo]tel|cha[iî]ne|(plusieurs|deux|trois|quatre|cinq|\d+) (h[ôo]tels|[ée]tablissements)|multi.?([ée]tab|h[ôo]tel|site)|sur mesure)/],
    ['tarifs', /(prix|tarif|co[uû]t|combien co|abonnement|formule|essentiel|complet|€|euro)/],
    ['essai', /(essai|gratuit|tester|fondateur|offert|engagement|r[ée]sili)/],
    ['rapporte', /(rapporte|rentab|gagn|roi|[ée]conomi|temps)/],
    ['demo', /(d[ée]mo|rendez|rdv|appel|pr[ée]sentation en direct|cr[ée]neau)/],
    ['securite', /(s[ée]curit|donn[ée]es|rgpd|confidential|h[ée]berg)/],
    ['installation', /(install|t[ée]l[ée]phone|iphone|android|mobile|appli|application|formation|former)/],
    ['rh', /(\brh\b|ressources humaines|arr[êe]t|maladie|embauch|dpae|contrat|cdd|cdi|d[ée]mission|licenci|rupture|certificat de travail|pr[ée]avis)/],
    ['groupes', /(groupe|tour.?op|autocar|\bcar\b|rooming|agence de voyage)/],
    ['caisse', /(encaiss|impay|paiement client|caisse|empreinte|carte bancaire|relance)/],
    ['pms', /(pms|mews|booking|r[ée]servation|channel|logiciel actuel|int[ée]gr|connect)/],
    ['ia', /(\bia\b|intelligence|assistant|chat|bot)/],
    ['humain', /(humain|arthur|contact|parler|whats|t[ée]l[ée]phon|appeler)/],
    ['fonctions', /(fonction|planning|paie|heure|t[âa]che|incident|litige|pointage|march[ée]|concurren|faire|quoi)/],
    ['merci', /(merci|super|top|parfait|ok\b|d.accord)/]
  ];

  var bulle = document.createElement('button');
  bulle.type = 'button'; bulle.className = 'kb-b'; bulle.setAttribute('aria-label', 'Discuter avec Kodi, l’assistant Kodaro');
  bulle.innerHTML = '<span class="kb-k" aria-hidden="true"></span><span>Une question ?</span><i></i>';
  document.body.appendChild(bulle);

  var panneau = null, fil = null, debut = false;
  function el(t, c, h){ var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function bas(){ fil.scrollTop = fil.scrollHeight; }
  function boutons(cles){
    var z = el('div', 'kb-q');
    cles.forEach(function(k){
      var b;
      if (k === 'agenda') { b = el('a', 'y', Q[k]); b.href = AGENDA; b.target = '_blank'; b.rel = 'noopener'; }
      else if (k === 'contact') { b = el('a', 'g', Q[k]); b.href = 'contact.html'; }
      else if (k === 'devis') { b = el('a', 'y', Q[k]); b.href = '/contact.html?sujet=Tarif+multi-%C3%A9tablissements'; }
      else if (k === 'video') { b = el('a', '', Q[k]); b.href = 'index.html#video'; }
      else if (k === 'calcul') { b = el('a', '', Q[k]); b.href = 'index.html#calcul'; }
      else { b = el('button', k === 'demo' ? 'y' : '', Q[k]); b.type = 'button'; b.addEventListener('click', function(){ dire(Q[k]); repondre(k); }); }
      z.appendChild(b);
    });
    fil.appendChild(z); bas();
  }
  function dire(t){ var m = el('div', 'kb-m u'); m.textContent = t; fil.appendChild(m); bas(); }
  function repondre(cle){
    if (cle === 'lead') return formulaire();
    var r = R[cle] || R.inconnu;
    var att = el('div', 'kb-m b', '<span class="kb-d"><span></span><span></span><span></span></span>');
    fil.appendChild(att); bas();
    setTimeout(function(){ att.remove(); var m = el('div', 'kb-m b'); m.textContent = r[0]; fil.appendChild(m); boutons(r[1]); }, 650);
  }
  function formulaire(){
    var m = el('div', 'kb-m b'); m.textContent = 'Parfait ! Laissez vos coordonnées, Arthur vous recontacte dans la journée.'; fil.appendChild(m);
    var f = el('form', 'kb-l', '<input name="nom" placeholder="Votre nom" required autocomplete="name"><input name="hotel" placeholder="Votre établissement" required><input name="contact" placeholder="E-mail ou téléphone" required autocomplete="email"><button type="submit">Être rappelé</button>');
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var d = new FormData(f), btn = f.querySelector('button');
      btn.disabled = true; btn.textContent = 'Envoi…';
      fetch('https://formsubmit.co/ajax/contact.kodaro@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ _subject: 'Nouveau contact via l’assistant du site', Nom: d.get('nom'), Etablissement: d.get('hotel'), Contact: d.get('contact'), Page: location.pathname, _template: 'table' })
      }).then(function(r){ if (!r.ok) throw 0;
        f.remove(); var ok = el('div', 'kb-m b'); ok.textContent = 'Merci ' + d.get('nom') + ' ! C’est envoyé. Arthur vous recontacte très vite. Vous pouvez aussi réserver votre démo tout de suite :'; fil.appendChild(ok); boutons(['agenda']);
      }).catch(function(){ btn.disabled = false; btn.textContent = 'Réessayer'; var er = el('div', 'kb-m b'); er.textContent = 'L’envoi n’a pas marché. Écrivez-nous plutôt depuis la page Démo et contact :'; fil.appendChild(er); boutons(['contact']); });
    });
    fil.appendChild(f); bas(); f.querySelector('input').focus();
  }
  function comprendre(t){
    var s = t.toLowerCase();
    for (var i = 0; i < MOTS.length; i++) if (MOTS[i][1].test(s)) return MOTS[i][0];
    return 'inconnu';
  }
  function ouvrir(){
    if (!panneau) {
      panneau = el('div', 'kb-p'); panneau.setAttribute('role', 'dialog'); panneau.setAttribute('aria-label', 'Kodi, l’assistant Kodaro');
      panneau.innerHTML = '<div class="kb-h"><div class="av" aria-hidden="true">' + (window.KODI_SVG || 'K') + '</div><div><b>Kodi · Assistant Kodaro</b><small>En ligne · répond tout de suite</small></div><button type="button" aria-label="Fermer">×</button></div><div class="kb-f" aria-live="polite"></div><form class="kb-t"><input placeholder="Posez votre question…" aria-label="Votre question" autocomplete="off"><button type="submit" aria-label="Envoyer">↑</button></form>';
      document.body.appendChild(panneau);
      fil = panneau.querySelector('.kb-f');
      panneau.querySelector('.kb-h button').addEventListener('click', fermer);
      panneau.querySelector('.kb-t').addEventListener('submit', function(e){
        e.preventDefault(); var i = this.querySelector('input'), t = i.value.trim(); if (!t) return;
        i.value = ''; dire(t); repondre(comprendre(t));
      });
    }
    panneau.style.display = ''; bulle.style.display = 'none';
    if (!debut) { debut = true; repondre('accueil'); }
  }
  function fermer(){
    panneau.style.display = 'none'; bulle.style.display = '';
  }
  bulle.addEventListener('click', ouvrir);
  Array.prototype.forEach.call(document.querySelectorAll('[data-assistant]'), function(el){ el.addEventListener('click', function(e){ e.preventDefault(); ouvrir(); }); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && panneau && panneau.style.display !== 'none') fermer(); });})();

/* =====================================================================
   ABONNEMENTS STRIPE : les boutons des formules ouvrent le paiement
   ===================================================================== */
var KODARO_STRIPE = {
  Essentiel: 'https://buy.stripe.com/eVqcN69TLapNbtY4OG9k400',
  Pro: 'https://buy.stripe.com/14AeVed5X0Pd8hM6WO9k401',
  Complet: 'https://buy.stripe.com/8x2eVe3vnfK7fKebd49k402'
};
(function(){
  document.querySelectorAll('a[href*="formule="]').forEach(function(a){
    var m = a.getAttribute('href').match(/formule=(Essentiel|Pro|Complet)/);
    if (!m) return;
    a.href = KODARO_STRIPE[m[1]];
    a.textContent = 'S’abonner à ' + m[1] + ' – 1 mois offert';
  });
})();

/* =====================================================================
   COUCHE PREMIUM v4 : halo des cartes, boutons magnétiques, maquette
   du hero en 3D, parallaxe douce et curseur (ordinateur uniquement)
   ===================================================================== */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var SEL = '.fl-i,.plan,.minip a,.ba li,.trust3 li,.space,.cd,.acc,.calc-in,.gain,.aud li';

  /* Halo qui suit la souris ou le doigt sur les cartes */
  var raf = 0, last = null;
  function glow(e){
    var c = e.target.closest && e.target.closest(SEL);
    if (!c) return;
    last = [c, e.clientX, e.clientY];
    if (raf) return;
    raf = requestAnimationFrame(function(){
      raf = 0; var r = last[0].getBoundingClientRect();
      last[0].style.setProperty('--mx', (last[1] - r.left) + 'px');
      last[0].style.setProperty('--my', (last[2] - r.top) + 'px');
    });
  }
  document.addEventListener('pointermove', glow, {passive:true});
  document.addEventListener('pointerdown', glow, {passive:true});

  if (reduce || !fine) return;

  /* Boutons magnétiques */
  Array.prototype.forEach.call(document.querySelectorAll('.btn.main,.btn.ghost,.btn.dark'), function(b){
    b.addEventListener('pointermove', function(e){
      var r = b.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.transform = 'translate(' + (x * 10).toFixed(1) + 'px,' + (y * 8 - 2).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', function(){ b.style.transform = ''; });
  });

  /* Maquette du hero : inclinaison qui suit la souris */
  var hero = document.querySelector('.hero'), con = hero && hero.querySelector('.console');
  if (con && window.innerWidth > 900) {
    hero.addEventListener('pointermove', function(e){
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      con.style.setProperty('--ry', (-9 + x * 10).toFixed(2) + 'deg');
      con.style.setProperty('--rx', (5 - y * 8).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', function(){ con.style.removeProperty('--ry'); con.style.removeProperty('--rx'); });
  }

  /* Parallaxe douce de la photo du hero */
  var img = document.querySelector('.hero-bg img'), aur = document.querySelector('.aurora'), ticking = false;
  if (img) window.addEventListener('scroll', function(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){
      ticking = false; var y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        img.style.translate = '0 ' + (y * .22).toFixed(1) + 'px';
        if (aur) aur.style.translate = '0 ' + (y * .12).toFixed(1) + 'px';
      }
    });
  }, {passive:true});

  /* Curseur : un anneau citron qui grossit sur les éléments cliquables */
  var cur = document.createElement('div'); cur.className = 'k-cur hid'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<i></i>';
  document.body.appendChild(cur);
  var tx = 0, ty = 0, cx = 0, cy = 0, moving = false;
  function loop(){
    cx += (tx - cx) * .2; cy += (ty - cy) * .2;
    cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    if (Math.abs(tx - cx) > .1 || Math.abs(ty - cy) > .1) requestAnimationFrame(loop); else moving = false;
  }
  document.addEventListener('pointermove', function(e){
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX; ty = e.clientY; cur.classList.remove('hid');
    cur.classList.toggle('on', !!(e.target.closest && e.target.closest('a,button,summary,label,input,select,textarea,[role=tab]')));
    if (!moving) { moving = true; requestAnimationFrame(loop); }
  }, {passive:true});
  document.documentElement.addEventListener('mouseleave', function(){ cur.classList.add('hid'); });
})();

/* =====================================================================
   PERSONNALITÉ KODARO : le logo se construit à l'ouverture,
   et Kodi, la mascotte (les deux carrés du logo), anime la bulle
   ===================================================================== */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '.logo .lt-w{display:inline-flex;overflow:hidden}.logo .lt-w span{display:inline-block}' +
    '.logo.k-build .mark::before{animation:kmA .8s cubic-bezier(.16,1,.3,1) both}' +
    '.logo.k-build .mark::after{animation:kmB .8s cubic-bezier(.16,1,.3,1) .12s both}' +
    '.logo.k-build .lt-w span{animation:klt .7s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(.35s + var(--i) * 45ms)}' +
    '@keyframes kmA{from{transform:translate(-16px,-16px) rotate(-90deg);opacity:0}}' +
    '@keyframes kmB{from{transform:translate(16px,16px) rotate(90deg);opacity:0}}' +
    '@keyframes klt{from{transform:translateY(110%);opacity:0}}' +
    '.kodi{width:100%;height:100%;overflow:visible}' +
    '.kodi .ey{transition:transform .25s ease-out}' +
    '.kodi .bl{transform-origin:15px 13px;animation:kBlink 4.5s infinite}' +
    '@keyframes kBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}' +
    '.kodi .bd{transform-origin:20px 30px;transition:transform .3s}' +
    '.hop .kodi .bd{animation:kHop .6s cubic-bezier(.3,1.6,.5,1)}' +
    '@keyframes kHop{30%{transform:translateY(-5px) scale(1.05,.95)}60%{transform:translateY(0) scale(.96,1.04)}}' +
    '.kb-tip{position:fixed;right:18px;bottom:88px;z-index:46;max-width:230px;padding:12px 14px;border-radius:18px 18px 6px 18px;background:#fff;color:#10121a;font:700 14px/1.4 var(--font,system-ui);box-shadow:0 20px 50px -16px rgba(0,0,0,.6);cursor:pointer;animation:kTip .5s cubic-bezier(.16,1,.3,1) both}' +
    '.kb-tip b{display:block;font-size:15px}' +
    '@keyframes kTip{from{opacity:0;transform:translateY(10px) scale(.9)}}' +
    '@media(max-width:700px){.kb-tip{right:14px;bottom:calc(150px + env(safe-area-inset-bottom))}}' +
    '@media(prefers-reduced-motion:reduce){.kodi .bl,.hop .kodi .bd{animation:none}}';
  document.head.appendChild(css);

  /* 1. Le logo se construit à la première page vue de la visite */
  var lg = document.querySelector('.top .logo');
  if (lg) {
    var tn = null;
    for (var n = lg.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.textContent.trim()) tn = n;
    if (tn) {
      var w = document.createElement('span'); w.className = 'lt-w'; w.setAttribute('aria-hidden', 'true');
      tn.textContent.trim().split('').forEach(function(c, i){ var s = document.createElement('span'); s.textContent = c; s.style.setProperty('--i', i); w.appendChild(s); });
      var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = tn.textContent.trim();
      lg.replaceChild(w, tn); lg.appendChild(sr);
      var first = true;
      try { first = !sessionStorage.getItem('kIntro'); sessionStorage.setItem('kIntro', '1'); } catch (e) {}
      if (first && !reduce) lg.classList.add('k-build');
    }
  }

  /* 2. Kodi, la mascotte */
  var KODI = '<svg class="kodi" viewBox="0 0 40 40" aria-hidden="true"><g class="bd">' +
    '<rect x="14" y="14" width="22" height="22" rx="5" fill="#f3e600"/>' +
    '<rect x="4" y="4" width="22" height="22" rx="5" fill="#f3ebd3"/>' +
    '<g class="ey"><g class="bl"><ellipse cx="11" cy="13" rx="2.1" ry="2.8" fill="#10121a"/><ellipse cx="19" cy="13" rx="2.1" ry="2.8" fill="#10121a"/></g></g>' +
    '<path d="M11 19.5q4 3.2 8 0" stroke="#10121a" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="8" cy="18" rx="1.8" ry="1.1" fill="#ff9f7c" opacity=".7"/><ellipse cx="22" cy="18" rx="1.8" ry="1.1" fill="#ff9f7c" opacity=".7"/>' +
    '</g></svg>';
  window.KODI_SVG = KODI;

  function setup(){
    var b = document.querySelector('.kb-b');
    if (!b) return false;
    var holder = b.querySelector('.kb-k');
    if (!holder) { holder = document.createElement('span'); holder.className = 'kb-k'; var ico = b.querySelector('svg'); if (ico) b.replaceChild(holder, ico); else b.insertBefore(holder, b.firstChild); }
    holder.innerHTML = KODI;
    var eyes = b.querySelector('.ey');

    /* Les yeux suivent la souris ou le doigt */
    var raf = 0;
    document.addEventListener('pointermove', function(e){
      if (raf || !eyes) return;
      raf = requestAnimationFrame(function(){
        raf = 0; var r = b.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.max(1, Math.hypot(dx, dy));
        eyes.style.transform = 'translate(' + (dx / d * 1.6).toFixed(2) + 'px,' + (dy / d * 1.4).toFixed(2) + 'px)';
      });
    }, {passive:true});

    /* Petit saut quand on fait défiler la page */
    if (!reduce) {
      var last = 0, t = null;
      window.addEventListener('scroll', function(){
        clearTimeout(t);
        t = setTimeout(function(){
          var y = window.scrollY;
          if (Math.abs(y - last) > 500) { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); last = y; }
        }, 160);
      }, {passive:true});
    }

    /* Kodi dit bonjour une fois par visite */
    var seen = false;
    try { seen = !!sessionStorage.getItem('kHello'); } catch (e) {}
    if (!seen && (document.documentElement.lang || 'fr').slice(0,2) !== 'en') setTimeout(function(){
      if (b.style.display === 'none') return;
      try { sessionStorage.setItem('kHello', '1'); } catch (e) {}
      var tip = document.createElement('div'); tip.className = 'kb-tip'; tip.setAttribute('role', 'status');
      tip.innerHTML = '<b>Salut, moi c’est Kodi 👋</b>Une question sur Kodaro ? Je vous réponds tout de suite.';
      tip.addEventListener('click', function(){ tip.remove(); b.click(); });
      document.body.appendChild(tip);
      b.classList.add('hop');
      setTimeout(function(){ if (tip.parentNode) tip.remove(); }, 7000);
      b.addEventListener('click', function(){ if (tip.parentNode) tip.remove(); });
    }, 6000);
    return true;
  }
  if (!setup()) document.addEventListener('DOMContentLoaded', setup);
})();
