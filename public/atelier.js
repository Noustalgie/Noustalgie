/* atelier.js : les images que le visiteur fabrique lui-même (couverture de magazine, cartes de Saint-Valentin, score des prénoms).
   Tout est dessiné dans un canvas aux proportions A4 (= A5 = A6) ; la photo ne quitte pas l'appareil.
   Chargé seulement par les pages qui ont un élément [data-atelier] (?v= à changer avec le fichier). */
(function () {
  var d = document, W = 794, H = 1123, PAPIER = '#FBF9F6', ENCRE = '#161412', GRIS = '#6E6862', BORD = '#7A1D2E', ROSE = '#E7B3BC';
  var UI = '"Hanken Grotesk",Arial,sans-serif', DISP = '"Instrument Serif","Playfair Display",Georgia,serif', MAST = '"Bodoni Moda","Playfair Display",Georgia,serif',
    SCRIPT = '"Pinyon Script","Playfair Display",cursive', MAIN = '"Homemade Apple",cursive', RETRO = '"Caprasimo","Cooper Black",Georgia,serif', PINCEAU = '"Yellowtail",cursive', MACHINE = '"Special Elite","Courier New",monospace';
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var GF = { mast: 'Bodoni+Moda:ital,opsz@0,96;1,96', disp: 'Instrument+Serif:ital@0;1', script: 'Pinyon+Script', main: 'Homemade+Apple', retro: 'Caprasimo', pinceau: 'Yellowtail', machine: 'Special+Elite' };

  /* ── Outils de dessin ── */
  var lien = {};
  function police(n, texte) {
    var nom = GF[n].split(':')[0].replace(/\+/g, ' ');
    if (!lien[n]) lien[n] = new Promise(function (ok) {
      var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + GF[n] + '&display=swap'; l.onload = l.onerror = ok; d.head.appendChild(l); setTimeout(ok, 6000);
    });
    return lien[n].then(function () { return Promise.all(['', 'italic '].map(function (s) { return d.fonts.load(s + '40px "' + nom + '"', texte || 'A'); })); }).catch(function () {});
  }
  function toile(k, l, h) { var c = d.createElement('canvas'); c.width = Math.round((l || W) * k); c.height = Math.round((h || H) * k); var x = c.getContext('2d'); x.scale(k, k); return { c: c, x: x }; }
  // Typographie : apostrophe courbe, espaces insécables devant ? ! : ; % (un signe ne passe jamais seul à la ligne)
  function fin(t) { return String(t).replace(/'/g, '’').replace(/ +([?!:;»%])/g, '\u00a0$1').replace(/« +/g, '«\u00a0'); }
  // Coupe un texte à la largeur donnée ; un mot trop long reste entier (la taille baisse alors dans `ecrire`)
  function lignes(x, t, larg) {
    var out = [];
    String(t).split('\n').forEach(function (p) {
      var l = ''; p.split(/ +/).forEach(function (m) { var e = l ? l + ' ' + m : m; if (l && x.measureText(e).width > larg) { out.push(l); l = m; } else l = e; }); out.push(l);
    });
    return out;
  }
  // Un bloc de texte : la taille baisse jusqu'à tenir en `max` lignes. `y` = haut du bloc (ou milieu si o.milieu) ; o.ligne = [première ligne, pas] pour un papier ligné. Rend le bas du bloc.
  function ecrire(x, t, o) {
    if (!t) return o.y; t = fin(t);
    var s = o.taille, L, f = function (z) { x.font = (o.style || '') + ' ' + (o.poids || 400) + ' ' + z + 'px ' + o.police; };
    for (;; s *= .95) { f(s); L = lignes(x, t, o.larg); if (s <= (o.mini || 9) || (L.length <= (o.max || 1) && L.every(function (l) { return x.measureText(l).width <= o.larg; }))) break; }
    var lh = o.ligne ? o.ligne[1] : s * (o.lh || 1.2), y = o.milieu ? o.y - lh * L.length / 2 : o.y;
    if (o.ligne) y = o.ligne[0] + Math.round((y - o.ligne[0]) / lh) * lh + lh / 2 - s * (o.assise || .3) - s * .16;   // posé sur les lignes du papier
    x.textAlign = o.align || 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = o.coul || ENCRE;
    L.forEach(function (l, i) { x.fillText(l, o.x, y + lh * i + lh / 2 + s * (o.assise || .3)); });
    return y + lh * L.length;
  }
  // Petites capitales espacées, lettre à lettre (letterSpacing manque à Safari)
  function caps(x, t, px, py, s, esp, align, coul, poids, police) {
    t = String(t).toLocaleUpperCase('fr'); x.font = (poids || 600) + ' ' + s + 'px ' + (police || UI); x.fillStyle = coul; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    var l = -esp; [].forEach.call(t, function (c) { l += x.measureText(c).width + esp; });
    var p = align === 'center' ? px - l / 2 : align === 'right' ? px - l : px;
    [].forEach.call(t, function (c) { x.fillText(c, p, py); p += x.measureText(c).width + esp; });
    return l;
  }
  function trait(x, a, b, c, e, coul, l) { x.strokeStyle = coul; x.lineWidth = l || 1; x.beginPath(); x.moveTo(a, b); x.lineTo(c, e); x.stroke(); }
  function rond(x, a, b, l, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + l, b, a + l, b + h, r); x.arcTo(a + l, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + l, b, r); x.closePath(); }
  function coeur(x, cx, cy, s) {   // s = demi-largeur
    x.beginPath(); x.moveTo(cx, cy + s * .92);
    x.bezierCurveTo(cx - s * .30, cy + s * .62, cx - s, cy + s * .22, cx - s, cy - s * .30);
    x.bezierCurveTo(cx - s, cy - s * .64, cx - s * .74, cy - s * .84, cx - s * .48, cy - s * .84);
    x.bezierCurveTo(cx - s * .24, cy - s * .84, cx - s * .07, cy - s * .70, cx, cy - s * .50);
    x.bezierCurveTo(cx + s * .07, cy - s * .70, cx + s * .24, cy - s * .84, cx + s * .48, cy - s * .84);
    x.bezierCurveTo(cx + s * .74, cy - s * .84, cx + s, cy - s * .64, cx + s, cy - s * .30);
    x.bezierCurveTo(cx + s, cy + s * .22, cx + s * .30, cy + s * .62, cx, cy + s * .92); x.closePath();
  }
  // Photo ajustée au cadre ; c = { z: zoom, dx, dy: décalage de −1 à 1 }
  function poser(x, im, X, Y, L, Ht, c) {
    c = c || {}; var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, e = Math.max(L / iw, Ht / ih) * (c.z || 1), w = iw * e, h = ih * e;
    x.save(); x.beginPath(); x.rect(X, Y, L, Ht); x.clip(); x.imageSmoothingQuality = 'high';
    x.drawImage(im, X + (L - w) / 2 + (c.dx || 0) * (w - L) / 2, Y + (Ht - h) / 2 + (c.dy || 0) * (h - Ht) / 2, w, h); x.restore();
  }
  function ombre(x, coul, flou, dy, f) { x.save(); x.shadowColor = coul; x.shadowBlur = flou * x.getTransform().a; x.shadowOffsetY = dy * x.getTransform().a; f(); x.restore(); }
  function fond(x, c) { x.fillStyle = c; x.fillRect(0, 0, W, H); }
  function mention(x, coul) { caps(x, 'noustalgie.fr', W / 2, H - 38, 9.5, 2.4, 'center', coul, 500); }
  function noms(o) { return [o.n1, o.n2].filter(Boolean).join(' & ') || 'Léa & Hugo'; }
  function quand() { var n = new Date(); return MOIS[n.getMonth()] + ' ' + n.getFullYear(); }

  /* ── Les modèles ── o = { n1, n2, texte, photo, cadre, … } */
  var M = {
    // Couverture du magazine : mêmes cotes que la mise en page « mcover » de l'album en A4 (794 × 1123)
    couverture: { polices: ['mast', 'disp', 'script'], photo: true, dessine: function (x, o) {
      var retro = o.style === 'annees70', mast = o.mast || 'Nous', blanc = retro ? '#F4EFE4' : '#fff', nom = noms(o), g;
      fond(x, '#5b6048'); if (o.photo) poser(x, retro ? gris(o.photo) : o.photo, 0, 0, W, H, o.cadre);
      g = x.createLinearGradient(0, 0, 0, H); [[0, .42], [.24, .04], [.34, 0], [.52, 0], [.68, .32], [1, .76]].forEach(function (s) { g.addColorStop(s[0], 'rgba(10,8,6,' + s[1] + ')'); }); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = 'rgba(255,255,255,.42)'; x.lineWidth = 1; x.strokeRect(26.5, 26.5, W - 53, H - 53);
      var ms = Math.max(76, Math.min(retro ? 172 : 204, Math.floor(540 / (.5 * Math.max(3, mast.length)) * (retro ? .84 : 1)))), base = Math.round(22 + ms * (/[gjpqyçQ]/.test(mast) ? 1.08 : .9));   // un « y » descend plus bas
      ombre(x, 'rgba(0,0,0,.34)', 14, 1, function () { ecrire(x, mast, { x: 54, y: 22, larg: 686, taille: ms, mini: 40, lh: .9, assise: .32, police: retro ? RETRO : MAST, style: retro ? '' : 'italic', align: 'left', coul: blanc }); });
      trait(x, 64, base + 15, 98, base + 15, 'rgba(255,255,255,.8)'); caps(x, 'N°01 · Édition spéciale · ' + (o.date || quand()), 110, base + 18, 9.5, 2.7, 'left', blanc);
      var np = Math.max(50, Math.min(100, 100 - 50 * (nom.length - 10) / 24)) * (retro ? .8 : 1), hn = Math.round(938 - np * 1.08);
      ombre(x, 'rgba(0,0,0,.4)', 16, 1, function () {
        ecrire(x, nom, { x: W / 2, y: hn, larg: 710, taille: np, mini: 30, lh: 1.3, police: retro ? PINCEAU : SCRIPT, coul: blanc });
        ecrire(x, o.texte, { x: W / 2, y: hn - 36, larg: 640, taille: 27, mini: 16, max: 1, lh: 1.2, police: DISP, style: 'italic', coul: blanc });
        (o.titres || []).slice(0, 3).forEach(function (k, i) {
          var px = 64 + i * 230; ecrire(x, '0' + (i + 1), { x: px, y: 976, larg: 60, taille: 19, lh: 1, police: MAST, style: 'italic', align: 'left', coul: blanc });
          trait(x, px + 32, 986, px + 206, 986, 'rgba(255,255,255,.55)');
          x.font = '600 9.5px ' + UI; var mots = capsLignes(x, k[0], 206, 9.5, 1.7), y = 1010; mots.forEach(function (l) { caps(x, l, px, y, 9.5, 1.7, 'left', blanc); y += 14; });
          ecrire(x, k[1], { x: px, y: y - 9, larg: 206, taille: 14.5, mini: 11, max: 3, lh: 1.25, police: DISP, style: 'italic', align: 'left', coul: blanc });
        });
      });
      if (o.score != null) pastille(x, o.score);
      caps(x, 'noustalgie.fr', W / 2, H - 9, 8, 2, 'center', 'rgba(255,255,255,.7)', 500);
    } },
    // Un cœur fait des deux prénoms, répétés
    coeur: { polices: ['disp', 'script'], idees: ['Il n’y a que nous deux dedans.', 'Mon cœur a deux prénoms.', 'J’ai regardé dedans : c’est complet.'], dessine: function (x, o) {
      fond(x, PAPIER); caps(x, '14 février 2027', W / 2, 92, 12, 4.2, 'center', GRIS, 500);
      var a = o.n1 || 'Léa', b = o.n2 || 'Hugo', cx = W / 2, cy = 452, s = 318, y, i = 0;
      x.save(); coeur(x, cx, cy, s); x.clip(); x.fillStyle = BORD; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
      for (y = cy - s * .84 + 22; y < cy + s; y += 25.5, i++) {
        var px = cx - s - (i * 67) % 150, j = i;
        while (px < cx + s) { var m = j % 2 ? b : a; x.font = (j % 2 ? 'italic ' : '') + '400 27px ' + DISP; x.globalAlpha = j % 2 ? .82 : 1; x.fillText(m, px, y); px += x.measureText(m).width + 13; j++; }
      }
      x.restore();
      ecrire(x, o.texte, { x: cx, y: 868, milieu: true, larg: 590, taille: 46, mini: 24, max: 2, lh: 1.12, police: DISP, style: 'italic' });
      ecrire(x, noms(o), { x: cx, y: 962, larg: 560, taille: 46, mini: 26, lh: 1.2, police: SCRIPT, coul: BORD }); mention(x, '#a39c93');
    } },
    // Le mois de février 2027 tient pile en quatre semaines : le 14 est au bout de la deuxième ligne
    calendrier: { polices: ['mast', 'main', 'disp'], idees: ['Garde ton dimanche, je m’occupe du reste.', 'Vingt-huit jours en février. J’en ai entouré un.', 'Rien d’autre au programme.'], dessine: function (x, o) {
      fond(x, '#F3EFE8'); var c = (W - 128) / 7, y0 = 372, h = 96;
      ecrire(x, 'février', { x: 80, y: 66, larg: 560, taille: 176, lh: 1, police: MAST, style: 'italic', align: 'left' });
      caps(x, '2027', W - 64, 116, 15, 5, 'right', ENCRE, 500);
      ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].forEach(function (j, i) { caps(x, j, 64 + c * i + c / 2, y0 - 30, 11, 2.6, 'center', GRIS, 500); });
      for (var n = 0; n < 28; n++) {
        var l = Math.floor(n / 7), px = 64 + c * (n % 7) + c / 2, py = y0 + h * l; if (n % 7 === 0) trait(x, 64, py, W - 64, py, '#D8D1C6');
        ecrire(x, String(n + 1), { x: px, y: py + h / 2, milieu: true, larg: c, taille: 39, police: DISP, coul: n === 13 ? BORD : ENCRE });
      }
      trait(x, 64, y0 + h * 4, W - 64, y0 + h * 4, '#D8D1C6');
      // le cœur tracé au feutre, en deux passages
      x.save(); x.translate(64 + c * 6.5, y0 + h * 1.5 + 5); x.strokeStyle = BORD; x.lineCap = x.lineJoin = 'round';
      [[4.6, -.05, 58, 1], [2.6, .04, 61, .8]].forEach(function (p) { x.save(); x.rotate(p[1]); x.globalAlpha = p[3]; x.lineWidth = p[0]; coeur(x, 0, 0, p[2]); x.stroke(); x.restore(); }); x.restore();
      x.save(); x.translate(W / 2, 880); x.rotate(-.026); ecrire(x, o.texte, { x: 0, y: 0, milieu: true, larg: 620, taille: 33, mini: 18, max: 3, lh: 1.75, police: MAIN, coul: BORD }); x.restore();
      ecrire(x, noms(o), { x: W / 2, y: 992, larg: 560, taille: 27, mini: 18, police: DISP, style: 'italic', coul: ENCRE }); mention(x, '#a39c93');
    } },
    // Carte d'embarquement
    billet: { polices: ['disp', 'machine', 'mast'], idees: ['Embarquement immédiat pour une soirée à deux.', 'Aller simple. On ne prévoit pas de retour.', 'Bagages : aucun. Pyjama : facultatif.'], dessine: function (x, o) {
      fond(x, ROSE); var X = 112, Y = 104, L = W - 224, Ht = 812, p = Y + 588;
      ombre(x, 'rgba(90,20,35,.28)', 34, 18, function () {
        x.fillStyle = PAPIER; rond(x, X, Y, L, Ht, 22); x.fill();
      });
      x.fillStyle = ROSE; [X, X + L].forEach(function (a) { x.beginPath(); x.arc(a, p, 17, 0, 7); x.fill(); });
      x.save(); x.setLineDash([2, 9]); x.lineCap = 'round'; trait(x, X + 30, p, X + L - 30, p, '#B9AFA3', 3); x.restore();
      x.save(); rond(x, X, Y, L, Ht, 22); x.clip(); x.fillStyle = BORD; x.fillRect(X, Y, L, 92); x.restore();
      ecrire(x, 'Nous Airlines', { x: X + 34, y: Y + 46, milieu: true, larg: 330, taille: 38, police: DISP, style: 'italic', align: 'left', coul: PAPIER });
      caps(x, 'Vol 14 02', X + L - 34, Y + 51, 12, 3, 'right', PAPIER, 500);
      var ch = function (t, v, a, b, l, al, tv) { caps(x, t, a, b, 10, 2.2, al || 'left', GRIS, 500); ecrire(x, v, { x: a, y: b + 8, larg: l, taille: tv || 25, mini: 13, lh: 1.25, police: MACHINE, align: al || 'left', coul: ENCRE, assise: .24 }); };
      ch('Passagers', noms(o), X + 34, Y + 138, L - 68);
      [['Canapé', 'CNP', 'left', X + 34], ['Tes bras', 'BRA', 'right', X + L - 34]].forEach(function (v) {
        ecrire(x, v[1], { x: v[3], y: Y + 212, larg: 250, taille: 104, lh: 1, police: MAST, align: v[2], coul: BORD });
        caps(x, v[0], v[3], Y + 338, 11.5, 2.4, v[2], ENCRE, 500);
      });
      // l'avion et sa ligne pointillée
      var ax = X + L / 2, ay = Y + 266; x.save(); x.setLineDash([5, 7]); trait(x, ax - 46, ay, ax + 46, ay, '#C9BFB4', 2); x.restore();
      x.fillStyle = PAPIER; x.fillRect(ax - 22, ay - 16, 44, 32); x.fillStyle = BORD; coeur(x, ax, ay, 14); x.fill();
      trait(x, X + 34, Y + 372, X + L - 34, Y + 372, '#E6E0D8');
      ch('Date', '14 février', X + 34, Y + 412, 170); ch('Heure', 'Dès le réveil', X + L / 2 - 28, Y + 412, 170, 'left', 22); ch('Porte', '2', X + L - 34, Y + 412, 60, 'right');
      ch('Siège', 'À côté de toi', X + 34, Y + 496, 260); ch('Classe', 'Première', X + L - 34, Y + 496, 180, 'right');
      ecrire(x, o.texte, { x: X + L / 2, y: p + 74, milieu: true, larg: L - 92, taille: 33, mini: 20, max: 3, lh: 1.12, police: DISP, style: 'italic', coul: BORD });
      // code-barres : tiré des prénoms, toujours le même pour un couple
      var h = 7, bx = X + 58, z = noms(o); while (bx < X + L - 62) { h = (h * 31 + z.charCodeAt(bx % z.length) + 11) % 97; var e = 1.6 + h % 4 * 1.5; x.fillStyle = ENCRE; x.fillRect(bx, p + 146, Math.min(e, X + L - 58 - bx), 44); bx = Math.round(bx + e + 2 + h % 3 * 1.6); }
      ecrire(x, 'Joyeuse Saint-Valentin', { x: W / 2, y: 962, larg: 600, taille: 44, police: DISP, style: 'italic', coul: BORD }); mention(x, 'rgba(122,29,46,.75)');
    } },
    // Un mot scotché
    mot: { polices: ['main', 'script'], idees: ['Je t’aime.\nVoilà, c’est écrit.\nTu peux le garder\ndans ta poche.', 'Bon pour un baiser,\nvalable tout de suite,\net demain aussi.', 'Merci d’être là\ntous les matins,\nmême les mauvais.'], dessine: function (x, o) {
      fond(x, BORD);
      ecrire(x, 'Joyeuse', { x: W / 2, y: 50, larg: 640, taille: 84, lh: 1.05, police: SCRIPT, coul: ROSE }); ecrire(x, 'Saint-Valentin', { x: W / 2, y: 152, larg: 660, taille: 84, lh: 1.05, police: SCRIPT, coul: ROSE });
      x.save(); x.translate(W / 2, 640); x.rotate(-.034);
      ombre(x, 'rgba(30,4,10,.5)', 38, 20, function () { x.fillStyle = '#FDFBF7'; x.fillRect(-268, -292, 536, 584); });
      x.save(); x.beginPath(); x.rect(-268, -292, 536, 584); x.clip(); for (var y = -196; y < 280; y += 52) trait(x, -268, y, 268, y, 'rgba(122,29,46,.13)', 1); trait(x, -206, -292, -206, 292, 'rgba(122,29,46,.24)', 1); x.restore();
      ecrire(x, o.texte, { x: 26, y: -40, milieu: true, larg: 420, taille: 31, mini: 17, max: 6, ligne: [-196, 52], police: MAIN, coul: '#2b2622' });
      ecrire(x, noms(o), { x: 236, y: 208, larg: 400, taille: 25, mini: 15, lh: 1.6, police: MAIN, align: 'right', coul: BORD });
      x.fillStyle = 'rgba(244,228,196,.72)'; x.save(); x.rotate(.05); x.fillRect(-72, -318, 144, 46); x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(-72, -318, 144, 9); x.restore(); x.restore();
      mention(x, 'rgba(231,179,188,.8)');
    } },
    // Quelques mots en très grand
    affiche: { polices: ['mast', 'disp'], court: 30, idees: ['Encore toi', 'Je t’aime', 'Toi & moi', 'Reste là', 'Toujours oui'], dessine: function (x, o) {
      fond(x, PAPIER); x.strokeStyle = ENCRE; x.lineWidth = 1.2; x.strokeRect(34, 34, W - 68, H - 68);
      caps(x, 'Édition du 14 février', 66, 88, 11, 3.4, 'left', ENCRE, 500); caps(x, '2027', W - 66, 88, 11, 3.4, 'right', ENCRE, 500); trait(x, 66, 108, W - 66, 108, ENCRE, 1);
      var tx = fin(o.texte || 'Encore toi'), m = tx.split(/ +/), L = m.length > 4 ? lignes((x.font = 'italic 400 120px ' + MAST, x), tx, 600) : m.reduce(function (a, b) { if (a.length && (a[a.length - 1].length + b.length < 6 || b === '&')) a[a.length - 1] += ' ' + b; else a.push(b); return a; }, []);
      var s = 330, lh = .9, large = function () { x.font = 'italic 400 ' + s + 'px ' + MAST; return L.some(function (l) { return x.measureText(l).width > 648; }) || L.length * s * lh > 690; }; while (s > 60 && large()) s *= .97;
      var y = 500 - L.length * s * lh / 2; x.fillStyle = BORD; x.textBaseline = 'alphabetic';
      L.forEach(function (l, i) { x.textAlign = i % 2 && L.length > 1 ? 'right' : 'left'; x.fillText(l, i % 2 && L.length > 1 ? W - 70 : 60, y + (i + 1) * s * lh - s * .16); });
      trait(x, 66, 930, W - 66, 930, ENCRE, 1);
      ecrire(x, noms(o), { x: 66, y: 950, larg: 440, taille: 44, mini: 24, lh: 1.2, police: DISP, style: 'italic', align: 'left' });
      x.fillStyle = BORD; coeur(x, W - 92, 984, 24); x.fill(); caps(x, 'noustalgie.fr', 66, H - 58, 9.5, 2.4, 'left', '#8d867e', 500);
    } },
    // Années 70 : des cœurs emboîtés
    annees70: { polices: ['retro', 'pinceau'], court: 26, idees: ['Tu me plais', 'Je t’aime fort', 'Mon rayon de soleil', 'On danse ?'], dessine: function (x, o) {
      fond(x, '#F2E3C6'); var cx = W / 2, cy = 420;
      ['#5A2A1B', '#B5471F', '#D9822B', '#EDB54C', '#F2E3C6', '#B5471F'].forEach(function (c, i) { x.fillStyle = c; coeur(x, cx, cy + i * 3, 340 - i * 48); x.fill(); });
      ecrire(x, '14', { x: cx - 2, y: cy - 6, milieu: true, larg: 200, taille: 84, police: RETRO, coul: '#F2E3C6' });
      var b = ecrire(x, o.texte, { x: cx, y: 762, larg: 650, taille: 104, mini: 40, max: 2, lh: 1.02, police: RETRO, coul: '#5A2A1B' });
      ecrire(x, noms(o), { x: cx, y: Math.max(b + 12, 900), larg: 560, taille: 58, mini: 32, police: PINCEAU, coul: '#B5471F' }); mention(x, '#a57a55');
    } },
    // Une photo instantanée
    photo: { polices: ['main', 'disp'], photo: true, idees: ['La photo est floue. Nous, jamais.', 'Le fou rire est arrivé juste après.', 'Nous, un jour ordinaire.'], dessine: function (x, o) {
      fond(x, '#EDE6DB'); caps(x, 'Joyeuse Saint-Valentin', W / 2, 92, 13, 4.6, 'center', BORD, 600);
      x.save(); x.translate(W / 2, 536); x.rotate(.026);
      ombre(x, 'rgba(60,40,20,.34)', 40, 22, function () { x.fillStyle = '#FFFEFB'; x.fillRect(-300, -388, 600, 776); });
      if (o.photo) poser(x, o.photo, -268, -356, 536, 560, o.cadre); else { x.fillStyle = '#d9d1c5'; x.fillRect(-268, -356, 536, 560); }
      ecrire(x, o.texte, { x: 0, y: 296, milieu: true, larg: 500, taille: 28, mini: 16, max: 2, lh: 1.7, police: MAIN, coul: '#2b2622' });
      x.fillStyle = 'rgba(231,179,188,.78)'; x.rotate(-.05); x.fillRect(-78, -414, 156, 48); x.restore();
      ecrire(x, noms(o), { x: W / 2, y: 976, larg: 600, taille: 46, mini: 26, police: DISP, style: 'italic', coul: ENCRE }); mention(x, '#a08f7d');
    } }
  };
  function capsLignes(x, t, larg, s, esp) {
    var l = function (m) { return [].reduce.call(m.toLocaleUpperCase('fr'), function (a, c) { return a + x.measureText(c).width + esp; }, 0); }, out = [''];
    fin(t).split(/ +/).forEach(function (m) { var e = out[out.length - 1]; if (e && l(e + ' ' + m) > larg) out.push(m); else out[out.length - 1] = e ? e + ' ' + m : m; });
    return out;
  }
  // Pastille du score, comme un autocollant sur la couverture
  function pastille(x, n) {
    x.save(); x.translate(W - 138, 436); x.rotate(.14); ombre(x, 'rgba(0,0,0,.35)', 22, 10, function () { x.fillStyle = BORD; x.beginPath(); x.arc(0, 0, 88, 0, 7); x.fill(); });
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.beginPath(); x.arc(0, 0, 79, 0, 7); x.stroke();
    ecrire(x, n + ' %', { x: 0, y: -10, milieu: true, larg: 150, taille: 60, police: DISP, coul: '#fff' }); caps(x, 'compatibles', 0, 38, 10, 2, 'center', '#fff', 600); x.restore();
  }
  // Noir et blanc (ctx.filter manque à Safari) : une copie de la photo, faite une fois
  var gcopie = {};
  function gris(im) {
    if (gcopie.de === im) return gcopie.c;
    var l = im.naturalWidth || im.width, h = im.naturalHeight || im.height, k = Math.min(1, 1700 / Math.max(l, h)), c = d.createElement('canvas'); c.width = Math.round(l * k); c.height = Math.round(h * k);
    var x = c.getContext('2d'); x.drawImage(im, 0, 0, c.width, c.height); var p = x.getImageData(0, 0, c.width, c.height), q = p.data;
    for (var i = 0; i < q.length; i += 4) { var v = (q[i] * .3 + q[i + 1] * .59 + q[i + 2] * .11 - 128) * 1.14 + 124; q[i] = v * 1.02 + 4; q[i + 1] = v; q[i + 2] = v * .95; }
    x.putImageData(p, 0, 0); gcopie = { de: im, c: c }; return c;
  }

  /* ── Rendu : polices chargées, puis dessin ; k = échelle (2 → 1588 × 2246 px : A5 à 270 points par pouce) ── */
  function dessiner(nom, o, k) { var t = toile(k); M[nom].dessine(t.x, o); return t.c; }
  function polices(nom, o) {
    var L = M[nom].polices.slice(); if (nom === 'couverture' && o.style === 'annees70') L = ['retro', 'pinceau', 'disp', 'mast'];
    var t = [noms(o), o.texte, o.mast].concat((o.titres || []).map(String)).join(' ') + ' 0123456789N°·';
    return Promise.all(L.map(function (n) { return police(n, t); }).concat(['400', '500', '600'].map(function (p) { return d.fonts.load(p + ' 12px "Hanken Grotesk"', 'AÉ').catch(function () {}); })));
  }
  function rendre(nom, o, k) { return polices(nom, o).then(function () { return dessiner(nom, o, k || 2); }); }
  window.Atelier = { modeles: M, rendre: rendre, calcul: calcul };

  /* ── Compatibilité des prénoms : le calcul de la cour de récré ──
     « Léa aime Hugo » : on compte chaque lettre dans l'ordre où elle apparaît, puis on additionne le premier et le dernier chiffre,
     le deuxième et l'avant-dernier… jusqu'à ce qu'il en reste deux. */
  function calcul(a, b) {
    var net = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').replace(/æ/gi, 'ae').toUpperCase().replace(/[^\p{L}]/gu, ''); };
    var t = net(a) + 'AIME' + net(b), L = [], n = '', E, i, m;
    Array.from(t).forEach(function (c) { if (!L.some(function (x) { return x[0] === c; })) { var k = t.split(c).length - 1; L.push([c, k]); n += k; } });
    for (E = [n]; n.length > 2 && n !== '100' && E.length < 40; E.push(n)) { for (m = '', i = 0; i < Math.floor(n.length / 2); i++) m += +n[i] + +n[n.length - 1 - i]; if (n.length % 2) m += n[(n.length - 1) / 2]; n = m; }
    return { score: Math.min(100, +n), lettres: L, etapes: E };
  }

  /* ── Interface ── */
  var G = window.nstGuide || { etape: function () {}, brouillon: function () {}, parts: function (s) { return s.split('&'); } }, tactile = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  function creer(html) { var t = d.createElement('div'); t.innerHTML = html.trim(); return t.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function image(src) { return new Promise(function (ok, ko) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = ko; i.src = src; }); }
  // Photo du visiteur : ramenée à 2000 px au plus, pour que l'aperçu reste vif sur téléphone
  function charger(f) {
    var u = URL.createObjectURL(f);
    return image(u).then(function (i) {
      var k = Math.min(1, 2000 / Math.max(i.naturalWidth, i.naturalHeight)), c = d.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); return c;
    }, function (e) { URL.revokeObjectURL(u); throw e; });
  }
  // Aperçu : redessiné à l'image suivante, puis une fois les polices arrivées
  function apercu(cv, S) {
    var prevu = 0, trace = function () {
      prevu = 0; if (!cv.clientWidth) return; var c = dessiner(S.modele, S.o, Math.min(2, cv.clientWidth * Math.min(2, window.devicePixelRatio || 1) / W));
      cv.width = c.width; cv.height = c.height; cv.getContext('2d').drawImage(c, 0, 0);
    }, dem = function () { if (!prevu) prevu = requestAnimationFrame(trace); };
    window.addEventListener('resize', dem);
    return function () { dem(); polices(S.modele, S.o).then(dem); };
  }
  // Bouton « Mettre notre photo » et ses trois réglages
  function champPhoto(S, maj, libelle) {
    var e = creer('<div class="g-at-p"><label class="g-ph"><input type="file" accept="image/*">' + libelle + '</label><small class="g-ph-m">Elle reste sur votre appareil.</small><div class="g-at-r" hidden>'
      + [['z', 'Zoom', 1, 3, 1], ['dx', 'Gauche, droite', -1, 1, 0], ['dy', 'Haut, bas', -1, 1, 0]].map(function (r) { return '<label>' + r[1] + '<input type="range" name="' + r[0] + '" min="' + r[2] + '" max="' + r[3] + '" step="0.02" value="' + r[4] + '"></label>'; }).join('') + '</div></div>');
    var f = e.querySelector('input[type=file]'), m = e.querySelector('small'), r = e.querySelector('.g-at-r');
    f.addEventListener('change', function () {
      if (!f.files || !f.files[0]) return;
      charger(f.files[0]).then(function (c) { S.o.photo = S.photo = c; S.o.cadre = { z: 1, dx: 0, dy: 0 }; r.querySelectorAll('input').forEach(function (i) { i.value = i.defaultValue; }); r.hidden = false; m.textContent = 'Elle reste sur votre appareil.'; maj(); G.etape('0g-outil-photo'); },
        function () { m.textContent = 'Cette photo ne s’ouvre pas ici. Essayez avec une photo au format JPEG.'; });
    });
    if (S.photo) { r.hidden = false; r.querySelectorAll('input').forEach(function (i) { i.value = S.o.cadre[i.name] * (i.name === 'z' ? 1 : -1); }); }
    r.addEventListener('input', function (ev) { S.o.cadre[ev.target.name] = (ev.target.name === 'z' ? 1 : -1) * ev.target.value; maj(); });
    return e;
  }
  // Prénoms : repris du questionnaire de l'album, et rendus au questionnaire
  function champNoms(S, maj) {
    var e = creer('<label class="g-at-l">Vos deux prénoms<input type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Léa &amp; Hugo"></label>'), i = e.querySelector('input');
    var lire = function () { var p = G.parts(i.value); S.o.n1 = p[0] || ''; S.o.n2 = p[1] || ''; };
    try { var b = JSON.parse(localStorage.getItem('noustalgie_draft') || '{}'); if (b.savedAt && Date.now() - b.savedAt < 6048e5) i.value = [b.name1, b.name2].filter(Boolean).join(' & '); } catch (x) {}
    lire(); i.addEventListener('input', function () { lire(); maj(); }); i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') i.blur(); });
    return e;
  }

  /* ── L'image finie : envoyer, télécharger, imprimer ── */
  function finir(S, x) {   // x = { titre, fichier, pliee }
    x.bouton.disabled = true; var fini = function () { x.bouton.disabled = false; };
    rendre(S.modele, S.o, 2).then(function (c) { return new Promise(function (ok) { c.toBlob(function (b) { ok([c, b]); }, 'image/jpeg', .93); }); }).then(function (r) {
      fini(); G.etape('0g-outil-' + S.outil + '-image'); if (S.o.n1) G.brouillon({ name1: S.o.n1, name2: S.o.n2 });
      var u = URL.createObjectURL(r[1]), f = new File([r[1]], x.fichier, { type: 'image/jpeg' }), part = navigator.canShare && navigator.canShare({ files: [f] }) && tactile;
      var q = creer('<dialog class="g-fin" aria-label="' + x.titre + '"><button class="g-fin-x" type="button" aria-label="Fermer">×</button><img src="' + u + '" alt="' + x.titre + '" width="' + W + '" height="' + H + '"><div class="g-fin-t"><p class="h">' + x.titre + '</p>'
        + (part ? '<button class="g-btn" type="button" data-a="partage">Envoyer ou enregistrer <span aria-hidden="true">→</span></button>' : '')
        + '<div class="g-fin-b"><a class="' + (part ? 'g-btn2' : 'g-btn') + '" href="' + u + '" download="' + x.fichier + '" data-a="telecharge">Télécharger' + (part ? '' : ' <span aria-hidden="true">↓</span>') + '</a>' + (window.print ? '<button class="g-btn2" type="button" data-a="imprime">Imprimer</button>' : '') + '</div>'
        + '<p class="g-note">' + (tactile ? 'Un appui long sur l’image l’enregistre aussi. ' : '') + (x.pliee ? 'À l’impression : une feuille A4 à plier en deux, blanche à l’intérieur.' : 'À l’impression : une feuille A4, à encadrer.') + '</p>'
        + '<div class="g-fin-s"><p><strong>Et l’intérieur du magazine&nbsp;?</strong> Votre rencontre, vos photos, vos voyages, une lettre&nbsp;: 24 à 50 pages composées pour vous deux, puis imprimées.</p><a class="g-btn2" href="/#app">Composer notre magazine</a></div></div></dialog>');
      d.body.appendChild(q); if (q.showModal) q.showModal(); else q.setAttribute('open', '');
      var ferme = function () { if (q.close && q.open) q.close(); q.remove(); if (papier) { papier.remove(); papier = null; } setTimeout(function () { URL.revokeObjectURL(u); }, 60000); };
      q.addEventListener('close', ferme); q.addEventListener('click', function (e) {
        var a = e.target.closest('[data-a]'), n = a && a.getAttribute('data-a');
        if (e.target === q || e.target.closest('.g-fin-x')) return ferme();
        if (n) G.etape('0g-outil-' + S.outil + '-' + n);
        if (n === 'partage') navigator.share({ files: [f] }).catch(function () {});
        if (n === 'imprime') imprimer(r[0], x.pliee);
        if (e.target.closest('a[href="/#app"]')) G.etape('0g-outil-vers-creation');
      });
    }).catch(fini);
  }
  // Feuille A4 en hauteur, réglage par défaut de tous les navigateurs. Carte pliée : le dos en haut, la carte en bas, tournés d'un quart de tour (le pli est au milieu)
  var papier = null;
  function imprimer(c, pliee) {
    var l = 1654, t = toile(1, l, 2339), x = t.x; x.fillStyle = '#fff'; x.fillRect(0, 0, l, 2339); x.imageSmoothingQuality = 'high';
    if (pliee) { x.save(); x.translate(l, 1169.5); x.rotate(Math.PI / 2); x.drawImage(c, 0, 0, 1169.5, l); x.restore(); x.save(); x.translate(l, 0); x.rotate(Math.PI / 2); caps(x, 'Carte faite sur noustalgie.fr', 584, 1570, 17, 4, 'center', '#8d867e', 500); x.restore(); }
    else x.drawImage(c, 0, 0, l, 2339);
    if (papier) papier.remove();
    papier = creer('<div class="g-papier"><style>@media print{@page{size:A4 portrait;margin:0}body>*:not(.g-papier){display:none!important}.g-papier{display:block!important}}</style><img alt="" src="' + t.c.toDataURL('image/jpeg', .92) + '"></div>');
    d.body.appendChild(papier); var i = papier.querySelector('img'); (i.decode ? i.decode() : Promise.resolve()).catch(function () {}).then(function () { window.print(); });
  }

  /* ── Outil 1 : la carte ── */
  function carte(hote) {
    var S = { outil: 'carte', modele: hote.getAttribute('data-modele') || 'coeur', o: { cadre: { z: 1 }, date: 'février 2027', titres: TITRES[4] } }, noms = JSON.parse(hote.getAttribute('data-noms')), libre = {}, ex = {};
    hote.innerHTML = '<div class="g-at-v"><canvas role="img" aria-label="Aperçu de votre carte"></canvas></div><div class="g-at-c"><div class="g-at-m" role="group" aria-label="Choisir un modèle">'
      + Object.keys(noms).map(function (m) { return '<button type="button" data-m="' + m + '" title="' + esc(noms[m]) + '"><img src="/img/cartes/mini-' + m + '.webp" alt="' + esc(noms[m]) + '" width="120" height="170" loading="lazy"></button>'; }).join('') + '</div></div>';
    var cv = hote.querySelector('canvas'), c = hote.querySelector('.g-at-c'), dessine = apercu(cv, S), maj = function () { dessine(); G.etape('0g-outil-carte'); };
    var t = creer('<label class="g-at-l">Votre message<textarea rows="3" maxlength="140"></textarea></label>'), z = t.querySelector('textarea'), autre = creer('<button type="button" class="g-lien">Proposer un autre texte</button>');
    var p = champPhoto(S, maj, 'Mettre notre photo'), b = creer('<button type="button" class="g-btn">Voir ma carte <span aria-hidden="true">→</span></button>');
    [champNoms(S, maj), t, autre, p, b].forEach(function (e) { c.appendChild(e); });
    function choisir(m, vite) {
      S.modele = m; var K = M[m], cle = K.court ? 'court' : 'long'; S.cle = cle;
      hote.querySelectorAll('[data-m]').forEach(function (e) { e.setAttribute('aria-pressed', e.getAttribute('data-m') === m); });
      z.maxLength = K.court || 140; z.rows = K.court ? 1 : 3; z.value = libre[cle] != null ? libre[cle] : textes()[0]; S.o.texte = z.value; p.hidden = !K.photo;
      if (K.photo && !S.photo) { S.o.photo = ex[m]; if (!ex[m]) image(m === 'photo' ? '/img/exemple/photo-mains.jpg' : '/img/exemple/couverture-640.webp').then(function (i) { ex[m] = i; if (S.modele === m && !S.photo) { S.o.photo = i; dessine(); } }, function () {}); }
      if (vite) dessine(); else maj();
    }
    function textes() { return M[S.modele].idees || ['Joyeuse Saint-Valentin', 'Édition spéciale 14 février', 'Encore meilleurs qu’hier']; }
    z.addEventListener('input', function () { libre[S.cle] = z.value; S.o.texte = z.value; maj(); });
    autre.addEventListener('click', function () { var L = textes(), i = (L.indexOf(z.value) + 1) % L.length; delete libre[S.cle]; z.value = S.o.texte = L[i]; maj(); });
    hote.querySelector('.g-at-m').addEventListener('click', function (e) { var x = e.target.closest('[data-m]'); if (x) choisir(x.getAttribute('data-m')); });
    b.addEventListener('click', function () { finir(S, { bouton: b, titre: 'Votre carte est prête', fichier: 'carte-saint-valentin.jpg', pliee: true }); });
    window.Atelier.texte = function (t) { libre[S.cle] = t; if (z.maxLength < t.length) z.maxLength = t.length; z.value = S.o.texte = t; maj(); hote.scrollIntoView({ behavior: 'smooth' }); };   // « Le mettre sur ma carte » (guides.js)
    var ancre = function () { var m = location.hash.replace('#carte-', ''); if (noms[m]) { choisir(m); hote.scrollIntoView(); } };
    window.addEventListener('hashchange', ancre); choisir(S.modele, true); ancre();
  }

  /* ── Outil 2 : la couverture de magazine ── */
  var TITRES = [
    [['Interview exclusive', 'Les coulisses de leur rencontre'], ['5 raisons de s’aimer', 'et bien plus encore'], ['Leurs adresses, leur playlist', 'ils vous disent tout']],
    [['Enquête', 'Qui a fini le dernier yaourt ?'], ['Dossier', 'Une soirée entière à choisir un film'], ['Voyages', 'Leurs plus belles erreurs de GPS']],
    [['Exclusif', 'Ils ont monté un meuble sans se fâcher'], ['Cuisine', 'La recette de pâtes enfin dévoilée'], ['Sport', 'Canapé : un duo imbattable']],
    [['Grand format', 'Leur rencontre, minute par minute'], ['Test', 'Qui est le plus têtu des deux ?'], ['Playlist', 'Les dix chansons de la voiture']],
    [['Saint-Valentin', 'Le programme secret du 14 février'], ['Mode', 'Le pull que tout le monde se vole'], ['Météo', 'Grand soleil sur ce couple']]
  ];
  function couverture(hote) {
    var S = { outil: 'couverture', modele: 'couverture', o: { cadre: { z: 1 }, texte: 'Toutes nos premières fois', mast: 'Nous', titres: TITRES[0], style: '' } }, n = 0;
    hote.innerHTML = '<div class="g-at-v"><canvas role="img" aria-label="Aperçu de votre couverture de magazine"></canvas></div><div class="g-at-c"></div>';
    var c = hote.querySelector('.g-at-c'), dessine = apercu(hote.querySelector('canvas'), S), maj = function () { dessine(); G.etape('0g-outil-couverture'); };
    var champ = function (l, v, max, f) { var e = creer('<label class="g-at-l">' + l + '<input type="text" maxlength="' + max + '" autocomplete="off" value="' + esc(v) + '"></label>'), i = e.querySelector('input'); i.addEventListener('input', function () { f(i.value); maj(); }); return e; };
    var st = creer('<div class="g-at-s" role="group" aria-label="Style"><button type="button" data-s="" aria-pressed="true">Magazine</button><button type="button" data-s="annees70" aria-pressed="false">Années 70</button></div>');
    st.addEventListener('click', function (e) { var x = e.target.closest('button'); if (!x) return; S.o.style = x.getAttribute('data-s'); st.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); maj(); });
    var texte = function (k) { return k[0] + ' : ' + k[1]; }, coupe = function (s) { var i = s.search(/\s*:/); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i).replace(/^\s*:\s*/, '')]; };
    var tt = creer('<fieldset class="g-at-k"><legend>Vos trois gros titres</legend></fieldset>'), I = S.o.titres.map(function (k, i) {
      var e = creer('<input type="text" maxlength="80" autocomplete="off" aria-label="Titre ' + (i + 1) + '">'); e.value = texte(k); tt.appendChild(e);
      e.addEventListener('input', function () { S.o.titres = I.map(function (y) { return coupe(y.value); }); maj(); }); return e;
    });
    var autre = creer('<button type="button" class="g-lien">Proposer d’autres titres</button>'); tt.appendChild(autre);
    autre.addEventListener('click', function () { n = (n + 1) % TITRES.length; S.o.titres = TITRES[n]; I.forEach(function (e, i) { e.value = texte(TITRES[n][i]); }); maj(); });
    var b = creer('<button type="button" class="g-btn">Voir ma couverture <span aria-hidden="true">→</span></button>');
    [champPhoto(S, maj, 'Mettre notre photo'), st, champNoms(S, maj), champ('Nom du magazine', 'Nous', 14, function (v) { S.o.mast = v || 'Nous'; }), champ('La phrase au-dessus des prénoms', S.o.texte, 48, function (v) { S.o.texte = v; }), tt, b].forEach(function (e) { c.appendChild(e); });
    b.addEventListener('click', function () { finir(S, { bouton: b, titre: 'Votre couverture est prête', fichier: 'couverture-magazine.jpg' }); });
    dessine(); image('/img/exemple/couverture-640.webp').then(function (i) { if (!S.photo) { S.o.photo = i; dessine(); } }, function () {});
  }

  /* ── Outil 3 : la compatibilité des prénoms ── */
  var AVIS = [
    [90, 'On ne vous présente plus', 'Le calcul s’incline. Gardez quand même un peu de mystère pour le dessert.'],
    [75, 'Très bon signe', 'Vous finissez sans doute les phrases l’un de l’autre. Ou les frites.'],
    [60, 'Ça, c’est solide', 'Assez de points communs pour partir en week-end, assez de différences pour en parler au retour.'],
    [45, 'Moitié-moitié', 'L’un aime la fenêtre ouverte, l’autre non. On appelle ça un équilibre.'],
    [30, 'Le calcul fait le difficile', 'Il ne vous a jamais vus rire ensemble. Essayez avec vos surnoms.'],
    [0, 'Le calcul n’y connaît rien', 'Les lettres ne savent pas comment vous vous regardez. Deuxième essai avec les noms de famille : tout le monde triche.']
  ];
  function prenoms(hote) {
    var f = hote.querySelector('form'), r = hote.querySelector('.g-res'), S = { outil: 'prenoms', modele: 'couverture', o: { cadre: { z: 1 }, mast: 'Nous' } }, dessine;
    try { var q = JSON.parse(localStorage.getItem('noustalgie_draft') || '{}'); if (q.savedAt && Date.now() - q.savedAt < 6048e5) { f.a.value = q.name1 || ''; f.b.value = q.name2 || ''; } } catch (e) {}
    var maj = function (s) { s = s.trim(); return s.charAt(0).toLocaleUpperCase() + s.slice(1); };
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var a = maj(f.a.value), b = maj(f.b.value), vide = !a ? f.a : !b ? f.b : null; if (vide) { vide.focus(); return; }
      if (d.activeElement) d.activeElement.blur();
      var x = calcul(a, b), y = calcul(b, a), s = Math.round((x.score + y.score) / 2), v = AVIS.filter(function (k) { return s >= k[0]; })[0];
      S.o.n1 = a; S.o.n2 = b; S.o.score = s; S.o.texte = v[1];
      S.o.titres = [['Le calcul', a + ' aime ' + b + ' à ' + x.score + ' %'], [x.score === y.score ? 'La preuve' : 'La surprise', b + ' aime ' + a + ' à ' + y.score + ' %'], ['Leur défi', 'Se mettre d’accord sur un film avant minuit']];
      var pyr = function (c, g, h2) { return '<div class="g-pyr"><p><strong>' + esc(g) + ' aime ' + esc(h2) + '</strong></p><p class="l">' + c.lettres.map(function (k) { return '<span>' + esc(k[0]) + '<b>' + k[1] + '</b></span>'; }).join('') + '</p>' + c.etapes.slice(1).map(function (z) { return '<p>' + z.split('').join(' ') + '</p>'; }).join('') + '<p class="t">' + c.score + ' %</p></div>'; };
      r.innerHTML = '<div class="g-res-t"><p class="n">' + s + ' %</p><p class="h">' + v[1] + '</p><p>' + v[2] + '</p><p class="d">' + esc(a) + ' aime ' + esc(b) + ' à <strong>' + x.score + ' %</strong>, ' + esc(b) + ' aime ' + esc(a) + ' à <strong>' + y.score + ' %</strong>.</p></div>'
        + '<div class="g-at-v"><canvas role="img" aria-label="' + s + ' % de compatibilité, en couverture de votre magazine"></canvas></div>'
        + '<div class="g-res-b"><button type="button" class="g-btn">Partager le résultat <span aria-hidden="true">→</span></button></div>'
        + '<details><summary>Voir le calcul</summary><div class="g-pyrs">' + pyr(x, a, b) + pyr(y, b, a) + '</div></details>';
      dessine = apercu(r.querySelector('canvas'), S); dessine(); r.querySelector('.g-res-b').appendChild(champPhoto(S, dessine, 'Mettre notre photo'));
      if (!S.o.photo) image('/img/exemple/couverture-640.webp').then(function (i) { if (!S.photo) { S.o.photo = i; dessine(); } }, function () {});
      r.querySelector('.g-btn').addEventListener('click', function () { finir(S, { bouton: this, titre: 'Votre score en couverture', fichier: 'compatibilite-prenoms.jpg' }); });
      G.etape('0g-outil-prenoms'); G.brouillon({ name1: a, name2: b });
      if (r.getBoundingClientRect().top > innerHeight * .6) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  /* ── Outil 4 : les signes astrologiques. Les 78 textes sont dans la page (<details id="belier-taureau">) : l'outil les lit, il ne les répète pas ── */
  // Entrée du Soleil dans un signe, à un quart d'heure près : sa longitude (formules de Meeus) atteint un multiple de 30°
  function longitude(t) {
    var T = (t / 864e5 + 2440587.5 - 2451545) / 36525, r = Math.PI / 180, m = (357.52911 + 35999.05029 * T) * r;
    var l = (280.46646 + 36000.76983 * T + .0003032 * T * T + (1.914602 - .004817 * T) * Math.sin(m) + .019993 * Math.sin(2 * m) + .000289 * Math.sin(3 * m) - .00569 - .00478 * Math.sin((125.04 - 1934.136 * T) * r)) % 360; return (l + 360) % 360;
  }
  function signes(hote) {
    var f = hote.querySelector('form'), r = hote.querySelector('.g-res'), S = { outil: 'signes', modele: 'couverture', o: { cadre: { z: 1 }, mast: 'Nous' } }, L = [].slice.call(f.a.options, 1), dessine, ph, maj = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    function voir() {
      var i = f.a.selectedIndex - 1, j = f.b.selectedIndex - 1, k = d.getElementById(L[Math.min(i, j)].value + '-' + L[Math.max(i, j)].value), t = k.querySelectorAll('p'), a = L[i].dataset, b = L[j].dataset;
      S.o.n1 = a.n; S.o.n2 = b.n; S.o.score = +k.dataset.n; S.o.texte = maj(k.dataset.l);
      S.o.titres = [['Leur photo', maj(t[1].querySelector('span').textContent)], ['Leurs « je t’aime »', '« ' + a.dit + ' »' + (i === j ? '' : ' « ' + b.dit + ' »')], ['Le verdict', 'Les astres proposent, le couple dispose']];
      r.innerHTML = '<div class="g-res-t"><p class="n">' + S.o.score + ' %</p><p class="h">' + a.n + ' et ' + b.n + ', ' + k.dataset.l + '</p><p>' + t[0].innerHTML + '</p><p class="d">' + t[1].innerHTML + '</p></div>'
        + '<div class="g-at-v"><canvas role="img" aria-label="' + a.n + ' et ' + b.n + ', ' + S.o.score + ' %, en couverture de magazine"></canvas></div>'
        + '<div class="g-res-b"><button type="button" class="g-btn">Partager le résultat <span aria-hidden="true">→</span></button></div>';
      dessine = apercu(r.querySelector('canvas'), S); dessine(); r.querySelector('.g-res-b').appendChild(ph = ph || champPhoto(S, function () { dessine(); }, 'Mettre notre photo'));
      if (!S.o.photo) image('/img/exemple/couverture-640.webp').then(function (m) { if (!S.photo) { S.o.photo = m; dessine(); } }, function () {});
      r.querySelector('.g-btn').addEventListener('click', function () { finir(S, { bouton: this, titre: 'Votre duo en couverture', fichier: 'compatibilite-signes.jpg' }); });
      G.etape('0g-outil-signes');
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var vide = !f.a.value ? f.a : !f.b.value ? f.b : null; if (vide) { vide.focus(); return; }
      voir(); if (r.getBoundingClientRect().top > innerHeight * .6) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    f.addEventListener('change', function () { if (r.firstChild) voir(); });
    // Un lien vers un duo l'ouvre
    var ouvrir = function () { var e = d.getElementById(location.hash.slice(1)); if (e && e.tagName === 'DETAILS') { e.open = true; e.scrollIntoView({ block: 'center' }); } };
    window.addEventListener('hashchange', ouvrir); ouvrir();
    // Né entre deux signes : le jour et l'heure du changement, cette année-là. Le jour civil de Paris tient dans [minuit UTC − 2 h, minuit UTC + 24 h]
    var n = d.querySelector('[data-naissance]'), z = d.querySelector('[data-signe]');
    n.addEventListener('change', function () {
      var t = Date.parse(n.value), u = t - 72e5, v = t + 864e5, signe = function (k) { return L[Math.floor(longitude(k) / 30)].dataset.n; }, x, y, m, jour;
      if (!(t > -22e11 && t < Date.now())) { z.textContent = ''; return; }
      x = signe(u); y = signe(v); if (x !== y) while (v - u > 6e4) { m = (u + v) / 2; if (signe(m) === x) u = m; else v = m; }
      v = new Date(Math.round(v / 9e5) * 9e5); jour = v.toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });   // AAAA-MM-JJ
      z.innerHTML = x === y || jour !== n.value ? '<strong>' + (jour > n.value ? x : y) + '</strong>, toute la journée : le Soleil n’a pas changé de signe ce jour-là.'
        : 'Ce jour-là, le Soleil a changé de signe vers <strong>' + v.toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: 'numeric', minute: '2-digit' }).replace(':', '\u00a0h\u00a0') + '</strong> (heure de Paris). Naissance avant cette heure : <strong>' + x + '</strong>. Après : <strong>' + y + '</strong>.';
      G.etape('0g-outil-signes-date');
    });
  }
  d.querySelectorAll('[data-atelier]').forEach(function (e) { ({ carte: carte, couverture: couverture, prenoms: prenoms, signes: signes })[e.getAttribute('data-atelier')](e); });
})();
