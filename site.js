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
