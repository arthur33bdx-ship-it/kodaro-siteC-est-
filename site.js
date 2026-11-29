/* Kodaro — scripts communs à toutes les pages */
(function(){
document.body.classList.remove('no-js');
var $ = function(s,c){return (c||document).querySelector(s)};
var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* en-tête */
var top = $('#top');
if (top) { var onS = function(){ top.classList.toggle('scrolled', window.scrollY > 8); }; onS(); window.addEventListener('scroll', onS, {passive:true}); }

/* menu mobile */
var burger = $('#burger'), menu = $('#menu');
if (burger && menu) {
  var setMenu = function(o){ menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); };
  burger.addEventListener('click', function(){ setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function(e){ if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  document.addEventListener('click', function(e){ if (menu.classList.contains('open') && !e.target.closest('#menu,#burger')) setMenu(false); });
}

/* année */
$$('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });


/* format téléphone : versions verticales des vidéos sur petit écran */
var isPhone = window.matchMedia('(max-width: 700px)').matches;
if (isPhone) $$('video[data-vsrc]').forEach(function(v){
  var so = v.querySelector('source'); if (so) so.src = v.getAttribute('data-vsrc'); else v.src = v.getAttribute('data-vsrc');
  v.poster = v.getAttribute('data-vposter'); v.load();
  var f = v.closest('.frame'); if (f) f.classList.add('v916');
});

/* vidéos avec bouton de lecture : l'aperçu reste visible tant qu'on n'a pas lancé la vidéo */
$$('[data-player]').forEach(function(box){
  var v = $('video', box), b = $('.play', box);
  if (!v || !b) return;
  b.addEventListener('click', function(){
    v.muted = false; v.controls = true;
    var p = v.play(); if (p && p.catch) p.catch(function(){});
    b.classList.add('hide');
  });
  v.addEventListener('play', function(){ b.classList.add('hide'); });
});

/* extraits en boucle : se lancent seuls quand ils sont visibles, sans le son */
var loops = $$('video[data-loop]');
if (loops.length) {
  loops.forEach(function(v){ v.muted = true; v.setAttribute('muted',''); v.playsInline = true; });
  if ('IntersectionObserver' in window && !reduce) {
    var vio = new IntersectionObserver(function(es){ es.forEach(function(e){
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function(){}); } else v.pause();
    }); }, {threshold:.35});
    loops.forEach(function(v){ vio.observe(v); });
  }
}


/* lecteur vidéo plein écran : tout élément avec data-video ouvre la vidéo en grand */
var lb = null, lbv = null, lbt = null, lastFocus = null;
function buildLb(){
  lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Vidéo Kodaro');
  lb.innerHTML = '<div class="lb-box"><div class="lb-head"><b id="lb-t">Kodaro en vidéo</b><button class="lb-x" type="button" aria-label="Fermer la vidéo">×</button></div><video controls playsinline preload="auto"></video><div class="lb-foot"><span>Données de démonstration</span><a class="btn main" href="demo.html">Réserver ma démo gratuite</a></div></div>';
  document.body.appendChild(lb);
  lbv = $('video', lb); lbt = $('#lb-t', lb);
  $('.lb-x', lb).addEventListener('click', closeLb);
  lb.addEventListener('click', function(e){ if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
}
function openLb(src, poster, title){
  if (!lb) buildLb();
  lastFocus = document.activeElement;
  lbt.textContent = title || 'Kodaro en vidéo';
  if (poster) lbv.setAttribute('poster', poster); else lbv.removeAttribute('poster');
  lbv.src = src; lbv.muted = false; lbv.currentTime = 0;
  lb.classList.add('open'); document.body.classList.add('lb-on');
  var p = lbv.play(); if (p && p.catch) p.catch(function(){});
  $('.lb-x', lb).focus();
}
function closeLb(){
  lb.classList.remove('open'); document.body.classList.remove('lb-on');
  lbv.pause();
  setTimeout(function(){ if (!lb.classList.contains('open')) { lbv.removeAttribute('src'); lbv.load(); } }, 350);
  if (lastFocus) lastFocus.focus();
}
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-video]');
  if (!t) return;
  e.preventDefault();
  var vert = window.matchMedia('(max-width: 700px)').matches && t.getAttribute('data-vvideo');
  if (!lb) buildLb();
  lb.classList.toggle('vert', !!vert);
  openLb(vert ? t.getAttribute('data-vvideo') : t.getAttribute('data-video'), vert ? t.getAttribute('data-vposter') : t.getAttribute('data-poster'), t.getAttribute('data-title'));
});

/* notifications animées */
$$('[data-toasts]').forEach(function(zone){
  var items = $$('.toast', zone), k = 0;
  if (!items.length) return;
  if (reduce) { items[0].classList.add('on'); return; }
  function next(){
    var cur = items[k % items.length], prev = items[(k - 1 + items.length) % items.length];
    if (k > 0) { prev.classList.remove('on'); prev.classList.add('off'); setTimeout(function(){ prev.classList.remove('off'); }, 500); }
    cur.classList.add('on'); k++;
  }
  setTimeout(next, 900); setInterval(next, 3200);
});

/* chiffres qui défilent */
var fmt = function(n, dec){ return n.toLocaleString('fr-FR', {minimumFractionDigits:dec, maximumFractionDigits:dec}); };
function countUp(el){
  var to = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-dec') || '0', 10);
  var dur = 1400, t0 = null;
  if (reduce) { el.textContent = fmt(to, dec); return; }
  function step(ts){ if (!t0) t0 = ts; var p = Math.min((ts - t0) / dur, 1); var e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, dec); if (p < 1) requestAnimationFrame(step); }
  requestAnimationFrame(step);
}
window.KCount = countUp;
var counts = $$('[data-count]').filter(function(el){ return !el.closest('.xp-panel'); });
if (counts.length) {
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } }); }, {threshold:.6});
    counts.forEach(function(el){ cio.observe(el); });
  } else counts.forEach(countUp);
}

