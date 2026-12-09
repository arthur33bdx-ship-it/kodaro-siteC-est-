/* Kodaro · démos interactives et vidéos de l'espace 05 (page Fonctionnalités) */
(function(){
'use strict';
var css = '' +
'.kd .pv-box{display:grid;gap:12px}' +
'.kd-h{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3)}' +
'.kd-h i{font-style:normal;background:var(--lemon);color:var(--ink);padding:4px 9px;border-radius:var(--pill);letter-spacing:.04em}' +
'.kd-chips{display:flex;flex-wrap:wrap;gap:8px}' +
'.kd-chip{font:inherit;font-size:13.5px;font-weight:700;padding:9px 14px;border-radius:var(--pill);border:1.5px solid var(--ll);background:var(--white);color:var(--ink);cursor:pointer;transition:all .2s var(--ease);text-align:left}' +
'.kd-chip:hover{border-color:var(--ink)}.kd-chip[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}' +
'.kd-big{display:block;font-size:clamp(30px,4vw,40px);font-weight:800;letter-spacing:-.03em;line-height:1.05;font-variant-numeric:tabular-nums}' +
'.kd-box{border-radius:var(--r3);background:var(--white);border:1px solid var(--ll);padding:14px;display:grid;gap:10px}' +
'.kd-box.y{background:var(--lemon);border-color:var(--lemon)}.kd-box.dk{background:var(--ink);color:#fff;border-color:var(--ink)}' +
'.kd-box small{font-size:13px;opacity:.75}' +
'.kd-r{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:14px}.kd-r b{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}' +
'.kd-r+.kd-r{border-top:1px solid var(--ll);padding-top:9px}.kd-box.dk .kd-r+.kd-r{border-color:rgba(255,255,255,.12)}' +
'.kd-range{display:grid;gap:6px;font-size:14px}.kd-range span{display:flex;justify-content:space-between}.kd-range b{font-variant-numeric:tabular-nums}' +
'.kd .kd-range{color:var(--ink)!important;font-weight:600;text-transform:none;letter-spacing:0}.kd .kd-range span{color:var(--ink)!important}' +
'.kd .kd-range input{-webkit-appearance:auto;appearance:auto;width:100%;accent-color:#10121a;height:28px!important;min-height:0!important;padding:0!important;margin:0;border:0!important;background:none!important;box-shadow:none!important;border-radius:0}' +
'.kd-btn{font:inherit;font-weight:800;font-size:14.5px;padding:12px 16px;border-radius:var(--pill);border:0;background:var(--lemon);color:var(--ink);cursor:pointer;transition:transform .2s var(--ease)}.kd-btn:hover{transform:translateY(-2px)}.kd-btn[disabled]{opacity:.5;cursor:default;transform:none}' +
'.kd-btn.dk{background:var(--ink);color:#fff}' +
'.kd-row3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
'.kd-bar{height:10px;border-radius:6px;background:var(--sand);overflow:hidden}.kd-bar i{display:block;height:100%;border-radius:6px;background:var(--ink);transition:width .6s var(--ease)}' +
'.kd-mk{position:relative;height:46px;border-radius:12px;background:linear-gradient(90deg,#e3ebff,#f1eee5 50%,#fce4de)}' +
'.kd-mk em{position:absolute;top:6px;bottom:6px;width:3px;border-radius:2px;background:var(--ink3);transform:translateX(-50%)}' +
'.kd-mk em.me{width:14px;border-radius:7px;background:var(--lemon);box-shadow:0 0 0 2px var(--ink);transition:left .3s var(--ease)}' +
'.kd-say{display:grid;gap:8px;font-size:14px;min-height:120px;align-content:end}' +
'.kd-say .m{white-space:pre-line;padding:10px 14px;border-radius:16px;max-width:90%;line-height:1.45;animation:kdIn .4s var(--ease)}' +
'.kd-say .u{justify-self:end;background:var(--ink);color:#fff;border-bottom-right-radius:5px}' +
'.kd-say .b{background:var(--white);border:1px solid var(--ll);border-bottom-left-radius:5px}' +
'.kd-step{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink3);transition:color .3s}.kd-step i{width:22px;height:22px;border-radius:50%;border:2px solid var(--ll);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800;flex:none;transition:all .3s}' +
'.kd-step.on{color:var(--ink)}.kd-step.on i{background:var(--ink);border-color:var(--ink);color:var(--lemon)}' +
'.kd-pdf{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:var(--ivory);border:1px dashed var(--ink3);font-weight:700;font-size:14px;animation:kdIn .4s var(--ease)}.kd-pdf s{text-decoration:none;font-size:11px;font-weight:800;background:#a6371f;color:#fff;padding:5px 7px;border-radius:6px}' +
'.kd-note{font-size:12px;color:var(--ink3)}' +
'.kd-days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.kd-days button{font:inherit;font-size:12px;font-weight:800;padding:10px 0;border-radius:12px;border:1.5px solid var(--ll);background:var(--white);cursor:pointer;color:var(--ink)}.kd-days button.hot{border-color:var(--lemon);background:#fdf9c4}.kd-days button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}' +
'.kvid{display:inline-flex;align-items:center;gap:10px;justify-self:start;font:inherit;font-weight:800;font-size:15px;padding:10px 18px 10px 10px;border-radius:var(--pill);border:0;background:var(--ink);color:#fff;cursor:pointer;transition:transform .2s var(--ease)}.kvid:hover{transform:translateY(-2px)}' +
'.kvid b{width:30px;height:30px;border-radius:50%;background:var(--lemon);color:var(--ink);display:grid;place-items:center;font-size:12px}' +
'.kd-lb{position:fixed;inset:0;z-index:999;background:rgba(10,12,20,.86);display:grid;place-items:center;padding:16px;animation:kdIn .25s ease}' +
'.kd-lb video{max-width:min(1100px,100%);max-height:86vh;border-radius:18px;background:#000;box-shadow:0 40px 100px -20px rgba(0,0,0,.8)}' +
'.kd-lb button{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;color:var(--ink);font-size:22px;font-weight:800;cursor:pointer}' +
'@keyframes kdIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function h(html){ var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
function nb(n, d){ return Number(n).toLocaleString('fr-FR', {minimumFractionDigits: d || 0, maximumFractionDigits: d || 0}); }
var phone = window.matchMedia('(max-width: 760px)').matches;
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ecrire(el, texte, fin){
  if (reduce) { el.textContent = texte; if (fin) fin(); return; }
  var i = 0; el.textContent = '';
  (function pas(){ i += 2; el.textContent = texte.slice(0, i); if (i < texte.length) setTimeout(pas, 16); else if (fin) fin(); })();
}
function chips(items, sel){
  return '<div class="kd-chips" role="group">' + items.map(function(t, i){ return '<button type="button" class="kd-chip" aria-pressed="' + (i === sel) + '" data-i="' + i + '">' + t + '</button>'; }).join('') + '</div>';
}
function surChip(box, fn){
  $$('.kd-chip', box).forEach(function(b){
    b.addEventListener('click', function(){
      $$('.kd-chip', b.parentNode).forEach(function(o){ o.setAttribute('aria-pressed', o === b); });
      fn(+b.dataset.i, b);
    });
  });
}

var D = {};

/* 1 · Assistant */
D.assistant = function(box){
  var Q = [
    ['Mets Léa au bar samedi soir', 'Voici ce que je vais enregistrer :\n• Créneau : Léa · bar · samedi 18 h – 23 h\nDans l’app, vous touchez « Confirmer » et c’est enregistré. Vous pouvez annuler à tout moment.'],
    ['La clim de la 112 est en panne', 'Je prépare 2 actions :\n• Incident : clim en panne · chambre 112\n• Tâche urgente pour la maintenance : réparer la clim\nUn toucher sur « Confirmer » et l’équipe est prévenue.'],
    ['Fais-moi le briefing du matin', 'Bonjour ! Aujourd’hui : 4 personnes au planning, 1 tâche urgente (ch. 204), 1 incident ouvert (ch. 220, eau chaude). Hier : 4 520 € de CA. Priorité : faire réparer la 220 avant 14 h.'],
    ['Qui dépasse 35 h cette semaine ?', 'Paul est à 38 h prévues (3 h sup à +10 % en convention HCR). Léa est pile à 35 h. Je vous conseille de raccourcir le créneau de Paul samedi.'],
    ['Quel prix pour ce week-end ?', 'Samedi 116 € (+5 %, week-end), dimanche 105 € (jour creux). Le salon du 10 au 12 décembre justifie 132 €.'],
    ['Rédige une consigne pour le ménage', 'Voici, prête à copier : « À partir de lundi, les chambres en départ passent en priorité avant 11 h. Merci de cocher chaque chambre faite dans Kodaro. »']
  ];
  box.innerHTML = '<div class="kd-h">Essayez l’assistant <i>Démo</i></div>' + chips(Q.map(function(q){ return q[0]; }), -1) + '<div class="kd-say" aria-live="polite"><div class="m b">Touchez une demande : je réponds, ou je remplis l’application pour vous.</div></div><p class="kd-note">Réponses de démonstration. Dans l’app, l’assistant lit vos vraies données.</p>';
  var say = $('.kd-say', box), occ = false;
  surChip(box, function(i){
    if (occ) return; occ = true;
    say.innerHTML = '';
    say.appendChild(h('<div class="m u"></div>')).textContent = Q[i][0];
    var b = say.appendChild(h('<div class="m b">…</div>'));
    setTimeout(function(){ ecrire(b, Q[i][1], function(){ occ = false; }); }, 450);
  });
};

/* 2 · Pointage et heures sup */
D.pointage = function(box){
  box.innerHTML = '<div class="kd-h">Calculez vos heures sup <i>Démo</i></div>' +
    chips(['Convention HCR', 'Code du travail'], 0) +
    '<label class="kd-range"><span>Heures dans la semaine <b data-o="h">39 h</b></span><input type="range" min="30" max="48" value="39" data-in="h"></label>' +
    '<label class="kd-range"><span>Taux horaire brut <b data-o="t">13,00 €</b></span><input type="range" min="11.88" max="20" step="0.25" value="13" data-in="t"></label>' +
    '<div class="kd-box dk"><div class="kd-r"><span>Heures sup</span><b data-o="sup">4 h</b></div><div class="kd-r"><span>Majorations</span><b data-o="maj">+10 %</b></div><div class="kd-r"><span>À payer en plus</span><b data-o="eur" style="color:var(--lemon);font-size:20px">58,50 €</b></div></div>' +
    '<p class="kd-note">Kodaro fait ce calcul pour chaque employé, chaque semaine, à partir du pointage.</p>';
  var regle = 0;
  var P = [[[36,39,10],[40,43,20],[44,99,50]], [[36,43,25],[44,99,50]]];
  function calc(){
    var H = +$('[data-in=h]', box).value, T = +$('[data-in=t]', box).value, sup = Math.max(0, H - 35), eur = 0, taux = [];
    P[regle].forEach(function(p){ var n = Math.max(0, Math.min(H, p[1]) - p[0] + 1); if (n > 0) { eur += n * T * (1 + p[2] / 100); taux.push('+' + p[2] + ' %'); } });
    $('[data-o=h]', box).textContent = H + ' h';
    $('[data-o=t]', box).textContent = nb(T, 2) + ' €';
    $('[data-o=sup]', box).textContent = sup + ' h';
    $('[data-o=maj]', box).textContent = taux.length ? taux.join(' · ') : 'aucune';
    $('[data-o=eur]', box).textContent = nb(eur, 2) + ' €';
  }
  $$('input', box).forEach(function(i){ i.addEventListener('input', calc); });
  surChip(box, function(i){ regle = i; calc(); }); calc();
};

/* 3 · Documents RH */
D.documents = function(box){
  box.innerHTML = '<div class="kd-h">Demandez une attestation <i>Démo</i></div>' + chips(['Attestation d’emploi', 'Attestation de salaire', 'Attestation de travail'], 1) +
    '<div class="kd-box"><div class="kd-step on"><i>1</i>Demande envoyée par l’employé</div><div class="kd-step"><i>2</i>Préparée automatiquement par Kodaro</div><div class="kd-step"><i>3</i>Validée par la direction</div></div>' +
    '<button type="button" class="kd-btn">Lancer la demande</button><div data-o="pdf"></div>';
  var type = 'Attestation de salaire', btn = $('.kd-btn', box), steps = $$('.kd-step', box);
  surChip(box, function(i, b){ type = b.textContent; reset(); });
  function reset(){ steps.forEach(function(s, i){ s.classList.toggle('on', i === 0); }); $('[data-o=pdf]', box).innerHTML = ''; btn.disabled = false; }
  btn.addEventListener('click', function(){
    btn.disabled = true;
    setTimeout(function(){ steps[1].classList.add('on'); }, 500);
    setTimeout(function(){ steps[2].classList.add('on'); }, 1100);
    setTimeout(function(){ $('[data-o=pdf]', box).innerHTML = '<div class="kd-pdf"><s>PDF</s>' + type + ' · Marie Dupont · prête</div>'; btn.disabled = false; btn.textContent = 'Recommencer'; }, 1600);
  });
};

/* 4 · Infos équipe */
D.infos = function(box){
  var I = {
    'Consignes': [['Chambres en départ', 'Prioritaires avant 11 h', 1], ['Piscine', 'Fermée jusqu’au 15 mars', 0]],
    'Procédures': [['Arrivée tardive', '1. Vérifier la réservation · 2. Remettre la clé du coffre · 3. Noter l’heure', 1], ['Départ tardif', 'Jusqu’à 14 h, 20 €, à valider à la réception', 0]],
    'Contacts': [['Astreinte', '06 12 34 56 78', 1], ['Dépanneur', '24 h/24 · 05 56 00 00 00', 0]],
    'Sécurité': [['Alarme incendie', 'Point de rassemblement : parking côté jardin', 1]]
  };
  var K = Object.keys(I);
  box.innerHTML = '<div class="kd-h">Infos de l’équipe <i>Démo</i></div>' + chips(K, 0) + '<div data-o="l" style="display:grid;gap:8px"></div><p class="kd-note">Les infos épinglées en jaune restent en haut, pour toute l’équipe.</p>';
  function voir(k){ $('[data-o=l]', box).innerHTML = I[k].map(function(x){ return '<div class="kd-box' + (x[2] ? ' y' : '') + '" style="animation:kdIn .35s var(--ease)"><b>' + (x[2] ? '📌 ' : '') + x[0] + '</b><small>' + x[1] + '</small></div>'; }).join(''); }
  surChip(box, function(i){ voir(K[i]); }); voir(K[0]);
};

/* 5 · Marché en direct */
D.marche = function(box){
  var C = [99, 104, 108, 112, 115, 119, 124, 128], med = 112;
  box.innerHTML = '<div class="kd-h">Placez votre prix face au marché <i>Démo</i></div>' +
    '<label class="kd-range"><span>Votre prix ce samedi <b data-o="p">104 €</b></span><input type="range" min="85" max="140" value="104" data-in="p"></label>' +
    '<div class="kd-mk">' + C.map(function(c){ return '<em style="left:' + ((c - 85) / 55 * 100) + '%"></em>'; }).join('') + '<em class="me" data-o="me"></em></div>' +
    '<div class="kd-r" style="font-size:12px;color:var(--ink3)"><span>85 €</span><span>Prix médian : 112 €</span><span>140 €</span></div>' +
    '<div class="kd-box dk"><div class="kd-r"><span>Position</span><b data-o="pos"></b></div><div class="kd-r"><span>Concurrents plus chers</span><b data-o="cher"></b></div><div class="kd-r"><span>Manque à gagner / mois*</span><b data-o="mq" style="color:var(--lemon);font-size:20px"></b></div></div>' +
    '<p class="kd-note">* Pour 30 chambres occupées à 75 %, si vous vous aligniez sur le prix médian. Kodaro relève les prix réels de vos concurrents.</p>';
  function calc(){
    var p = +$('[data-in=p]', box).value, e = med - p;
    $('[data-o=p]', box).textContent = p + ' €';
    $('[data-o=me]', box).style.left = ((p - 85) / 55 * 100) + '%';
    $('[data-o=pos]', box).textContent = e > 0 ? e + ' € sous le marché' : e < 0 ? (-e) + ' € au-dessus' : 'Pile au prix médian';
    $('[data-o=cher]', box).textContent = C.filter(function(c){ return c > p; }).length + ' sur 8';
    $('[data-o=mq]', box).textContent = e > 0 ? nb(e * 30 * 30 * 0.75) + ' €' : '0 €';
  }
  $('input', box).addEventListener('input', calc); calc();
};

/* 6 · Kodaro IA : prix conseillés */
D.prixia = function(box){
  var J = [['Lun', 99, -10, 'Jour creux : attirez les réservations de dernière minute'], ['Mar', 110, 0, 'Demande habituelle'], ['Mer', 110, 0, 'Demande habituelle'], ['Jeu', 132, 20, 'Salon professionnel en ville : impact fort'], ['Ven', 138, 25, 'Salon + week-end'], ['Sam', 121, 10, 'Week-end + concert'], ['Dim', 105, -5, 'Jour creux']];
  box.innerHTML = '<div class="kd-h">Le prix conseillé, jour par jour <i>Démo</i></div><div class="kd-days">' + J.map(function(j, i){ return '<button type="button" aria-pressed="' + (i === 3) + '" class="' + (j[2] >= 10 ? 'hot' : '') + '" data-i="' + i + '">' + j[0] + '</button>'; }).join('') + '</div>' +
    '<div class="kd-box y"><small data-o="j"></small><span class="kd-big" data-o="p"></span><b data-o="v"></b><small data-o="r"></small></div>' +
    '<div class="kd-box"><div class="kd-r"><span>Sur la semaine, en suivant Kodaro</span><b>+ ' + nb(J.reduce(function(t, j){ return t + (j[1] - 110) * 30 * 0.75; }, 0)) + ' €*</b></div></div><p class="kd-note">* Exemple pour 30 chambres à 75 % d’occupation, base 110 €.</p>';
  function voir(i){
    var j = J[i];
    $('[data-o=j]', box).textContent = 'Prix conseillé · ' + j[0];
    $('[data-o=p]', box).textContent = j[1] + ' €';
    $('[data-o=v]', box).textContent = (j[2] > 0 ? '+' : '') + j[2] + ' % sur votre prix moyen';
    $('[data-o=r]', box).textContent = j[3];
    $$('.kd-days button', box).forEach(function(b){ b.setAttribute('aria-pressed', +b.dataset.i === i); });
  }
  $$('.kd-days button', box).forEach(function(b){ b.addEventListener('click', function(){ voir(+b.dataset.i); }); }); voir(3);
};

/* 7 · Comptes rendus */
D.comptes = function(box){
  var R = {
    'Mois': [['Chiffre d’affaires', '128 400 €'], ['Occupation', '81 %'], ['RevPAR', '92 €'], ['Tâches faites', '214'], ['Heures sup', '24 h']],
    'Semaine': [['Chiffre d’affaires', '31 200 €'], ['Occupation', '78 %'], ['RevPAR', '88 €'], ['Tâches faites', '52'], ['Heures sup', '6 h']],
    'Équipe': [['Heures travaillées', '1 612 h'], ['Absences', '4 jours'], ['Remplacements', '3'], ['Incidents résolus', '18 / 19'], ['Formation', '92 %']]
  };
  var K = Object.keys(R);
  box.innerHTML = '<div class="kd-h">Votre compte rendu <i>Démo</i></div>' + chips(K, 0) + '<div class="kd-box" data-o="l"></div><button type="button" class="kd-btn dk">Exporter en PDF</button><div data-o="pdf"></div>';
  function voir(k){ $('[data-o=l]', box).innerHTML = R[k].map(function(r){ return '<div class="kd-r"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join(''); $('[data-o=pdf]', box).innerHTML = ''; }
  surChip(box, function(i){ voir(K[i]); }); voir(K[0]);
  $('.kd-btn', box).addEventListener('click', function(){ $('[data-o=pdf]', box).innerHTML = '<div class="kd-pdf"><s>PDF</s>Compte rendu prêt à envoyer à vos associés</div>'; });
};

/* 8 · Ce que Kodaro vous rapporte (calculateur) */
D.gains = function(box){
  var PRIX = {Essentiel: 59, Pro: 99, Complet: 179};
  box.innerHTML = '<div class="kd-h">Combien Kodaro vous rapporte ? <i>Calculateur</i></div>' +
    '<label class="kd-range"><span>Employés <b data-o="e">12</b></span><input type="range" min="2" max="60" value="12" data-in="e"></label>' +
    '<label class="kd-range"><span>Chambres <b data-o="c">30</b></span><input type="range" min="5" max="150" value="30" data-in="c"></label>' +
    chips(['Essentiel', 'Pro', 'Complet'], 1) +
    '<div class="kd-box y"><small>Temps rendu à votre équipe chaque mois</small><span class="kd-big" data-o="h"></span><b data-o="v"></b></div>' +
    '<div class="kd-box dk"><div class="kd-r"><span>Abonnement</span><b data-o="a"></b></div><div class="kd-r"><span>Gain net par mois</span><b data-o="n" style="color:var(--lemon)"></b></div><div class="kd-r"><span>Gain net sur un an</span><b data-o="an" style="color:var(--lemon);font-size:22px"></b></div><div class="kd-r"><span>Rentabilité</span><b data-o="x"></b></div></div>' +
    '<p class="kd-note">Estimation indicative : plannings, remplacements, paie, rapports et litiges, valorisés à 28 € de l’heure. Dans l’app, le calcul se fait en direct avec vos vraies données.</p>';
  var f = 'Pro';
  function calc(){
    var e = +$('[data-in=e]', box).value, c = +$('[data-in=c]', box).value;
    var hrs = 4 + e * 1.4 + c * 0.12;
    if (f === 'Essentiel') hrs *= 0.62; if (f === 'Complet') hrs = hrs * 1.18 + c * 0.25;
    hrs = Math.round(hrs);
    var val = hrs * 28, prix = PRIX[f], net = val - prix;
    $('[data-o=e]', box).textContent = e; $('[data-o=c]', box).textContent = c;
    $('[data-o=h]', box).textContent = hrs + ' h';
    $('[data-o=v]', box).textContent = 'soit ' + nb(val) + ' € de valeur';
    $('[data-o=a]', box).textContent = prix + ' € / mois';
    $('[data-o=n]', box).textContent = '+ ' + nb(net) + ' €';
    $('[data-o=an]', box).textContent = '+ ' + nb(net * 12) + ' €';
    $('[data-o=x]', box).textContent = '× ' + nb(val / prix, 1);
  }
  $$('input', box).forEach(function(i){ i.addEventListener('input', calc); });
  surChip(box, function(i, b){ f = b.textContent; calc(); }); calc();
};

/* 9 · L'application */
D.appli = function(box){
  var V = {
    'Directeur': ['Tableau de bord', 'Planning & équipe', 'Horaires & heures sup', 'Tâches', 'Incidents & litiges', 'Paie & RH', 'Chiffre d’affaires', 'Marché en direct', 'Kodaro IA', 'Formation'],
    'Employé': ['Mon planning', 'Mes horaires', 'Mes tâches', 'Signalements', 'Mes documents', 'Infos équipe', 'Formation']
  };
  box.innerHTML = '<div class="kd-h">Chacun son espace <i>Démo</i></div>' + chips(['Directeur', 'Employé'], 0) + '<div class="kd-box" data-o="l"></div>' +
    '<div class="kd-box"><b>Installer Kodaro</b><div class="kd-step on"><i>1</i>iPhone : Partager, puis « Sur l’écran d’accueil »</div><div class="kd-step on"><i>2</i>Android : menu ⋮, puis « Installer l’application »</div></div>';
  function voir(k){ $('[data-o=l]', box).innerHTML = V[k].map(function(x, i){ return '<div class="kd-r" style="animation:kdIn .3s var(--ease) ' + (i * 0.03) + 's both"><span>' + x + '</span><b>›</b></div>'; }).join(''); }
  surChip(box, function(i, b){ voir(b.textContent); }); voir('Directeur');
};

/* 9-11 · Nouvelles fonctions : démo façon assistant */
function demoChat(box, titre, Q){
  box.innerHTML = '<div class="kd-h">' + titre + ' <i>Démo</i></div>' + chips(Q.map(function(q){ return q[0]; }), -1) + '<div class="kd-say" aria-live="polite"><div class="m b">Touchez une demande pour voir ce que fait Kodaro.</div></div><p class="kd-note">Démonstration. Dans l’app, Kodaro lit vos vraies données.</p>';
  var say = $('.kd-say', box), occ = false;
  surChip(box, function(i){
    if (occ) return; occ = true;
    say.innerHTML = '';
    say.appendChild(h('<div class="m u"></div>')).textContent = Q[i][0];
    var b = say.appendChild(h('<div class="m b">…</div>'));
    setTimeout(function(){ ecrire(b, Q[i][1], function(){ occ = false; }); }, 450);
  });
}
D.remplacement = function(box){
  demoChat(box, 'Trouvez un remplaçant', [
    ['Léa est malade aujourd’hui, trouve-lui un remplaçant', 'Je prépare 2 actions :\n• Absence de Léa · aujourd’hui 9 h – 17 h · malade\n• Remplaçante : Marie (même poste, 0 h cette semaine)\nAutres possibilités : Paul ou Arthur. Un toucher sur « Confirmer » et le planning est à jour.'],
    ['Paul ne vient pas ce soir au bar', 'Paul est prévu au bar de 18 h à 23 h. Personne n’est libre sur ce créneau : je prépare une demande d’intérimaire chez votre agence favorite.\n[Appeler]  [Envoyer l’e-mail]  [SMS]'],
    ['Trouve-moi un extra pour la réception demain 8 h – 16 h', 'Demande prête pour Brigad · réception · demain 8 h – 16 h. Le message est déjà rédigé, il ne reste qu’à l’envoyer.']
  ]);
};
D.encaissements = function(box){
  demoChat(box, 'Suivez les paiements', [
    ['Qui n’a pas encore payé ?', '4 clients · 1 925 € à encaisser.\n• Société Aquitaine Conseil · 960 € · en retard de 8 jours\n• Julien Martin · 390 € (acompte versé)\n• Thomas Petit · 315 €\n• Claire Dupont · 260 €'],
    ['Arrivée de Claire Dupont, chambre 207', 'Arrivée enregistrée et garantie : Visa •••• 4242, empreinte prise sur le terminal. Sans garantie, l’arrivée est refusée.'],
    ['Relance la société Aquitaine Conseil', 'E-mail prêt : « Sauf erreur de notre part, il reste 960,00 € à régler pour votre séjour du 17 au 20 novembre… » Relance notée (2e relance).']
  ]);
};
D.groupes = function(box){
  demoChat(box, 'Faites un devis de groupe', [
    ['Devis pour l’Amicale des Cheminots : 36 personnes du 18 au 20 décembre, 17 doubles et 2 singles, petit-déjeuner', 'Tarif « Groupes fêtes de fin d’année » :\n• Hébergement : 3 187,80 € (double 85,50 €, remise 10 %)\n• 1 gratuité pour 34 payants : −85,50 €\n• Petit-déjeuner : 612,00 €\nTotal TTC : 3 879,90 € · acompte de 30 % : 1 163,97 €. Je l’enregistre en option ?'],
    ['Ils veulent 15 % de remise', 'Impossible : la chambre double passerait à 80,75 €, sous votre prix plancher de 82,00 €. Je peux aller jusqu’à 13 % au maximum.'],
    ['Quels groupes arrivent cette semaine ?', 'Chorale des Pays de Loire · demain vers 17 h 30 · 30 personnes · demi-pension.\n⚠️ 2 végétariens, place pour le car. Rooming list reçue, reste 3 325,70 € à encaisser.']
  ]);
};
D.accueil = function(box){
  demoChat(box, 'Commencez la journée', [
    ['Bonjour !', 'Bonjour Marie ☀️ À Bordeaux : 9°, éclaircies, 20 % de pluie.\nÀ la une : vacances de Noël, les réservations de dernière minute en hausse.\nLe mot du jour : chaque sourire à l’accueil donne le ton du séjour, c’est vous qui ouvrez le bal !'],
    ['Quoi de prévu pour moi aujourd’hui ?', 'Réception de 7 h à 15 h, et 2 tâches dues aujourd’hui. Bonne journée !'],
    ['Et pour Paul ?', 'Paul a son propre accueil : bar de 17 h à minuit, avec un mot du jour écrit pour lui. Chacun reçoit un message différent.']
  ]);
};
D.rh = function(box){
  demoChat(box, 'Gérez les RH', [
    ['Je suis malade jusqu’à vendredi', 'Arrêt déclaré : Léa · maladie · du lundi au vendredi.\nVotre direction est prévenue. Pensez à envoyer le volet employeur de votre avis d’arrêt (jamais le volet avec le motif médical).'],
    ['J’embauche Hugo en CDD au bar à partir du 15', 'Dossier d’embauche créé pour Hugo · bar · CDD.\nÀ faire : DPAE avant sa prise de poste (je vous ouvre le site de l’URSSAF), mutuelle, visite médicale, registre du personnel.\nFormule Pro : son contrat CDD est prêt en PDF, avec le motif à choisir.'],
    ['Marie démissionne, préavis de 15 jours', 'Fin de contrat préparée : dernier jour dans 15 jours.\nÀ remettre : certificat de travail (prêt en PDF), solde de tout compte, attestation France Travail.\nSon accès Kodaro sera fermé après son départ.'],
    ['Quelles alertes RH cette semaine ?', 'Formule Complet :\n• Le CDD de Paul se termine dans 9 jours\n• La période d’essai de Hugo finit dans 5 jours\n• 1 arrêt pas encore transmis au comptable']
  ]);
};
D.paierh = function(box){
  demoChat(box, 'Préparez la paie', [
    ['Combien d’heures sup ce mois-ci ?', '55,5 h sup en décembre : Marie 27 h, Arthur 25 h, Paul 3,5 h. Calcul selon la convention HCR (+10 %, +20 %, +50 %).'],
    ['Valide l’avance de 150 € de Marie', 'Avance de 150 € validée pour Marie. Elle apparaît dans le récap de paie du mois.'],
    ['Envoie le récap au comptable', 'Récap de paie de décembre prêt en PDF : heures, heures sup, absences, primes, avances et pourboires. Il ne reste qu’à l’envoyer.']
  ]);
};

$$('[data-demo]').forEach(function(el){
  var f = D[el.dataset.demo]; if (!f) return;
  var box = el.querySelector('.pv-box') || el;
  try { f(box); } catch (e) { /* le contenu statique reste affiché */ }
});

/* Vidéos en plein écran (verticale sur téléphone) */
$$('[data-vid]').forEach(function(b){
  b.addEventListener('click', function(){
    var src = b.dataset.vid + (phone ? '-v' : '') + '.mp4';
    var lb = h('<div class="kd-lb" role="dialog" aria-label="Vidéo"><video controls playsinline autoplay src="' + src + '"></video><button type="button" aria-label="Fermer">×</button></div>');
    function fermer(){ lb.remove(); document.removeEventListener('keydown', esc); }
    function esc(e){ if (e.key === 'Escape') fermer(); }
    lb.addEventListener('click', function(e){ if (e.target === lb) fermer(); });
    $('button', lb).addEventListener('click', fermer);
    document.addEventListener('keydown', esc);
    document.body.appendChild(lb);
    $$('video').forEach(function(o){ if (o !== $('video', lb) && !o.paused) o.pause(); });
  });
});
})();
