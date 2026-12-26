# Carte de public/index.html

Générée automatiquement (11218 lignes). Ouvrir une zone : Read avec offset = numéro de ligne.

## Blocs

- lignes 3-3 : <script> (0 Ko)
- lignes 22-33 : <script type="application/ld+json"> (0 Ko)
- lignes 34-34 : <script type="application/ld+json"> (17 Ko)
- lignes 37-48 : <script> (1 Ko)
- lignes 49-1789 : <style> (152 Ko)
- lignes 1790-1863 : <script type="application/ld+json"> (2 Ko)
- lignes 1864-1975 : <script type="application/ld+json"> (7 Ko)
- lignes 2616-4792 : <script> (197 Ko)
- lignes 4793-7498 : <script> (282 Ko)
- lignes 7499-11175 : <script> (335 Ko)
- lignes 11176-11215 : <script> (3 Ko)

## Couches CSS et sections de script (commentaires « ═══ »)

  538  ÉDITEUR : fond noir cohérent sur TOUT le panneau
  680  FORCE FINALE : champs texte éditeur toujours sombres
  690  PANNEAUX EDITEUR : fond noir uniforme
  726  v1.1 — accessibilité & confort
  733  Noustalgie v2 — éditeur d'album
  835  v2.2 — édition au doigt
  863  v3.3 — album : lien, format, photos, glisser-déposer, suivi
  891  v2.2 — système de design du site
  941  v2.3 — boutons pilule
  950  v2.3 — galerie de vraies pages
  965  v2.3 — garanties
  971  v2.3 — tarifs actionnables
  975  v2.3 — barre d'action mobile
  988  v2.4 — hero : couverture du livre fermé
  996  v2.4 — lisibilité : textes secondaires contrastés (≥ 4,5:1)
 1015  v2.5 — sélecteur de langue
 1025  v2.5 — pages d'information
 1067  v2.6 — « Comment ça marche »
 1099  v2.7 — « Comment ça marche » en frise éditoriale
 1119  v3 — indications sous les questions
 1120  v4 — livre 3D
 1144  v4 — tarifs : épaisseur réelle
 1148  v4 — aperçu en direct
 1159  v4 — photos
 1169  v4 — génération vivante
 1179  v4 — récapitulatif de commande
 1187  v4 — étapes
 1195  v4 — apparition au défilement et page tournée
 1205  v4.3 — suggestions d'adresse
 1219  v4.5 — message d'import
 1229  v4.7 — correctifs téléphone
 1245  v4.8 — édition évidente
 1264  v5.2 — photos non transmises par l'iPhone
 1275  v5.4 — lisibilité
 1280  v5.5 — finitions demandées
 1306  v6 · Direction artistique « Taste Skill » (refonte en mode préservation)
 1485  galerie d'accueil : lien vers l'album d'exemple complet
 1579  Fond du site (choix de Gabin) : le couple dans la montagne, flouté dans le fichier même et voilé, fixe derrièr
 5220  Style Magazine : le livre comme un magazine de couple
 5728  Magazine v2 : pages pleine page, photos posées sur des photos, fonds de couleur
 6096  Pages « objets » : nœud de satin, enveloppe, cachet de cire, carte postale
 6269  Magazine v3 : pages pleines d'après les magazines de couple envoyés par Gabin (20 novembre)
 6420  Magazine v4 : les pages des magazines envoyés par Gabin, au plus près (20 novembre, « exactement pareil »)
 7694  1. Import des photos : une version écran + une version impression
 8095  2. Génération : histoire + légendes à partir des photos
 8469  3. Éditeur
 8908  4. Sauvegarde locale (IndexedDB : photos comprises)
 8982  5. Impression : photos en pleine résolution + PDF hébergé
 9430  6. Paiement