/* FAQ : une seule question ouverte à la fois, ouverture douce */
$$('.faq details').forEach(function(d){
  var sum = $('summary', d), ans = $('.ans', d);
  if (!sum || !ans) return;
  sum.addEventListener('click', function(e){
    if (reduce || !ans.animate) return;
    e.preventDefault();
    if (d.open) {
      var a = ans.animate([{height: ans.offsetHeight + 'px', opacity:1},{height:'0px', opacity:0}], {duration:300, easing:'cubic-bezier(.2,.7,.2,1)'});
      a.onfinish = function(){ d.open = false; };
    } else {
      $$('.faq details[open]').forEach(function(o){ if (o !== d) o.open = false; });
      d.open = true;
      ans.animate([{height:'0px', opacity:0},{height: ans.offsetHeight + 'px', opacity:1}], {duration:350, easing:'cubic-bezier(.2,.7,.2,1)'});
    }
  });
});

/* bouton flottant mobile : caché quand un formulaire ou l'appel final est à l'écran */
var mcta = $('#mcta');
if (mcta && 'IntersectionObserver' in window) {
  var hideOn = $$('form, .cta, footer'), seen = new Set();
  var mio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); mcta.classList.toggle('hide', seen.size > 0 || window.scrollY < 300); }, {threshold:.05});
  hideOn.forEach(function(el){ mio.observe(el); });
  window.addEventListener('scroll', function(){ mcta.classList.toggle('hide', seen.size > 0 || window.scrollY < 300); }, {passive:true});
  mcta.classList.add('hide');
}

/* formulaires : bouton « Envoi en cours… » et formule choisie depuis l'adresse */
$$('form[data-send]').forEach(function(form){
  var btn = $('button[type=submit]', form), txt = btn ? btn.innerHTML : '';
  form.addEventListener('submit', function(){ if (form.checkValidity() && btn) { btn.disabled = true; btn.textContent = 'Envoi en cours…'; } });
  window.addEventListener('pageshow', function(){ if (btn) { btn.disabled = false; btn.innerHTML = txt; } });
});
var plan = new URLSearchParams(location.search).get('formule');
var sel = $('#f-plan');
if (plan && sel) { $$('option', sel).forEach(function(o){ if (o.value === plan) sel.value = plan; }); }

