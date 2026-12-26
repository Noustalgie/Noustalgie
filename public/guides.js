/* Pages guides : « Et vous deux, en couverture ? » (les prénoms et la photo du visiteur sur la couverture du magazine,
   puis la création avec les prénoms déjà remplis) et bouton « Copier » sur les messages, poèmes et textes.
   Chargé par toutes les pages guides (?v= à changer partout quand ce fichier change). Rien n'est envoyé : la photo reste sur l'appareil. */
(function () {
  var d = document, page = location.pathname.replace(/\/+$/, ''), art = d.querySelector('.g-body'), PH = 'Léa & Hugo';
  // Pages où l'on offre l'album à un autre couple : « leurs prénoms »
  var eux = /^\/(cadeau-couple-amis|cadeau-mariage-personnalise|cadeau-noel-parents|cadeau-fiancailles|noces-d-argent|noces-de-perle|noces-de-rubis|noces-d-emeraude|noces-d-or|noces-de-diamant)$/.test(page);
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var vu = {};
  // entonnoir (comme index.html) : une page vue virtuelle par étape et par visite, aucune donnée personnelle
  function etape(n) { if (vu[n]) return; vu[n] = 1; try { window.va('pageview', { route: '/_etape/' + n, path: '/_etape/' + n }); } catch (e) {} }
  // Repris par le questionnaire de l'accueil : brouillon de 7 jours (saveDraft et restoreDraft de index.html)
  function brouillon(x) {
    try {
      var c = 'noustalgie_draft', o = JSON.parse(localStorage.getItem(c) || 'null');
      if (!o || !o.savedAt || Date.now() - o.savedAt > 6048e5) o = {};
      for (var k in x) if (x[k]) o[k] = x[k];
      o.savedAt = Date.now(); localStorage.setItem(c, JSON.stringify(o));
    } catch (e) {}
  }
  // « Léa & Hugo », « Léa et Hugo », « Léa, Hugo » ou « Léa Hugo » → ['Léa', 'Hugo']
  function parts(s) {
    var p = s.split(/\s*(?:&|\+|,|\/|\s(?:et|and)\s)\s*/i).map(function (x) { return x.trim(); }).filter(Boolean);
    if (p.length === 1 && /^\S+\s+\S+$/.test(p[0])) p = p[0].split(/\s+/);
    return p.slice(0, 2).map(function (x) { return x.charAt(0).toLocaleUpperCase() + x.slice(1); });
  }
  var champ, prenoms = function () { var p = champ ? parts(champ.value) : []; return { name1: p[0], name2: p[1] }; };

  /* ── La couverture : mêmes dimensions que la mise en page « mcover » de l'album (794 × 794, réduite) ── */
  function couverture() {
    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], n = new Date();
    var col = function (i, t, s) { return '<div class="c" style="left:' + (64 + i * 230) + 'px"><i>0' + (i + 1) + '<u></u></i><b>' + t + '</b><em>' + s + '</em></div>'; };
    return '<div class="g-cv-p"><img src="/img/exemple/couverture-640.webp" alt="" width="794" height="794"><span class="v"></span><span class="k"></span>'
      + '<div class="m">Nous</div><span class="r"></span><div class="n">N°01 · Édition spéciale · ' + MOIS[n.getMonth()] + ' ' + n.getFullYear() + '</div>'
      + '<div class="t">Toutes nos premières fois</div><div class="p"></div>'
      + col(0, 'Interview exclusive', 'Les coulisses de leur rencontre') + col(1, '5 raisons de s’aimer', 'et bien plus encore') + col(2, 'Leurs adresses, leur playlist et leurs voyages', 'ils vous disent tout') + '</div>';
  }
  function bloc() {
    // après la première partie ; sur une page de textes, après la première partie qui en contient
    var h2 = [].slice.call(art.querySelectorAll('h2')), un = d.querySelector('.g-hero-t') && art.querySelector('.g-msg,.g-txt');
    var ici = art.querySelector('[data-nous]') || (un && h2.filter(function (x) { return un.compareDocumentPosition(x) & 4; })[0]) || h2[1] || h2[0];
    if (!ici || d.querySelector('.g-cover-tool')) return;
    var v = eux ? 'leurs' : 'vos', m = new Date(), sv = m > new Date(2026, 11, 25, 23, 59, 59) && m <= new Date(2027, 0, 31, 23, 59, 59);
    var s = d.createElement('section'); s.className = 'g-nous'; s.setAttribute('aria-label', 'Aperçu de la couverture');
    s.innerHTML = '<div class="g-nous-t"><p class="h">Et ' + (eux ? 'eux' : 'vous') + ' deux, en couverture&nbsp;?</p><p>Tapez ' + v + ' prénoms&nbsp;: ' + (eux ? 'leur' : 'votre') + ' magazine prend forme.</p>'
      + '<input type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="' + (eux ? 'Leurs' : 'Vos') + ' deux prénoms" aria-label="' + (eux ? 'Leurs' : 'Vos') + ' deux prénoms"></div>'
      + '<div class="g-cv" role="img" aria-label="Couverture du magazine avec ' + v + ' prénoms">' + couverture() + '</div>'
      + '<div class="g-nous-b"><label class="g-ph"><input type="file" accept="image/*">Mettre ' + (eux ? 'leur' : 'votre') + ' photo</label><small class="g-ph-m">Elle reste sur votre appareil.</small>'
      + '<a class="g-btn" href="/#app">Composer ' + (eux ? 'leur' : 'notre') + ' magazine <span aria-hidden="true">→</span></a>'
      + '<p class="g-note">Aperçu gratuit avant paiement. Livre imprimé dès 39,99&nbsp;€, livraison offerte.' + (sv ? ' Pour la Saint-Valentin, commandez avant fin janvier.' : '') + '</p></div>';
    ici.parentNode.insertBefore(s, ici);
    var cv = s.querySelector('.g-cv'), p = s.querySelector('.g-cv-p'), nom = s.querySelector('.p'), img = s.querySelector('img'), f = s.querySelector('input[type=file]'), msg = s.querySelector('.g-ph-m');
    champ = s.querySelector('input[type=text]');
    var echelle = function () { p.style.transform = 'scale(' + cv.clientWidth / 794 + ')'; };
    var dessine = function () {
      var t = parts(champ.value).join(' & ') || PH, l = t.length, px = l <= 10 ? 100 : l >= 34 ? 50 : Math.round(100 - 50 * (l - 10) / 24);
      nom.textContent = t; nom.style.fontSize = px + 'px'; nom.style.top = Math.round(626 - px * 1.08) + 'px';
    };
    try { var o = JSON.parse(localStorage.getItem('noustalgie_draft') || '{}'); if (!eux && o.savedAt && Date.now() - o.savedAt < 6048e5) champ.value = [o.name1, o.name2].filter(Boolean).join(' & '); } catch (e) {}
    echelle(); dessine(); window.addEventListener('resize', echelle);
    champ.addEventListener('input', function () { dessine(); etape('0g-prenoms-guide'); });
    champ.addEventListener('keydown', function (e) { if (e.key === 'Enter') champ.blur(); });
    f.addEventListener('change', function () {
      var x = f.files && f.files[0]; if (!x) return;
      var u = URL.createObjectURL(x), i = new Image();
      i.onload = function () { img.src = u; msg.textContent = 'Elle reste sur votre appareil.'; etape('0g-photo-guide'); };
      i.onerror = function () { URL.revokeObjectURL(u); msg.textContent = 'Cette photo ne s’ouvre pas ici. Essayez avec une photo au format JPEG.'; };
      i.src = u;
    });
    s.querySelector('.g-btn').addEventListener('click', function () { etape('0g-bloc-vers-creation'); });
    // polices de la couverture : seulement quand elle approche de l'écran
    var polices = function () {
      ['Pinyon+Script', 'Bodoni+Moda:ital,opsz@1,96&family=Instrument+Serif:ital@1'].forEach(function (x) {
        var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + x + '&display=swap'; d.head.appendChild(l);
      });
    };
    if (!window.IntersectionObserver) return polices();
    var io = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); polices(); } }, { rootMargin: '900px' });
    io.observe(cv);
  }

  /* ── « Copier » : messages en liste (.g-msg) et textes ou poèmes (.g-txt) ── */
  var toast, tt, carte = function () { return window.Atelier && window.Atelier.texte; };
  function dit(texte) {
    if (!toast) {
      toast = d.createElement('div'); toast.className = 'g-toast'; toast.setAttribute('role', 'status'); d.body.appendChild(toast);
      toast.addEventListener('click', function (e) {
        if (!e.target.closest('a')) return;
        if (carte()) { e.preventDefault(); toast.classList.remove('on'); return window.Atelier.texte(toast.t); }   // page des cartes : le texte va sur la carte
        var x = prenoms(); x.dedication = toast.t; brouillon(x); etape('0g-dedicace-guide');
      });
    }
    toast.t = texte; var c = d.getElementById('nstConsent');
    toast.style.bottom = (c ? c.offsetHeight + 24 : 18) + 'px';
    toast.innerHTML = '<span>Copié</span>' + (carte() ? '<a href="#">Le mettre sur ma carte</a>' : '<a href="/#app">L’imprimer dans notre album</a>');
    toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 7000);
  }
  function copie(t) {
    var vieux = function () {   // navigateurs intégrés aux applications : ancienne méthode
      var a = d.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; d.body.appendChild(a); a.select();
      var ok = false; try { ok = d.execCommand('copy'); } catch (e) {} a.remove(); return ok ? Promise.resolve() : Promise.reject();
    };
    return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).catch(vieux) : vieux();
  }
  var IC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15a2 2 0 0 1-2-2V5.500A2.500 2.500 0 0 1 5.500 3H13a2 2 0 0 1 2 2"/></svg>';
  var OK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
  function boutons() {
    d.querySelectorAll('.g-msg li,.g-txt').forEach(function (el) {
      var long = el.classList.contains('g-txt'), b = d.createElement('button'), t;
      b.type = 'button'; b.className = 'g-cp'; b.setAttribute('aria-label', 'Copier ce texte'); b.innerHTML = IC + (long ? '<span>Copier</span>' : '');
      b.addEventListener('click', function () {
        if (!t) { var c = el.cloneNode(true); c.querySelectorAll('.g-cp').forEach(function (x) { x.remove(); });
          c.querySelectorAll('br').forEach(function (x) { x.replaceWith('\n'); });
          var ps = c.querySelectorAll('p'); t = ps.length ? [].map.call(ps, function (x) { return x.textContent.trim(); }).join('\n\n') : c.textContent;
          t = t.replace(/[\u00a0\u202f]/g, ' ').trim(); if (t.charAt(0) === '«') t = t.slice(1, t.lastIndexOf('»')).trim(); }
        copie(t).then(function () {
          b.classList.add('ok'); b.innerHTML = OK + (long ? '<span>Copié</span>' : ''); setTimeout(function () { b.classList.remove('ok'); b.innerHTML = IC + (long ? '<span>Copier</span>' : ''); }, 2200);
          etape('0g-texte-copie'); dit(t);
        }, function () {});
      });
      el.appendChild(b);
    });
  }
  window.nstGuide = { etape: etape, brouillon: brouillon, parts: parts };   // pour atelier.js et jeux.js
  if (art) { bloc(); boutons(); }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="/#app"]'); if (!a) return;
    etape('0g-vers-creation'); var x = prenoms(); if (x.name1) brouillon(x);
  });
})();