10621  1. Livre 3D réutilisable
10750  2. Aperçu en direct pendant la création (ordinateur)
10784  3. Photos : date de prise de vue, couverture, glisser-déposer
10886  4. Génération vivante : leurs photos se posent dans un livre
10913  5. Récapitulatif de commande avec LEUR couverture
11027  6. Finitions : apparition au défilement, page tournée

## HTML : sections et zones clés

 2004  <header>
 2005  <nav class="ed-nav">
 2027  <main id="main" tabindex="-1">
 2029  <section class="ed-hero">
 2039  <div class="nst-demo" id="nstDemo"
 2045  <section class="nst-how nst-frise" id="how">
 2059  <section class="nst-70" id="annees70" aria-labelledby="nst70T">
 2082  <section class="ed-price" id="pricing">
 2127  <section class="section app-section" id="app">
 2154  <div class="panel active" id="panel0"
 2240  <div class="panel" id="panel1"
 2286  <div class="panel" id="panel2"
 2312  <div class="panel" id="panel3"
 2313  <div id="nstEd"
 2341  <div class="panel" id="panel4"
 2343  <div id="payForm"
 2424  <section class="ed-faq-section" id="faq">
 2484  <footer>
 2595  <div class="legal-overlay" id="legalOverlay"
 2601  <div class="modal-bg" id="msgModal"

## Dictionnaires de langue (LANGS)

 2621  LANGS.fr
 2709  LANGS.en
 2797  LANGS.de
 2885  LANGS.es
 2973  LANGS.pt

