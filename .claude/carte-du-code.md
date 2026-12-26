# Carte de public/index.html

Générée automatiquement (11228 lignes). Ouvrir une zone : Read avec offset = numéro de ligne.

## Blocs

- lignes 3-3 : <script> (0 Ko)
- lignes 22-33 : <script type="application/ld+json"> (0 Ko)
- lignes 34-34 : <script type="application/ld+json"> (17 Ko)
- lignes 37-48 : <script> (1 Ko)
- lignes 49-1789 : <style> (152 Ko)
- lignes 1790-1863 : <script type="application/ld+json"> (2 Ko)
- lignes 1864-1975 : <script type="application/ld+json"> (7 Ko)
- lignes 2626-4802 : <script> (197 Ko)
- lignes 4803-7508 : <script> (282 Ko)
- lignes 7509-11185 : <script> (335 Ko)
- lignes 11186-11225 : <script> (3 Ko)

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
 5230  Style Magazine : le livre comme un magazine de couple
 5738  Magazine v2 : pages pleine page, photos posées sur des photos, fonds de couleur
 6106  Pages « objets » : nœud de satin, enveloppe, cachet de cire, carte postale
 6279  Magazine v3 : pages pleines d'après les magazines de couple envoyés par Gabin (20 novembre)
 6430  Magazine v4 : les pages des magazines envoyés par Gabin, au plus près (20 novembre, « exactement pareil »)
 7704  1. Import des photos : une version écran + une version impression
 8105  2. Génération : histoire + légendes à partir des photos
 8479  3. Éditeur
 8918  4. Sauvegarde locale (IndexedDB : photos comprises)
 8992  5. Impression : photos en pleine résolution + PDF hébergé
 9440  6. Paiement
10631  1. Livre 3D réutilisable
10760  2. Aperçu en direct pendant la création (ordinateur)
10794  3. Photos : date de prise de vue, couverture, glisser-déposer
10896  4. Génération vivante : leurs photos se posent dans un livre
10923  5. Récapitulatif de commande avec LEUR couverture
11037  6. Finitions : apparition au défilement, page tournée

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
 2605  <div class="legal-overlay" id="legalOverlay"
 2611  <div class="modal-bg" id="msgModal"

## Dictionnaires de langue (LANGS)

 2631  LANGS.fr
 2719  LANGS.en
 2807  LANGS.de
 2895  LANGS.es
 2983  LANGS.pt