/* apparitions au défilement */
if ('IntersectionObserver' in window && !reduce) {
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }); }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  $$('.rv').forEach(function(el){
    var sib = Array.prototype.filter.call(el.parentElement.children, function(c){ return c.classList.contains('rv'); });
    var idx = sib.indexOf(el);
    if (sib.length > 1 && idx > 0) el.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
    io.observe(el);
  });
} else $$('.rv').forEach(function(el){ el.classList.add('in'); });
})();

/* ===== Avant / Après ===== */
(function(){
  var w = document.querySelector('.ba-w'); if (!w) return;
  var sw = w.querySelector('.sw'), bs = sw.querySelectorAll('button'), sc = w.querySelector('[data-score]');
  function set(s){ w.dataset.s = s; sw.dataset.s = s; bs.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.s === s); }); if (sc) sc.innerHTML = s === 'avec' ? sc.dataset.avec : sc.dataset.sans; }
  bs.forEach(function(b){ b.addEventListener('click', function(){ auto = false; set(b.dataset.s); }); });
  var auto = true;
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting && auto) { setTimeout(function(){ if (auto) set('avec'); }, 2200); o.disconnect(); } }); }, {threshold:.4});
    o.observe(w);
  }
  set('sans');
})();

/* ===== Explorateur de fonctions ===== */
(function(){
  var list = document.querySelector('.xp-list'); if (!list) return;
  var tabs = list.querySelectorAll('[role=tab]');
  function show(id, focus){
    tabs.forEach(function(t){ var on = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.scrollIntoView({block:'nearest', inline:'center', behavior:'smooth'}); });
    document.querySelectorAll('.xp-panel').forEach(function(p){ var on = p.id === id; p.classList.toggle('on', on); p.hidden = !on;
      if (on) { var a = p.querySelector('.anim'); if (a) { a.classList.remove('in'); void a.offsetWidth; a.classList.add('in'); }
        p.querySelectorAll('[data-count]').forEach(function(el){ if (window.KCount) window.KCount(el); }); } });
  }
  tabs.forEach(function(t, i){
    t.addEventListener('click', function(){ show(t.getAttribute('aria-controls'), true); });
    t.addEventListener('keydown', function(e){
      var k = e.key, n = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); n.focus(); show(n.getAttribute('aria-controls'), true); }
    });
  });
  show(tabs[0].getAttribute('aria-controls'));
})();

/* ===== Une journée avec Kodaro ===== */
(function(){
  var jr = document.querySelector('.jr'); if (!jr) return;
  var bs = jr.querySelectorAll('.jr-times button'), ss = jr.querySelectorAll('.jr-s'), cur = 0, auto = true, timer = null, DUR = 6000;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(i, user){
    cur = i;
    bs.forEach(function(b, k){ b.setAttribute('aria-selected', k === i); var bar = b.querySelector('i'); bar.style.transition = 'none'; bar.style.width = '0';
      if (k === i && auto && !reduce) { void bar.offsetWidth; bar.style.transition = 'width ' + DUR + 'ms linear'; bar.style.width = '100%'; } });
    ss.forEach(function(s, k){ s.classList.toggle('on', k === i); });
    if (user) bs[i].scrollIntoView({block:'nearest', inline:'center', behavior:'smooth'});
  }
  function loop(){ clearTimeout(timer); if (!auto || reduce) return; timer = setTimeout(function(){ show((cur + 1) % bs.length); loop(); }, DUR); }
  bs.forEach(function(b, i){ b.addEventListener('click', function(){ auto = false; clearTimeout(timer); show(i, true); }); });
  var started = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting && !started) { started = true; show(0); loop(); } }); }, {threshold:.3}).observe(jr);
  } else show(0);
  show(0);
})();