## Fonctions

   43  nstLoadLib
 3065  toggleLangMenu
 3066  pickLang
 3068  setLang
 3110  highlightPal
 3130  selectPricing
 3145  onSlider
 3158  onInAppSlider
 3181  animNum
 3187  toggleCmp
 3206  saveDraft
 3225  restoreDraft
 3232  set
 3240  clearDraft
 3264  goTab
 3303  edPickPrice
 3309  toggleFaq
 3310  startApp
 3315  addPhotosFromEditor
 3348  ensureConvertible
 3366  detectFocalY
 3386  showUploadLoader
 3398  hideUploadLoader
 3402  addPhotos
 3410  processBatch
 3447  getMinPhotos
 3451  renderPhotos
 3467  removePhoto
 3473  openMsgModal
 3474  closeMsgModal
 3475  saveMsgModal
 3480  selStyle
 3485  log
 3495  setProgress
 3506  api
 3536  runGeneration
 3768  renderBookPreview
 3778  pg
 3785  _take
 3796  pickIdx
 3802  ph
 3803  imgT
 3812  img
 3821  wantTall
 3822  wantSquare
 3823  wantWide
 4228  avRender
 4265  reapplyTexts
 4266  avBuildThumbs
 4279  avNext
 4280  avPrev
 4287  toggleEditor
 4288  edTab
 4289  refreshEditor
 4290  refreshTextFields
 4318  estRows
 4327  liveText
 4340  setActiveSlot
 4341  edSelectPhoto
 4342  updateFilter
 4343  updateCrop
 4344  updateZoom
 4345  toggleBW
 4346  applySlotEditsToDOM
 4350  saveTextStyle
 4351  updateTextStyle
 4352  toggleTextStyle
 4353  setTextSize
 4363  applyTextStylesToDOM
 4364  edSelectLayout
 4365  applyEdit
 4366  applyLayoutOverride
 4367  applyTextLive
 4368  resetEdit
 4372  initCropGestures
 4376  editorOpen
 4377  curSlot
 4385  snapshotPage
 4386  undoEdit
 4388  openFullPreview
 4395  base64ToBlob
 4407  fetchWithTimeout
 4422  processPayment
 4521  generateAlbumPDF
 4528  compressPhotoForPdf
 4592  generateAlbumPDF_UNUSED
 4659  applyPromo
 4681  selectFormat
 4703  updateFormatPrices
 4717  generateFinalPDF
 4734  addPage
 4760  openLegal
 4761  closeLegal
 4811  clamp
 4857  curLang
 4864  themeKey
 4865  theme
 4869  pageTheme
 4878  photos
 4889  ppiDe
 4894  printSrc
 4908  faceSpan
 4911  autoPos
 4916  fit
 4919  L
 4942  cropCost
 4957  slot
 4999  joli
 5022  coeur
 5025  tx
 5032  fit
 5039  haut
 5047  editoFit
 5049  haut
 5057  orientOf
 5224  MT
 5226  mix
 5237  MONTHS
 5241  svgHeart
 5242  svgHeartLine
 5243  svgCurl
 5244  tape
 5246  polaroid
 5253  barcode
 5262  heartMap
 5274  wordGrid
 5276  rnd
 5302  folio
 5308  edToc
 5309  edNames
 5320  col
 5327  col3
 5436  ic
 5501  mark
 5734  mixc
 5735  rgba
 5740  VEIL
 5742  ratioOf
 5743  boxFor
 5745  polaDims
 5746  pola
 5755  booth
 5764  motif
 5771  MOS3
 5773  MOS4
 5776  sticker
 5783  txh
 5790  cadreOr
 5798  plaque
 5807  rond
 5949  row
 5967  cell
 5995  stat
 6035  laurel
 6051  sun
 6052  cloud
 6053  heart
 6103  noeud
 6122  cachetCoeur
 6124  heart
 6140  objImg
 6142  cachet
 6158  envDos
 6166  envFace
 6175  timbre
 6185  tampon
 6198  haut
 6290  star4
 6291  heartHand
 6294  fillPh
 6321  petit
 6356  btn
 6401  item
 6404  card
 6459  dixItem
 6466  flat
 6468  fenetre
 6469  sparkle
 6552  ico
 6633  Y
 6683  row
 6710  fmtCoord
 6714  k3Line
 6721  yearPhotos
 6731  parseMeet
 6742  kmBetween
 6747  villesT
 6754  planMagazine
 6821  st
 6835  singles
 6884  again
 6885  freshOr
 6886  pick
 6891  mk
 6902  meetTxt
 6911  L
 7083  renderPage
 7112  tierOf
 7113  photoPageCount
 7114  minPhotos
 7117  distribute
 7133  pickLayout
 7153  magA
 7160  pickMag
 7165  VA
 7175  chooseLayout
 7188  mkPage
 7192  plan
 7228  tag
 7231  takePhoto
 7302  pairOf
 7304  magAlbum
 7305  relayout
 7311  makeSpread
 7329  unmakeSpread
 7345  syncSpread
 7353  fixSpreads
 7393  loadDetector
 7398  go
 7408  loadImg
 7412  saliency
 7439  subjectFromFaces
 7448  analyze
 7474  analyzeAll
 7667  t
 7688  lang
 7689  nPagesSel
 7690  promo
 7695  loadImage
 7697  toJpeg
 7726  was
 7749  pickerBack
 7767  showPickHelp
 7776  close
 7798  within
 7802  heicEnJpeg
 7815  tailleDe
 7820  largeurPour
 7821  decodeFile
 7853  hdBlob
 7863  importFile
 7884  toast
 7903  geom
 7908  prepThumb
 7917  prepEcran
 7922  prepHd
 7930  hdFond
 7947  dropPhoto
 7953  tile
 7962  pump
 7992  pump2
 8010  pump3
 8030  addPhotos
 8063  renderPhotos
 8076  drawUp36
 8101  browserTag
 8102  callAI
 8130  thumb
 8132  coupleInfo
 8148  mqParts
 8153  magAnswers
 8172  fetchCarte
 8182  fetchVilles
 8204  sansCliches
 8211  storyPrompt
 8256  magFacts
 8266  magazinePrompt
 8290  cleanMag
 8291  s
 8304  captionPhotos
 8331  defaultStory
 8368  runGeneration
 8390  pretes
 8393  maj
 8415  direAnalyse
 8459  showIssue
 8472  isWide
 8473  snap
 8475  H
 8476  commit
 8477  restore
 8478  undo
 8479  redo
 8480  updUndo
 8486  twoUp
 8487  visible
 8495  mountPage
 8500  scaleHost
 8509  drawStage
 8523  drawThumb
 8527  drawStrip
 8534  markStrip
 8540  drawThemes
 8545  revealStage
 8551  drawAll
 8552  refreshPage
 8554  afterSlotEdit
 8561  go
 8562  step
 8567  highlightSel
 8577  BG_SWATCHES
 8578  hsl
 8586  drawTools
 8644  rewrite
 8662  swapPhoto
 8671  movePage
 8681  bindEditor
 8858  openReader
 8862  duo
 8863  last
 8865  draw
 8873  close
 8874  next
 8875  prev
 8892  renderBookPreview
 8910  idb
 8911  idbSet
 8912  idbGet
 8913  idbDel
 8914  saveLocal
 8920  offerResume
 8957  proposerMagazine
 8987  lisible
 8995  hdCopie
 9000  photoAEnvoyer
 9020  dataUrlToBlob
 9024  relais
 9040  uploadPhotos
 9043  todo
 9051  worker
 9083  nstBake
 9242  docHtml
 9252  A4
 9254  paFmt
 9256  printHtml
 9257  innerHtml
 9259  spineStyle
 9263  spineText
 9264  defaultSpine
 9265  coverHtml
 9281  paInnerHtml
 9291  paSheet
 9299  paCoverHtml
 9309  optSlot
 9315  afficheHtml
 9323  cadreHtml
 9327  aimantHtml
 9328  generateAlbumPDF
 9346  gen
 9354  doc
 9355  tries
 9369  go
 9375  morceaux
 9382  un
 9442  processPayment
 9447  vers
 9507  goTab
 9535  lang
 9545  img
 9570  stop
 9601  upd
 9629  apply
 9648  T
 9649  nm
 9650  renderQuiz
 9656  mark
 9662  save
 9709  mail
 9876  backLbl
 9881  toc
 9888  show
 9895  openLegal
 9903  hideLegal
 9904  closeLegal
 9932  cur
 9941  paint
 9966  lang
 9971  applyUI
 9978  setLang