## Fonctions

   43  nstLoadLib
 3075  toggleLangMenu
 3076  pickLang
 3078  setLang
 3120  highlightPal
 3140  selectPricing
 3155  onSlider
 3168  onInAppSlider
 3191  animNum
 3197  toggleCmp
 3216  saveDraft
 3235  restoreDraft
 3242  set
 3250  clearDraft
 3274  goTab
 3313  edPickPrice
 3319  toggleFaq
 3320  startApp
 3325  addPhotosFromEditor
 3358  ensureConvertible
 3376  detectFocalY
 3396  showUploadLoader
 3408  hideUploadLoader
 3412  addPhotos
 3420  processBatch
 3457  getMinPhotos
 3461  renderPhotos
 3477  removePhoto
 3483  openMsgModal
 3484  closeMsgModal
 3485  saveMsgModal
 3490  selStyle
 3495  log
 3505  setProgress
 3516  api
 3546  runGeneration
 3778  renderBookPreview
 3788  pg
 3795  _take
 3806  pickIdx
 3812  ph
 3813  imgT
 3822  img
 3831  wantTall
 3832  wantSquare
 3833  wantWide
 4238  avRender
 4275  reapplyTexts
 4276  avBuildThumbs
 4289  avNext
 4290  avPrev
 4297  toggleEditor
 4298  edTab
 4299  refreshEditor
 4300  refreshTextFields
 4328  estRows
 4337  liveText
 4350  setActiveSlot
 4351  edSelectPhoto
 4352  updateFilter
 4353  updateCrop
 4354  updateZoom
 4355  toggleBW
 4356  applySlotEditsToDOM
 4360  saveTextStyle
 4361  updateTextStyle
 4362  toggleTextStyle
 4363  setTextSize
 4373  applyTextStylesToDOM
 4374  edSelectLayout
 4375  applyEdit
 4376  applyLayoutOverride
 4377  applyTextLive
 4378  resetEdit
 4382  initCropGestures
 4386  editorOpen
 4387  curSlot
 4395  snapshotPage
 4396  undoEdit
 4398  openFullPreview
 4405  base64ToBlob
 4417  fetchWithTimeout
 4432  processPayment
 4531  generateAlbumPDF
 4538  compressPhotoForPdf
 4602  generateAlbumPDF_UNUSED
 4669  applyPromo
 4691  selectFormat
 4713  updateFormatPrices
 4727  generateFinalPDF
 4744  addPage
 4770  openLegal
 4771  closeLegal
 4821  clamp
 4867  curLang
 4874  themeKey
 4875  theme
 4879  pageTheme
 4888  photos
 4899  ppiDe
 4904  printSrc
 4918  faceSpan
 4921  autoPos
 4926  fit
 4929  L
 4952  cropCost
 4967  slot
 5009  joli
 5032  coeur
 5035  tx
 5042  fit
 5049  haut
 5057  editoFit
 5059  haut
 5067  orientOf
 5234  MT
 5236  mix
 5247  MONTHS
 5251  svgHeart
 5252  svgHeartLine
 5253  svgCurl
 5254  tape
 5256  polaroid
 5263  barcode
 5272  heartMap
 5284  wordGrid
 5286  rnd
 5312  folio
 5318  edToc
 5319  edNames
 5330  col
 5337  col3
 5446  ic
 5511  mark
 5744  mixc
 5745  rgba
 5750  VEIL
 5752  ratioOf
 5753  boxFor
 5755  polaDims
 5756  pola
 5765  booth
 5774  motif
 5781  MOS3
 5783  MOS4
 5786  sticker
 5793  txh
 5800  cadreOr
 5808  plaque
 5817  rond
 5959  row
 5977  cell
 6005  stat
 6045  laurel
 6061  sun
 6062  cloud
 6063  heart
 6113  noeud
 6132  cachetCoeur
 6134  heart
 6150  objImg
 6152  cachet
 6168  envDos
 6176  envFace
 6185  timbre
 6195  tampon
 6208  haut
 6300  star4
 6301  heartHand
 6304  fillPh
 6331  petit
 6366  btn
 6411  item
 6414  card
 6469  dixItem
 6476  flat
 6478  fenetre
 6479  sparkle
 6562  ico
 6643  Y
 6693  row
 6720  fmtCoord
 6724  k3Line
 6731  yearPhotos
 6741  parseMeet
 6752  kmBetween
 6757  villesT
 6764  planMagazine
 6831  st
 6845  singles
 6894  again
 6895  freshOr
 6896  pick
 6901  mk
 6912  meetTxt
 6921  L
 7093  renderPage
 7122  tierOf
 7123  photoPageCount
 7124  minPhotos
 7127  distribute
 7143  pickLayout
 7163  magA
 7170  pickMag
 7175  VA
 7185  chooseLayout
 7198  mkPage
 7202  plan
 7238  tag
 7241  takePhoto
 7312  pairOf
 7314  magAlbum
 7315  relayout
 7321  makeSpread
 7339  unmakeSpread
 7355  syncSpread
 7363  fixSpreads
 7403  loadDetector
 7408  go
 7418  loadImg
 7422  saliency
 7449  subjectFromFaces
 7458  analyze
 7484  analyzeAll
 7677  t
 7698  lang
 7699  nPagesSel
 7700  promo
 7705  loadImage
 7707  toJpeg
 7736  was
 7759  pickerBack
 7777  showPickHelp
 7786  close
 7808  within
 7812  heicEnJpeg
 7825  tailleDe
 7830  largeurPour
 7831  decodeFile
 7863  hdBlob
 7873  importFile
 7894  toast
 7913  geom
 7918  prepThumb
 7927  prepEcran
 7932  prepHd
 7940  hdFond
 7957  dropPhoto
 7963  tile
 7972  pump
 8002  pump2
 8020  pump3
 8040  addPhotos
 8073  renderPhotos
 8086  drawUp36
 8111  browserTag
 8112  callAI
 8140  thumb
 8142  coupleInfo
 8158  mqParts
 8163  magAnswers
 8182  fetchCarte
 8192  fetchVilles
 8214  sansCliches
 8221  storyPrompt
 8266  magFacts
 8276  magazinePrompt
 8300  cleanMag
 8301  s
 8314  captionPhotos
 8341  defaultStory
 8378  runGeneration
 8400  pretes
 8403  maj
 8425  direAnalyse
 8469  showIssue
 8482  isWide
 8483  snap
 8485  H
 8486  commit
 8487  restore
 8488  undo
 8489  redo
 8490  updUndo
 8496  twoUp
 8497  visible
 8505  mountPage
 8510  scaleHost
 8519  drawStage
 8533  drawThumb
 8537  drawStrip
 8544  markStrip
 8550  drawThemes
 8555  revealStage
 8561  drawAll
 8562  refreshPage
 8564  afterSlotEdit
 8571  go
 8572  step
 8577  highlightSel
 8587  BG_SWATCHES
 8588  hsl
 8596  drawTools
 8654  rewrite
 8672  swapPhoto
 8681  movePage
 8691  bindEditor
 8868  openReader
 8872  duo
 8873  last
 8875  draw
 8883  close
 8884  next
 8885  prev
 8902  renderBookPreview
 8920  idb
 8921  idbSet
 8922  idbGet
 8923  idbDel
 8924  saveLocal
 8930  offerResume
 8967  proposerMagazine
 8997  lisible
 9005  hdCopie
 9010  photoAEnvoyer
 9030  dataUrlToBlob
 9034  relais
 9050  uploadPhotos
 9053  todo
 9061  worker
 9093  nstBake
 9252  docHtml
 9262  A4
 9264  paFmt
 9266  printHtml
 9267  innerHtml
 9269  spineStyle
 9273  spineText
 9274  defaultSpine
 9275  coverHtml
 9291  paInnerHtml
 9301  paSheet
 9309  paCoverHtml
 9319  optSlot
 9325  afficheHtml
 9333  cadreHtml
 9337  aimantHtml
 9338  generateAlbumPDF
 9356  gen
 9364  doc
 9365  tries
 9379  go
 9385  morceaux
 9392  un
 9452  processPayment
 9457  vers
 9517  goTab
 9545  lang
 9555  img
 9580  stop
 9611  upd
 9639  apply
 9658  T
 9659  nm
 9660  renderQuiz
 9666  mark
 9672  save
 9719  mail
 9886  backLbl
 9891  toc
 9898  show
 9905  openLegal
 9913  hideLegal
 9914  closeLegal
 9942  cur
 9951  paint
 9976  lang
 9981  applyUI
 9988  setLang
