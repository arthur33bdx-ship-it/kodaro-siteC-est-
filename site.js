/* Kodaro — scripts communs (v3) */
(function(){
'use strict';
document.body.classList.remove('no-js');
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
  var setMenu = function(o){ menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); };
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
    if (btn) { btn.disabled = true; btn.textContent = 'Envoi en cours…'; }
  });
  window.addEventListener('pageshow', function(){ if (btn) { btn.disabled = false; btn.innerHTML = html; } });
});
var sujet = $('select[name=sujet]'), dateBox = $('#demo-fields');
if (sujet && dateBox) {
  var sync = function(){ var on = sujet.value === 'Réserver une démo'; dateBox.hidden = !on; $$('input,select', dateBox).forEach(function(i){ if (i.dataset.req) i.required = on; }); };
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
   OFFRE FONDATEURS : nombre de places restantes
   >>> Pour mettre à jour le compteur, change seulement ce chiffre : <<<
   ===================================================================== */
var KODARO_PLACES_RESTANTES = 10;
var KODARO_PLACES_TOTAL = 10;

(function(){
  var left = Math.max(0, Math.min(KODARO_PLACES_TOTAL, KODARO_PLACES_RESTANTES)), total = KODARO_PLACES_TOTAL;
  var zones = document.querySelectorAll('.founders > div:first-child, .promo');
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
  var txt = left === 0 ? 'Offre complète, merci à nos fondateurs !'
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