10004  syncStory
10040  ensureStoryFor
10056  recompose
10070  ecranPret
10075  addInput
10109  removePhoto
10126  selectPricing
10178  fixTexts
10211  saveLink
10212  q
10250  fermer
10270  openFromLink
10280  set
10298  trHide
10300  trackOverlay
10308  close
10347  ouvrir
10377  ekLabel
10390  drawEbar
10415  coach
10421  done
10427  goTab
10436  draw
10467  payLabel
10514  optTotal
10516  drawOpts
10544  fillOptImgs
10557  pickOptPhoto
10580  selectFormat
10589  highlightPal
10594  setLang
10609  lang
10622  spineColors
10649  sampleCover
10668  auto
10669  build
10676  name
10692  words
10699  apply
10717  prixLivres
10733  build
10743  nst70
10763  names
10764  renderLive
10777  flowMode
10786  exifDate
10796  readAscii
10797  scan
10814  addPhotos
10823  remap
10824  applyOrder
10837  movePhoto
10840  sortByDate
10849  renderPhotosPlus
10888  startGenAnim
10900  tick
10908  stopGenAnim
10911  runGeneration
10916  noel
10922  svAvant
10929  fill
10936  fill
10939  renderSummary
10952  syncPrice
10976  drawFmt
10984  palPrix
10989  fmtUI
11014  cadeauLien
11023  goTab
11045  setLang
11062  lang
11093  applyText
11102  fromFrance
11110  fromOSM
11129  close
11130  render
11138  pick
11146  search
11191  etape

## api/