10014  syncStory
10050  ensureStoryFor
10066  recompose
10080  ecranPret
10085  addInput
10119  removePhoto
10136  selectPricing
10188  fixTexts
10221  saveLink
10222  q
10260  fermer
10280  openFromLink
10290  set
10308  trHide
10310  trackOverlay
10318  close
10357  ouvrir
10387  ekLabel
10400  drawEbar
10425  coach
10431  done
10437  goTab
10446  draw
10477  payLabel
10524  optTotal
10526  drawOpts
10554  fillOptImgs
10567  pickOptPhoto
10590  selectFormat
10599  highlightPal
10604  setLang
10619  lang
10632  spineColors
10659  sampleCover
10678  auto
10679  build
10686  name
10702  words
10709  apply
10727  prixLivres
10743  build
10753  nst70
10773  names
10774  renderLive
10787  flowMode
10796  exifDate
10806  readAscii
10807  scan
10824  addPhotos
10833  remap
10834  applyOrder
10847  movePhoto
10850  sortByDate
10859  renderPhotosPlus
10898  startGenAnim
10910  tick
10918  stopGenAnim
10921  runGeneration
10926  noel
10932  svAvant
10939  fill
10946  fill
10949  renderSummary
10962  syncPrice
10986  drawFmt
10994  palPrix
10999  fmtUI
11024  cadeauLien
11033  goTab
11055  setLang
11072  lang
11103  applyText
11112  fromFrance
11120  fromOSM
11139  close
11140  render
11148  pick
11156  search
11201  etape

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
