/* jeux.js : les jeux à deux des pages guides, sur un seul téléphone que l'on se passe.
   [data-jeu="duo"] : dix questions, les deux réponses comparées · "quiz" : qui connaît le mieux l'autre · "action" : action ou vérité ·
   "tirage" : une ligne au hasard dans les listes de la page · "liste" : cases à cocher, gardées sur l'appareil (localStorage.nst_liste).
   Questions et cartes sont lues dans la page elle-même (tableau ou listes visibles) : rien n'est écrit deux fois.
   Rien n'est envoyé ni enregistré, à part les prénoms du questionnaire de l'album (guides.js). ?v= à changer avec le fichier. */
(function () {
  var d = document, G = window.nstGuide || { etape: function () {}, brouillon: function () {}, parts: function (s) { return s.split('&'); } };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function net(e) { var s = e.textContent.replace(/[ \t\r\n]+/g, ' ').trim(); return (s.charAt(0) === '«' && s.slice(-1) === '»' ? s.slice(1, -1).trim() : s).replace(/'/g, '’'); }
  function maj(s) { return s.charAt(0).toLocaleUpperCase() + s.slice(1); }
  function de(n) { return /^[aeiouyhàâäéèêëîïôöùûüœæ]/i.test(n) ? 'd’' + n : 'de ' + n; }
  function melange(t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; }
  function connus() { try { var b = JSON.parse(localStorage.getItem('noustalgie_draft') || '{}'); if (b.savedAt && Date.now() - b.savedAt < 6048e5 && b.name1 && b.name2) return [b.name1, b.name2]; } catch (e) {} return null; }

  d.querySelectorAll('[data-jeu]').forEach(function (hote) {
    var nom = hote.getAttribute('data-jeu'), N, suite = {};
    // Un écran du jeu ; `f` = { nom d'un bouton : fonction }. La hauteur ne saute pas d'une question à l'autre (min-height en CSS)
    function ecran(html, f) {
      suite = f || {}; hote.innerHTML = html;
      var t = hote.querySelector('.q'); if (t && hote.vu) { t.tabIndex = -1; t.focus({ preventScroll: true }); if (hote.getBoundingClientRect().top < 0) hote.scrollIntoView({ block: 'start' }); } hote.vu = 1;
    }
    hote.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) { e.preventDefault(); suite[b.getAttribute('data-f')](b); } });
    var bouton = function (f, t, c) { return '<button type="button" class="' + (c || '') + '" data-f="' + f + '">' + t + '</button>'; };
    var album = function (t) { return '<p class="fin">' + t + ' <a href="/#app">Composer notre magazine</a></p>'; };
    // Écran d'accueil : les deux prénoms, puis `apres`
    function accueil(titre, texte, options, apres) {
      N = connus();
      ecran('<p class="q">' + titre + '</p><p>' + texte + '</p><form><input type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" placeholder="Vos deux prénoms" aria-label="Vos deux prénoms" value="' + esc(N ? N.join(' & ') : '') + '">' + options + '<button class="ok">Commencer</button></form>');
      var f = hote.querySelector('form'), i = f.querySelector('input');
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var p = G.parts(i.value); if (p[0] && p[1]) { N = p; G.brouillon({ name1: p[0], name2: p[1] }); } else N = [p[0] || 'La première personne', 'L’autre'];
        if (d.activeElement) d.activeElement.blur(); G.etape('0g-jeu-' + nom); apres(f);
      });
    }
    function fini(html, texte, f) {
      G.etape('0g-jeu-' + nom + '-fini'); f = f || {};
      f.envoyer = function (b) {
        G.etape('0g-jeu-' + nom + '-partage'); var u = location.origin + location.pathname;
        if (navigator.share) navigator.share({ text: texte, url: u }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(texte + ' ' + u).then(function () { b.textContent = 'Copié'; });
      };
      ecran(html.replace('{envoyer}', bouton('envoyer', 'Envoyer le résultat', 'ok')), f);
    }

    /* ── Dix questions, chacun son tour ── */
    if (nom === 'duo') {
      var L = [].map.call(d.querySelectorAll(hote.getAttribute('data-source') + ' tbody tr'), function (r) {
        return { q: net(r.cells[0]), c: [].map.call(r.cells[1].querySelectorAll('span'), function (s) { return maj(net(s)); }), diff: net(r.cells[2]), meme: [r.getAttribute('data-a'), r.getAttribute('data-b')] };
      });
      var R, debut = function () { accueil('Dix questions, deux réponses', 'Le téléphone passe de main en main. Chacun répond sans montrer, le test compare.', '', function () { R = [[], []]; poser(0, 0); }); };
      var poser = function (j, i) {
        var x = L[i], rep = function (k) { return function () { R[j].push(k); if (i + 1 < L.length) poser(j, i + 1); else if (!j) passer(); else bilan(); }; };
        ecran('<p class="e">' + esc(N[j]) + ' répond · ' + (i + 1) + ' sur ' + L.length + '</p><p class="q">' + x.q + '</p><div class="c">' + bouton('a', x.c[0]) + bouton('b', x.c[1]) + '</div>', { a: rep(0), b: rep(1) });
      };
      var passer = function () { ecran('<p class="e">C’est noté</p><p class="q">Passez le téléphone&nbsp;: au tour ' + esc(de(N[1])) + '</p><p>Les mêmes dix questions, sans tricher.</p><div>' + bouton('go', 'C’est bon, je réponds', 'ok') + '</div>', { go: function () { poser(1, 0); } }); };
      var bilan = function () {
        var n = L.filter(function (x, i) { return R[0][i] === R[1][i]; }).length;
        var v = n >= 8 ? ['Vous répondez presque d’une seule voix', 'Gardez quand même deux avis sur les films.'] : n >= 5 ? ['Un bon mélange', 'Assez d’accords pour avancer, assez de différences pour ne pas s’ennuyer.'] : ['Deux façons de vivre, un seul canapé', 'Rien de grave : le plus utile est de savoir où vous n’êtes pas d’accord. Justement, le voici.'];
        fini('<p class="n">' + n + '<small> sur ' + L.length + '</small></p><p class="q">' + v[0] + '</p><p>' + v[1] + '</p><div class="b">{envoyer}' + bouton('encore', 'Recommencer') + '</div><ul>' + L.map(function (x, i) {
          var a = R[0][i], b = R[1][i], m = a === b;
          return '<li class="' + (m ? 'm' : '') + '"><strong>' + x.q + '</strong><span>' + (m ? 'Même réponse : ' + x.c[a].charAt(0).toLocaleLowerCase() + x.c[a].slice(1) : esc(N[0]) + ' : ' + x.c[a].charAt(0).toLocaleLowerCase() + x.c[a].slice(1) + ' · ' + esc(N[1]) + ' : ' + x.c[b].charAt(0).toLocaleLowerCase() + x.c[b].slice(1)) + '</span>' + (m ? x.meme[a] : x.diff) + '</li>';
        }).join('') + '</ul>' + album('Dans votre album, un quiz vous attend aussi, à vos deux noms.'), N[0] + ' et ' + N[1] + ' : ' + n + ' réponses en commun sur ' + L.length + '. Et vous ?', { encore: debut });
      };
      debut();
    }

    /* ── Qui connaît le mieux l'autre ? Celui qui demande lit la question et juge la réponse ── */
    if (nom === 'quiz') {
      var Q = [].map.call(d.querySelectorAll(hote.getAttribute('data-source') + ' li'), net), T, S, max = 10;
      var ouvrir = function () { accueil('Vos prénoms, et c’est parti', 'L’un lit la question à voix haute, l’autre répond, le premier juge. On inverse à chaque question.', '<div class="s" role="group" aria-label="Nombre de questions"><button type="button" data-n="10" aria-pressed="true">10 questions</button><button type="button" data-n="20" aria-pressed="false">20 questions</button></div>', function () { T = melange(Q).slice(0, max); S = [0, 0]; tour(0); });
        max = 10; hote.querySelector('.s').addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; max = +b.getAttribute('data-n'); hote.querySelectorAll('[data-n]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); };
      var tour = function (i) {
        var lit = i % 2, rep = 1 - lit, va = function (ok) { return function () { if (ok) S[rep]++; if (i + 1 < T.length) tour(i + 1); else resultat(); }; };
        ecran('<p class="e">' + esc(N[lit]) + ' demande, ' + esc(N[rep]) + ' répond · ' + (i + 1) + ' sur ' + T.length + '</p><p class="q">' + T[i] + '</p><div class="c">' + bouton('oui', 'Bien répondu') + bouton('non', 'Raté') + '</div><p class="sc">' + esc(N[0]) + ' ' + S[0] + ' · ' + esc(N[1]) + ' ' + S[1] + '</p>', { oui: va(1), non: va(0) });
      };
      var resultat = function () {
        var m = T.length / 2, t = (S[0] + S[1]) / T.length, g = S[0] === S[1] ? null : S[0] > S[1] ? 0 : 1;
        var h = g === null ? 'Égalité parfaite' : N[g] + ' connaît mieux ' + N[1 - g];
        var p = t >= .8 ? 'Vous vous connaissez par cœur. Le prochain anniversaire n’a plus d’excuse.' : t >= .5 ? 'De bonnes bases, et quelques surprises pour la suite de la soirée.' : 'Il reste beaucoup à se raconter : c’est plutôt une bonne nouvelle pour les prochains dîners.';
        fini('<p class="n">' + S[0] + '<small> à </small>' + S[1] + '</p><p class="q">' + esc(h) + '</p><p>' + esc(N[0]) + ' a ' + S[0] + ' bonne' + (S[0] > 1 ? 's' : '') + ' réponse' + (S[0] > 1 ? 's' : '') + ' sur ' + m + ', ' + esc(N[1]) + ' en a ' + S[1] + '. ' + p + '</p><div class="b">{envoyer}' + bouton('encore', 'Rejouer') + '</div>' + album('Votre album contient aussi un quiz, à vos deux noms.'), 'Qui connaît le mieux l’autre ? ' + N[0] + ' ' + S[0] + ', ' + N[1] + ' ' + S[1] + '. À votre tour :', { encore: ouvrir });
      };
      ouvrir();
    }

    /* ── Action ou vérité : trois niveaux, trois jokers chacun ── */
    if (nom === 'action') {
      var P = {}, niveau, J, qui, vues = 0, NIV = JSON.parse(hote.getAttribute('data-niveaux'));
      var pioche = function (type) {   // une carte ne revient qu'une fois le paquet épuisé
        var k = niveau + '-' + type; if (!P[k] || !P[k].length) P[k] = melange([].map.call(d.querySelectorAll('[data-carte="' + k + '"] li'), net)); return P[k].pop();
      };
      var choix = function () {
        ecran('<div class="s" role="group" aria-label="Niveau">' + Object.keys(NIV).map(function (k) { return '<button type="button" data-f="niv" data-k="' + k + '" aria-pressed="' + (k === niveau) + '">' + NIV[k] + '</button>'; }).join('') + '</div><p class="q">' + esc(N[qui]) + ', action ou vérité&nbsp;?</p><div class="c">' + bouton('action', 'Action') + bouton('verite', 'Vérité') + '</div>',
          { action: function () { carte('action'); }, verite: function () { carte('verite'); }, niv: function (b) { niveau = b.getAttribute('data-k'); choix(); } });
      };
      var carte = function (type) {
        if (++vues === 10) G.etape('0g-jeu-action-fini');
        ecran('<p class="e">' + (type === 'action' ? 'Action' : 'Vérité') + ' pour ' + esc(N[qui]) + '</p><p class="q">' + pioche(type) + '</p><div class="b">' + bouton('fait', type === 'action' ? 'C’est fait' : 'C’est dit', 'ok') + (J[qui] ? bouton('joker', 'Joker (' + J[qui] + ')') : '') + '</div>' + (vues % 10 === 0 ? album('Vos meilleures réponses méritent d’être gardées.') : ''),
          { fait: function () { qui = 1 - qui; choix(); }, joker: function () { J[qui]--; vues--; carte(type); } });
      };
      accueil('Vos prénoms, et c’est parti', 'Trois niveaux au choix, trois jokers chacun.', '', function () { niveau = Object.keys(NIV)[0]; J = [3, 3]; qui = 0; choix(); });
    }

    // Filtres en pastilles, puis une ligne au hasard : elle ne revient qu'une fois la liste épuisée
    var pastilles = function (F, f) { return '<div class="s m" role="group" aria-label="Choisir une liste">' + Object.keys(F).map(function (k) { return '<button type="button" data-f="liste" data-k="' + k + '" aria-pressed="' + (k === f) + '">' + F[k] + '</button>'; }).join('') + '</div>'; };

    /* ── Un surnom au hasard ── */
    if (nom === 'tirage') {
      var F1 = JSON.parse(hote.getAttribute('data-listes')), f1 = Object.keys(F1)[0], sac = {};
      var tirer = function () {
        if (!sac[f1] || !sac[f1].length) sac[f1] = melange([].map.call(d.querySelectorAll('[data-liste="' + f1 + '"] li'), net));
        var m = sac[f1].pop();
        ecran(pastilles(F1, f1) + '<p class="q g">' + m + '</p><div class="b">' + bouton('encore', 'Un autre', 'ok') + (navigator.clipboard ? bouton('copier', 'Copier') : '') + '</div>', {
          encore: function () { G.etape('0g-jeu-tirage'); tirer(); }, liste: function (b) { f1 = b.getAttribute('data-k'); tirer(); },
          copier: function (b) { navigator.clipboard.writeText(m).then(function () { b.textContent = 'Copié'; }); G.etape('0g-jeu-tirage-copie'); }
        });
      };
      tirer();
    }

    /* ── Cent choses à faire : on tire une idée, on coche, et chaque case peut donner une photo d'album ── */
    if (nom === 'liste') {
      var F2 = JSON.parse(hote.getAttribute('data-listes')), f2 = Object.keys(F2)[0], C = [].slice.call(d.querySelectorAll('[data-liste] input[type=checkbox]')), ici, vus = [];
      try { var garde = JSON.parse(localStorage.getItem('nst_liste') || '[]'); C.forEach(function (c, i) { c.checked = garde.indexOf(i + 1) > -1; }); } catch (e) {}
      var idee = function (autre) {
        var L2 = C.filter(function (c) { return !c.checked && (f2 === 'tout' || c.closest('[data-liste]').getAttribute('data-liste') === f2); }), z = L2.filter(function (c) { return vus.indexOf(c) < 0; });
        if (autre || L2.indexOf(ici) < 0) { if (!z.length) { vus = []; z = L2; } ici = z[Math.floor(Math.random() * z.length)]; vus.push(ici); }
        var n = C.filter(function (c) { return c.checked; }).length;
        ecran(pastilles(F2, f2) + '<p class="e">' + (ici ? 'N° ' + (C.indexOf(ici) + 1) + (n ? ' · ' : ' sur ' + C.length) : '') + (n ? n + ' case' + (n > 1 ? 's' : '') + ' cochée' + (n > 1 ? 's' : '') + ' sur ' + C.length : '') + '</p><p class="q">' + (ici ? net(ici.nextElementSibling).replace(/^\d+ /, '') : 'Tout est coché ici. Quelle histoire.') + '</p><div class="b">' + (ici ? bouton('encore', 'Une autre idée', 'ok') + bouton('fait', 'C’est fait, je coche') : '') + '</div>'
          + (n >= 14 ? album(n + ' cases, donc ' + n + ' photos : il en faut quatorze pour un album.') : ''), {
          encore: function () { G.etape('0g-jeu-liste'); idee(1); }, fait: function () { ici.checked = true; noter(); }, liste: function (b) { f2 = b.getAttribute('data-k'); idee(1); }
        });
      };
      var noter = function () {
        var g = []; C.forEach(function (c, i) { if (c.checked) g.push(i + 1); });
        try { localStorage.setItem('nst_liste', JSON.stringify(g)); } catch (e) {} G.etape('0g-jeu-liste-coche'); if (g.length === 14) G.etape('0g-jeu-liste-fini');
        hote.vu = 0; idee();
      };
      d.addEventListener('change', function (e) { if (C.indexOf(e.target) > -1) noter(); });
      idee(1);
    }
  });
})();