- api/_fn/album.js (129 lignes) api/album.js — « Recevoir le lien de mon album »
- api/_fn/alerte.js (34 lignes) /api/tools?fn=alerte — un client bloqué au moment de payer : email à Gabin avec l'erreur exacte et le contexte
- api/_fn/cadeau.js (90 lignes) /api/tools?fn=cadeau — cartes cadeaux (api/_lib/cadeau.js)
- api/_fn/cancel.js (28 lignes) 
- api/_fn/carte.js (239 lignes) /api/carte?q=Lille : plan du lieu de rencontre pour la page « Là où tout a commencé ».
- api/_fn/indexnow.js (24 lignes) /api/indexnow (cron Vercel quotidien, cf. vercel.json) : signale à IndexNow (Bing, qui sert à ChatGPT Search e
- api/_fn/order.js (47 lignes) Détails d'une commande pour la page de confirmation (lecture seule, délai maximum 6 s)
- api/_fn/photo.js (40 lignes) /api/tools?fn=photo — secours de l'envoi des photos en haute définition (3e essai de uploadPhotos, index.html)
- api/_fn/printapi-hook.js (78 lignes) api/printapi-hook.js — Print API prévient d'un changement de statut (corps : orderId=…).
- api/_fn/promo.js (19 lignes) api/promo.js — vérifie un code promo (codes dans la variable Vercel PROMO_CODES)
- api/_fn/recommande.js (66 lignes) /api/tools?fn=recommande&jeton=…&session=cs_live_…&contenu=URL[&couverture=URL][&essai=1]
- api/_fn/sante.js (106 lignes) /api/sante?jeton=…&pays=FR,BE : contrôle de l'imprimeur sans rien commander (clés Print API, prix d'achat, liv
- api/_fn/sign-upload.js (22 lignes) api/sign-upload.js — autorise le navigateur à envoyer UNE photo en pleine résolution
- api/_fn/spine.js (38 lignes) api/spine.js — largeur de tranche du livre, fournie par Prodigi (dépend du nombre de pages et de l'atelier)
- api/_fn/track.js (60 lignes) api/track.js — « Suivre ma commande » : numéro NOUST-… + email de la commande
- api/_lib/blob.js (53 lignes) api/_lib/blob.js — Vercel Blob : stockage des PDF d'impression trop lourds pour Cloudinary (10 Mo au plus en f
- api/_lib/cadeau.js (75 lignes) api/_lib/cadeau.js — cartes cadeaux (49,99 €, soit un livre imprimé de 36 pages livré)
- api/_lib/cloudinary.js (43 lignes) api/_lib/cloudinary.js — signature et upload serveur (pas une route)
- api/_lib/printapi.js (67 lignes) api/_lib/printapi.js — imprimeur Print API (Groningue, Pays-Bas) : jeton OAuth, commandes, lecture d'une comma
- api/_lib/promo.js (94 lignes) api/_lib/promo.js — codes promo lus depuis la variable Vercel PROMO_CODES
- api/_lib/security.js (59 lignes) api/_lib/security.js — utilitaires partagés (pas une route : préfixe _)
- api/chat.js (89 lignes) api/chat.js — proxy OpenAI VERROUILLÉ
- api/cleanup.js (72 lignes) api/cleanup.js — Nettoyage RGPD quotidien (cron Vercel, cf. vercel.json)
- api/create-checkout.js (192 lignes) api/create-checkout.js — création de la session Stripe
- api/generate-pdf.js (186 lignes) api/generate-pdf.js — HTML de l'album → PDF 21×21 cm (ou A4 portrait 21×29,7 cm) via PDFShift
- api/prodigi-webhook.js (88 lignes) api/prodigi-webhook.js — callbacks Prodigi (expédition → email de suivi au client)
- api/tools.js (31 lignes) api/tools.js — petites routes regroupées en une seule fonction
- api/webhook.js (415 lignes) api/webhook.js — Webhook Stripe : déclenché à chaque paiement réussi,
