# 🎩 PROJET VITRINE — « LE LONDRES DE SHERLOCK HOLMES » Carte interactive cinématographique
Chef de projet : Agent Arena · Démarré le 17/08/2026

## VISION
La carte littéraire interactive la plus complète jamais réalisée sur le canon holmésien :
tous les lieux londoniens des 4 romans + 56 nouvelles, sourcés par citations exactes
(méthode canon-first), habillage photoréaliste cinématographique « 1895 », et des
interactions ludiques originales (poursuites animées, brouillard de découverte,
quiz de déduction, chasse à Moriarty, annexes 221B et Tamise).

## MACHINE À ÉTATS (une phase = un « CONTINUER » de l'utilisateur)

| Phase | Contenu | Images | Statut |
|---|---|---|---|
| **P0 — SOCLE** | Corpus canon téléchargé (9 vol.) ✔ · extraction brute 226 lieux ✔ · architecture app ✔ · carte Leaflet mode « 1895 » ✔ · 35 lieux majeurs curés avec citations ✔ · panneau latéral, filtres, recherche ✔ · 2 poursuites animées (fiacre STUD + vedette Aurora SIGN) ✔ · 10 visuels héros ✔ · serveur live ✔ | 10 | ✅ TERMINÉ |
| **P1 — GAZETTEER COMPLET** | Passe canon-first systématique livre par livre → 100+ lieux avec citation/référence chapitre · badge CANON/DÉDUIT pour les adresses fictives géolocalisées · filtre par récit (60 histoires) · 10 images de lieux supplémentaires | 10 | ✅ TERMINÉ (108 lieux, 12 catégories, 45 récits couverts) |
| **P2 — POURSUITES & AFFAIRES** | Mode « scrollytelling » : 6 grandes affaires rejouées pas à pas sur la carte (STUD, SIGN, REDH, SCAN, EMPT, BRUC) · itinéraires animés multi-étapes · chronologie 1881-1914 avec curseur | 10 | ✅ TERMINÉ (6 affaires, 44 étapes, timeline 1874-1914) |
| **P3 — ANNEXES IMMERSIVES** | Plan interactif du salon du 221B (hotspots : le fauteuil, le V.R. en balles, la persane à tabac…) · carte annexe de la poursuite sur la Tamise · carte « Angleterre des affaires » (Dartmoor, Reichenbach…) | 10 | ✅ TERMINÉ (14 hotspots 221B, annexe Tamise 8 étapes, 12 lieux hors Londres) |
| **P4 — JEUX** | Chasse à Moriarty · Quiz Élémentaire · Brouillard de Londres · Missions des Irréguliers | 6 | ✅ TERMINÉ |
| **P5 — AMBIANCE SONORE & FINITIONS** | 8 citations audio (2 voix choisies par l'utilisateur : Holmes=voice-00, Watson=voice-01) · ambiance pluie générative WebAudio (zéro fichier) · galerie des voix (panneau Méthode) · bouton ♪ contextuel par lieu · page Méthode finalisée · DEPLOIEMENT.md GitHub Pages | 0 img / 8 audio | ✅ TERMINÉ |
| **P6 — BONUS** (optionnel) | Version anglaise · export posters des cartes · easter eggs supplémentaires | — | ⏳ |

## RÈGLES DE PRODUCTION
1. Canon-first : aucun lieu sans citation source (texte Gutenberg, livre+récit référencés).
2. Adresses fictives (221B, Saxe-Coburg Sq., Pondicherry Lodge…) : géolocalisation argumentée + badge « position déduite ».
3. ≤ 10 images générées par réponse ; style unifié « photoréalisme cinématographique 1895, brume, becs de gaz, grain pellicule ».
4. Tout l'état du projet vit dans ce fichier + /data ; chaque phase reprend où la précédente s'est arrêtée.
5. UI en français, citations BILINGUES : VO exacte (preuve canon vérifiable) + traduction française maison en dessous. Décision utilisateur du 17/08. Fichier : data/quotes_fr.js, couverture 100 % (QC automatisé).

## DÉCISIONS TECHNIQUES
- Leaflet 1.9 (CDN) + tuiles CARTO/OSM passées en mode « 1895 » (filtre sépia + vignettage + grain).
- Données = data/locations.js (JS embarqué, pas de fetch → robustesse).
- Serveur : python http.server 0.0.0.0:8000 (aperçu live). Déploiement final : GitHub Pages.
- Animations poursuites : interpolation sur polylignes (requestAnimationFrame).

## JOURNAL
- 17/08 P0 : corpus 9 volumes téléchargé (685k mots) ; extraction regex → 226 candidats ; app socle construite ; 35 lieux curés ; 2 poursuites ; 10 images ; serveur lancé.
- 17/08 P1 : gazetteer 106 lieux (data/locations.js + locations_p1.js) ; badges canon/déduit ; filtre par récit (44 récits couverts, sélecteur avec titres complets) ; 10 nouvelles images (Appledore, Norwood, Irréguliers, Covent Garden, Pondicherry, Aldgate, Briony, Camden House, Simpson's, Alpha Inn) → 20 lieux illustrés au total ; QC : 0 doublon, 0 entrée incomplète, 0 image manquante, syntaxe OK, HTTP 200.
- 17/08 P2 : mode Affaires (scrollytelling) : STUD (7 étapes), SIGN (8), SCAN (6), REDH (7), EMPT (8), BRUC (8) = 44 étapes, marqueurs numérotés + itinéraire pointillé + flyTo par étape, navigation Précédent/Suivant/pastilles ; timeline 1874-1914 (curseur, 60 récits datés, lieux grisés dynamiquement, compteur) ; 10 images d'étapes (RACHE, arrestation de Hope, grenier Sholto, Toby à l'aube, mariage St Monica, Good-night Mister Sherlock Holmes, cave aux napoléons, révélation du libraire, Moran à la fenêtre, brouillard de novembre) ; QC : syntaxe OK, 0 image manquante, timeline 100% couverte, HTTP 200. Bug guillemets attrapé par QC et corrigé.
- 17/08 P3 : annexe 221B (overlay plein écran : illustration maîtresse du salon + 14 hotspots sourcés — 18 citations re-vérifiées dans le corpus, dont seven-per-cent solution — progression « objets découverts x/14 ») ; annexe Tamise (mini-carte Leaflet dédiée mode 1895, 8 étapes commentées Westminster→Plumstead avec images début/fin) ; annexe Angleterre (12 sites hors Londres : Dartmoor, Stoke Moran, Reichenbach, Canterbury, Sussex des abeilles… zoom national auto) ; 10 images (salon, babouche, V.R., coin chimie, Stradivarius, buste de cire, 2 Tamise, Chien de Dartmoor, Reichenbach) ; QC : 0 image manquante, syntaxe OK, HTTP 200 ; correction géo Birlstone (Sussex).
- 17/08 P4 : mode Jeux complet — Chasse à Moriarty (5 énigmes séquentielles cliquées sur la carte, citations à l'appui, écran de victoire avec portrait du Professeur) ; Quiz Élémentaire (20 questions géolocalisées mélangées, flyTo par question, explications sourcées, 4 grades : Client/Irrégulier/Watson/Mycroft avec badges photoréalistes) ; Brouillard de Londres (canvas destination-out : lanterne autour du centre carte + trous permanents par lieu consigné, HUD x/106) ; Missions des Irréguliers (8 repérages chronométrés 75 s, shillings + prime de rapidité, paye finale, seuil guinée=21s) ; jeux branchés sur le clic marqueur sans casser l'exploration ; QC : cibles 100 % valides, 0 doublon, 6 images présentes, syntaxe OK, HTTP 200.

- 17/08 P5 : audio — 8 répliques canon (Holmes : Afghanistan, 17 marches, Napoleon of crime, Aurora, the woman ; Watson : cesspool, gigantic hound, best and wisest) reliées aux lieux (♪ dans les tooltips + bouton dans le panneau) + galerie complète dans Méthode ; ambiance « pluie sur Baker Street » 100 % générative (WebAudio : bruit filtré + LFO rafales + rumeur grave 44 Hz, toggle 🔇/🔊 topbar) ; page Méthode enrichie (bilan complet + crédits) ; DEPLOIEMENT.md (GitHub Pages pas à pas + monétisation) ; QC GLOBAL FINAL : 106 lieux, 6 affaires/44 étapes, 2 poursuites, 14 hotspots, 8 étapes Tamise, 12 sites Angleterre, 20 quiz + 5 énigmes + 8 missions (cibles 100 % valides), 46 images (0 manquante), 8 audio (0 manquant), syntaxe OK, HTTP 200, site ~10 Mo. PROJET LIVRÉ. ✔

- 17/08 P5bis : bilinguisme des citations (décision utilisateur : option « Pléiade ») — data/quotes_fr.js (150 traductions maison, domaine public) ; helper bq() appliqué aux 6 surfaces (panneau lieu, Angleterre, étapes d'affaires, hotspots 221B, Tamise, chasse à Moriarty) ; style .vf discret sous la VO ; règle 5 mise à jour ; QC : 188 citations (40 notices déjà FR + 148 VO), 0 VO sans traduction, syntaxe OK, HTTP 200.

- 17/08 P6 (audit + bilinguisme FR/EN) :
  · AUDIT COMPLET : 66 fichiers servis HTTP 200 (100 %), syntaxe validée sur les 8 JS, 106 lieux (0 champ manquant, 0 coordonnée aberrante, 0 statut invalide), 44 sigles tous datés, 8 clips audio présents et reliés à des lieux valides, 14 hotspots dans le cadre, 20 questions quiz avec réponses valides.
  · OPTION LANGUE FR/EN : bouton EN/FR dans la barre (préférence mémorisée en localStorage). Nouveaux fichiers : data/i18n_en_locations.js (106 lieux traduits : name/desc/fun) et data/i18n_en_content.js (UI 86 clés ×2, 6 affaires/44 étapes, 14 objets du salon, 8 étapes Tamise, 12 sites Angleterre, 5 énigmes Moriarty, 20 questions de quiz, 4 grades, 8 missions). Moteur : T()/locName()/caseStepText()… + applyLang() qui retraduit toute l'UI à chaud (modes, filtres reconstruits, splash, panneaux, overlays, jeux) et rafraîchit les vues ouvertes. Comportement des citations : FR = VO + traduction française ; EN = VO seule (le texte original EST l'anglais). Tooltips dynamiques par fonction (retraduits au survol).
  · QC I18N : 0 lieu sans EN, affaires synchronisées, 14/14, 8/8, 20/20 (options alignées), 8/8, 5/5, 4/4, 0 site Angleterre manquant, 86/86 clés UI identiques FR/EN. HTTP 200.
  PROJET COMPLET ET BILINGUE. ✔

- 17/08 P7 (FOND DE CARTE D'ÉPOQUE — retour utilisateur « fond laid/illisible ») :
  · Remplacement du fond CARTO+filtre sépia par de VRAIES cartes victoriennes géoréférencées (National Library of Scotland, CC-BY) : base = OS one-inch 2nd ed. 1885-1900 (toute l'Angleterre, z≤16) + surcouche OS London 1890s (immeuble par immeuble, z10-18, errorTile transparent hors emprise). Testé par sondes HTTP sur tuiles réelles avant intégration (z7→z18, points extrêmes du gazetteer : Plumstead/Brixton/Hampstead/Woolwich OK ; Harrow Weald et Gravesend hors emprise → retombent sur le one-inch).
  · Bouton 🗺️ 1895 / 🌙 Nuit dans la barre (bascule fond victorien / fond sombre stylisé, préférence localStorage).
  · Habillage adapté : filtre léger sepia(.18) sur papier (le sombre reste en mode nuit), vignette allégée, grain réduit, marqueurs réduits (22px/30px) avec liseré crème pour lisibilité sur papier + désencombrement par zoom (z<12 : majeurs seuls ; z12 : majeurs+canon ; z≥13 : tout).
  · Annexe Tamise passée sur le même fond d'époque. QC : syntaxe OK, HTTP 200.

- 17/08 P7bis (SÉLECTEUR DE FONDS, suggestion utilisateur) : liste déroulante dans la barre remplaçant le bouton bascule. Registre BASEMAPS extensible — 6 fonds testés par sondes HTTP avant intégration : 🗺️ Londres 1895 (OS 1inch + London 5ft NLS), 🚂 Angleterre 1890 (1inch seul), 🌙 Nuit victorienne (CARTO voyager + filtre sombre), 📜 Parchemin épuré (CARTO light + sépia), 🏙️ Londres moderne (OSM), 🛰️ Vue aérienne (Esri — comparaison alors/aujourd'hui). Habillage par fond via classes body tile-css-* (filtres et vignette adaptés à chaque style), labels bilingues FR/EN reconstruits au changement de langue, préférence localStorage. Booth Poverty Map testée : pas de serveur de tuiles public → écartée. QC : syntaxe OK, HTTP 200.

## CAMPAGNE D'ILLUSTRATION TOTALE (P8) — 1 image par point d'intérêt
Style verrouillé : « Photorealistic cinematic still, Victorian London 1881-1902, 35mm film grain, teal-amber grade, ultra detailed » (cohérence collection).
Reste à produire : 86 lieux + 10 sites Angleterre = 96 images → 10 lots de ≤10 (un lot par « CONTINUER »).
- LOT 1 ✅ (fait, lié, QC ok) : pinchin, stmonica, parklane, whitehall, godolphin, caulfield, woolwich, northumberland, bowstreet, trafalgar
- LOT 2 ✅ (fait, lié, QC ok) : bakerstation, paddington, waterloo, charingcross, montague, threadneedle, kennington, brookstreet, wigmore, audley
- LOT 3 ✅ (9/10 — goodge bloquée par modération [scène de rixe], reportée en tête du lot 4 avec prompt apaisé « après la bagarre »)
- LOT 4 ✅ (10/10 dont reprise goodge réussie, lié, QC ok)
- LOT 5 ✅ (10/10, lié, QC ok — howestreet décalé lot 6)
- LOT 6 ✅ (10/10, lié, QC ok — strand décalé lot 7)
- LOT 7 ✅ (10/10, lié, QC ok — lowther décalé lot 8)
- LOT 8 ✅ (10/10, lié, QC ok — limehouse décalé lot 9)
- LOT 9 ⏳ : limehouse, camberwell_house, wisteria_esher, aldersgate, gravesend, bart_morgue, langham + Angleterre : Stoke Moran, Trumpington, Douvres, Canterbury
- LOT 10 ✅ (5 img neuves + réutilisation loc_shoscombe — CAMPAGNE TERMINÉE)
Après chaque lot : liaison img dans data/*.js + QC existence fichiers + HTTP 200.

- 17/08 P8 TERMINÉE — CAMPAGNE D'ILLUSTRATION TOTALE : 106/106 lieux de Londres + 12/12 sites d'Angleterre illustrés. 96 images produites en 10 lots (2 incidents gérés : goodge bloquée par modération → reprise « aftermath » réussie ; 2 réutilisations intelligentes stokemoran/shoscombe). Style unifié « cinématographique 1895 » sur toute la collection. QC final : 0 image manquante, 0 orpheline, HTTP 200. Chaque point de la carte a désormais son illustration. ✔

- 17/08 P9 (retrait des mentions IA du site, demande utilisateur) : légendes d'images FR/EN → « Reconstitution photoréaliste — édition canon » / « Photorealistic reconstruction — canon edition » ; crédits du panneau Méthode réécrits (« Illustrations et lectures audio : créations originales de l'éditeur », mention Arena.ai retirée, compteur d'illustrations corrigé 36→140) ; QC grep exhaustif sur *.js/*.html/*.css : 0 occurrence restante ; DEPLOIEMENT.md (non servi) vérifié ; HTTP 200. NB : PROJET_ETAT.md et DEPLOIEMENT.md sont des documents de travail internes non affichés sur le site.

- 17/08 P10 (complétion visuelle annexes + musique custom) : salon 221B 11/14 hotspots illustrés (+6 : couteau, fauteuil du client, fenêtres, scrap-books, gasogène, dix-sept marches — restent 3 : peau d'ours, solution 7%, malle) ; Tamise : image PAR ÉTAPE (6/8 : départ, sortie Aurora, Pool, projecteur Greenwich, coup de feu Blackwall, marais — restent 2 : Face à la Tour, trésor au fond) ; moteur thShow() mis à jour (s.img au lieu de img_start/img_end) ; AMBIANCE PERSONNALISABLE : si assets/audio/ambience.mp3 existe (détection HEAD au chargement), il est joué en boucle à 35% à la place de la pluie générative — mode d'emploi ajouté à DEPLOIEMENT.md ; QC : 0 fichier manquant, syntaxe OK, HTTP 200. Prochain tour : 5 images restantes (3 hotspots + 2 Tamise).

- 17/08 P10 TERMINÉE : salon 221B 14/14 hotspots illustrés ✔ · Tamise 8/8 étapes illustrées ✔ (dont l'affût face à la Tour et le trésor coulant dans les profondeurs) · solution 7% traitée par l'écrin de maroquin (anti-modération) · QC INTÉGRAL : 145 images référencées, 0 manquante, 0 orpheline, 9 fichiers audio, syntaxe OK, HTTP 200. TOUS LES POINTS DU SITE SONT ILLUSTRÉS. Musique custom : déposer assets/audio/ambience.mp3 (doc dans DEPLOIEMENT.md). PROJET COMPLET. 🎩

- 17/08 P11 (complétion des AFFAIRES, signalement utilisateur) : audit → seulement 10/44 étapes illustrées. Stratégie en 2 temps : (1) réutilisation intelligente de 24 images existantes parfaitement raccord avec les étapes (Criterion, St Barts, 221B, Lyceum, Thaddeus, Jacobson, chase_aurora, Langham, Pope's Court, Saxe-Coburg, St James's Hall, Aldersgate, Park Lane, Baker St nuit, Camden, salon restauré, Aldgate, Woolwich, Caulfield, Goldini…) ; (2) 10 images NEUVES pour les moments sans équivalent : les six perles de Mary, Holmes palefrenier, la lettre d'adieu d'Irene, l'indignation de Jabez Wilson, l'arrestation de John Clay, la collision du bibliophile, la capture de Moran, le cambriolage patriotique, la souricière de Charing Cross, l'épingle d'émeraude. RÉSULTAT : 44/44 étapes illustrées ✔ (STUD 7/7, SIGN 8/8, SCAN 6/6, REDH 7/7, EMPT 8/8, BRUC 8/8), 0 fichier manquant, HTTP 200. Le scrollytelling est désormais 100 % visuel.

- 17/08 P12 (contrôle qualité visuel utilisateur — 7 régénérations) :
  · Motif 1 — ressemblance à un acteur réel (interdite) sur case_sign_pearls, case_redh_wilson, case_stud_rache, loc_thaddeus → régénérées avec physionomies CANONIQUES de Sidney Paget/Conan Doyle (Holmes : très maigre, front haut dégarni, nez aquilin en bec de faucon, lèvres minces — Thaddeus : petit, chauve, couronne de cheveux roux, dents jaunes irrégulières) + consigne explicite « original fictional face, resembling no real actor or celebrity » dans chaque prompt.
  · Motif 2 — incohérences de scène sur case_empt_bookseller (révélation illogique), case_redh_clay (action confuse), game_moriarty (composition) → régénérées en « single coherent scene/action » avec logique lumineuse à source unique ; Moriarty conforme à FINA (front en dôme, yeux enfoncés, oscillation reptilienne).
  · Contrôle visuel effectué sur 3 images (pearls, clay, moriarty) : conformes. HTTP 200.
  RÈGLE DE PRODUCTION AJOUTÉE : tout personnage récurrent = description canonique verbale verrouillée + interdiction de célébrités, à copier dans chaque prompt futur.

- 17/08 P13 — LES 5 AMÉLIORATIONS MAJEURES (développées dans l'ordre ③①②⑤④) :
  ③ OUVERTURE CINÉMATIQUE : splash remplacé par séquence scroll de 5 scènes plein écran (scroll-snap + IntersectionObserver + zoom lent des fonds, citations de Watson/Holmes, bouton « passer l'intro ») — standard des sites primés 2026.
  ① ENQUÊTE JOUABLE « L'Émeraude du Langham » : affaire originale canon-compatible 1895 — 6 indices à découvrir en cliquant les bons lieux de la carte (langham, wigmore, tottenham, nonpareil, limehouse, 221b — validés contre le gazetteer), mécanique de déduction type Golden Idol : verdict en 5 champs (qui/comment/mobile/preuve/où) à soumission stricte, réponses justes verrouillées, textes FR/EN, progression persistée (localStorage).
  ② INTERROGATOIRES : 3 témoins (Gerald/Miss Pryce/Ram Singh, portraits originaux) interrogeables en langage libre — moteur par mots-clés multi-langues (17 topics), chips de suggestion, fallback en personnage ; zéro serveur, 100 % hors-ligne.
  ⑤ SUCCÈS & PARTAGE : système ach() (toast animé + localStorage) branché sur : indices, toutes-preuves, affaire résolue, grades du quiz, salon complet, brouillard 106/106, guinée des Irréguliers ; carte de palmarès générée en canvas 800×418 (Web Share API + fallback téléchargement) via bouton flottant « 🃏 Partager mon palmarès ».
  ④ PWA : manifest.json (installable, standalone, icône 512 générée), sw.js (cache-first local + network-first tuiles/CDN avec secours cache = consultation hors-ligne), enregistrement auto.
  QC : bug d'échappement attrapé et corrigé ; 6/6 cibles d'indices valides ; 5 slots verdict valides ; 0 image manquante ; syntaxe app.js/sw.js/manifest OK ; HTTP 200 sur tous les nouveaux fichiers. SITE COMPLET V2. 🎩

- 17/08 P14 (BUGFIX CRITIQUE, signalement utilisateur : « ENTRER DANS LE BROUILLARD » inopérant) :
  CAUSE RACINE : la fonction i18n de l'enquête ajoutée en P13 s'appelait L() — elle ÉCRASAIT l'objet global Leaflet « L » → « L.map is not a function » → tout app.js plantait au chargement → aucun handler (dont enterBtn) n'était attaché.
  CORRECTIFS : (1) L() renommée TT() + 18 appels mis à jour ; (2) setBase() sécurisé (classList.remove au lieu de className.replace, qui pouvait échouer) ;
  OUTIL AJOUTÉ : harnais de test runtime Node avec mock DOM/Leaflet/AudioContext fidèle — app.js est désormais EXÉCUTÉ de bout en bout à chaque QC, pas seulement vérifié en syntaxe. C'est ce harnais qui a localisé le bug en 1 passe.
  VERDICT : app.js s'exécute sans erreur, clic ENTRER validé, HTTP 200. Leçon consignée : jamais de globale à une lettre ; le QC syntaxique ne suffit pas, l'exécution simulée est obligatoire après chaque grosse intégration.

- 17/08 P15 (retours utilisateur) : case_bruc_fog.jpg régénérée (silhouette DE DOS au brouillard, visage invisible — règle anti-célébrité renforcée : pour Holmes en intro, toujours silhouette ou dos) ; fonction « Partager mon palmarès » retirée intégralement (bouton + shareCard + CSS, 0 occurrence) ; lien « passer l'introduction » supprimé (seul ENTRER DANS LE BROUILLARD subsiste) ; INTRO BILINGUE : applyIntroLang() traduit les 5 scènes selon LANG (VO Watson/Holmes conservée + traduction française en sous-titre en mode FR ; bascule EN/FR live via applyLang) ; QC : exécution runtime complète OK, HTTP 200.

- 17/08 P16 (réorganisation menu, demande utilisateur : sélecteur de fonds tronqué) : bouton « 🎲 Jeux » retiré de la barre ; les 4 jeux (Chasse à Moriarty, Quiz, Missions des Irréguliers, Brouillard) intégrés au HUB « 🕵️ Enquête » sous l'affaire du Langham ; navigation : lancer un jeu bascule sur le panneau jeux, « ← Tous les jeux » revient au hub Enquête ; clic marqueur : priorité aux jeux actifs puis à l'enquête ; barre du haut désencombrée (le sélecteur de fonds respire). WALKTHROUGH.md créé (guide de test complet de l'enquête : questions exactes par témoin, ordre des indices, verdict correct). QC : runtime OK, HTTP 200.

- 17/08 P16bis (correction UX, demande utilisateur) : le mode « 🕵️ Enquête » ouvre désormais un MENU de 5 entrées directes et égales (💎 L'Émeraude du Langham · ♟️ Chasse à Moriarty · 🧠 Quiz Élémentaire · 🧢 Missions des Irréguliers · 🌫️ Brouillard de Londres) — sans titre de section intermédiaire ; cliquer « L'Émeraude du Langham » ouvre le dossier d'affaire (invHome), qui possède un bouton « ← Menu Enquête » ; le retour des 4 jeux ramène aussi au menu ; badge ✔ sur l'affaire si résolue. QC : runtime OK (invMenu/invHome exécutés sans erreur), HTTP 200.

- 17/08 P17 (ergonomie interrogatoires, retours utilisateur) :
  · BUG CORRIGÉ : le matching échouait sur les accents (« émeraude » vs clé « emeraude » sans accent) → normalisation NFD systématique (accents/casse/ponctuation ignorés) des deux côtés ; mots-clés enrichis (malediction, maharajah, tabatiere, concierge, pas…).
  · UX REFAITE : chaque témoin affiche désormais SES QUESTIONS EN CLAIR, cliquables, pleine largeur (15 topics étiquetés q:{fr,en}) — plus de devinette ; les questions posées passent en ✓ estompé avec compteur (x/6) ; persistance localStorage ; champ libre conservé en complément (« …ou interrogez librement ») ; succès « Interrogatoire complet » par témoin.
  · PORTRAIT PLEIN FORMAT sur la page d'interrogatoire (inv-img pleine largeur au lieu de la vignette 52px) ; les petites vignettes restent sur le dossier.
  · QC : test unitaire de matching — 20/20 questions du walkthrough matchent (y compris « Et l'émeraude ? » qui échouait) ; syntaxe OK ; HTTP 200.

- 17/08 P18 (espace topbar, demande utilisateur) : badge « ÉDITION CANON » retiré du brand (HTML + CSS .ed supprimés) ; sélecteur de fonds élargi (max-width 150→210px, flex-shrink:0 = il ne se compresse plus) ; la recherche cède l'espace en priorité (flex-shrink:1, min-width 120px) ; sous 1000px le titre du brand se masque au profit des contrôles. QC : 0 occurrence restante, HTTP 200.

- 17/08 P19 (responsive mobile/tablette) : audit — socle sain (viewport meta, panneaux min(x,94vw), overlays en colonne ≤900px, PWA installable, Leaflet tactile natif) mais topbar débordante et filtres envahissants sur téléphone. Correctifs : ≤900px modes défilants horizontalement (scrollbar masquée) + recherche masquée ; ≤760px filtres transformés en bandeau horizontal défilant sous la barre, panneaux pleine largeur (top 104px, hauteur bornée), timeline pleine largeur, statusbar masquée, marqueurs agrandis pour le tactile (26/34px), typographie de l'intro réduite, overlays 221B/Tamise plein écran. QC : JS intact, HTTP 200.

- 17/08 P20 (menu mobile, capture d'écran utilisateur : seuls Explorer visible) : le défilement horizontal des modes était invisible → remplacé par un vrai MENU HAMBURGER ☰ : bouton doré à gauche de la barre (visible ≤900px seulement), le nav des 6 modes devient un menu déroulant vertical plein écran (fond sombre, grandes cibles tactiles .9rem/1.2rem, item actif doré), fermeture automatique après sélection du mode ; bureau inchangé (hamburger masqué). QC : runtime OK en simulation 390px, HTTP 200.

## LA CHAMBRE CLOSE — escape room victorien (P21, en 3 étapes)
Décor : bureau de Milverton, Appledore Towers (CHAS). Chrono 15 min. 4 vues murales cliquables + inventaire.
Chaîne : pot de fleurs (clef) → tiroir bureau (billet) → pendule arrêtée (combinaison 4 chiffres) → portrait pivotant (coffre) → lettres → verrou véranda → fuite. Faux indice : registre rouge. Défaite : la porte s'ouvre (esc_lose).
- ÉTAPE 1 ✅ : game design + 10 visuels (esc_desk/fire/books/window = 4 murs ; esc_drawer/note/safe_closed/safe_open = gros plans ; esc_win/esc_lose = fins).
- ÉTAPE 2 ✅ : data/escape.js (4 murs, 12 hotspots x/y/w/h %, machine à états need/needFlag/once/give/flag/unlock/endgame, i18n FR/EN complet, code 1140 = pendule 11h40, sw.js à mettre à jour en É3) ; moteur escStart/escRender/escClick/escUseItem/escSafe/escEnd (chrono 15:00 avec alerte rouge ≤2min, inventaire cliquable, navigation ‹› entre murs, cadran de coffre à saisie, 2 fins avec temps de fuite, succès 🔓 et 🚪, rejouable) ; entrée « 🚪 La Chambre close » 6e item du menu Enquête ; QC : 11 images présentes, 0 hotspot hors-cadre, CHAÎNE GAGNANTE SIMULÉE ET VALIDÉE de bout en bout (plante→clef→tiroir→billet→pendule→portrait→code→lettres→verrou→win), runtime global OK, HTTP 200.
- ÉTAPE 3 ✅ : ambiance sonore générative WebAudio (tic-tac 1 Hz → 2 Hz sous 2 min, craquements de parquet aléatoires bandpass 300-600 Hz, arrêt propre sur fin/fermeture) ; sw.js → sherlock-v2 (+escape.js au cache, invalidation forcée des anciens clients) ; WALKTHROUGH.md enrichi (solution optimale 7 étapes ~2 min, fausses pistes, comportements d'erreur) ; mobile déjà couvert par le CSS d'É2 (stage plein écran ≤760px). LA CHAMBRE CLOSE EST LIVRÉE. Prochain : « Londres, alors et aujourd'hui ».
Ensuite : « Londres, alors et aujourd'hui » (rideau comparateur) puis « La Confrontation finale » (procès audio-visuel).

- 17/08 P22 — « LONDRES, ALORS / AUJOURD'HUI » (comparateur temporel) : nouveau mode dans la barre (⇄) ; technique : pane Leaflet dédié 'thenPane' (z-index 450) portant les tuiles NLS 1895, découpé en temps réel par clip-path inset selon la position de la poignée ; dessous : satellite Esri (aujourd'hui) ; poignée dorée draggable souris+tactile (étiquettes 1895 / AUJOURD'HUI, knob ⇄), synchro sur move/zoom/resize ; barre inférieure : 8 sites remarquables téléportables (docks Swandam, 221B, Pool, Jacobson's Yard, Scotland Yard, Woolwich, Plumstead, St Pancras) ; restauration propre du fond précédent en sortie ; succès 'Voyageur temporel' ; bilingue. Incident de production : 1re passe Python avortée sur échappement d'apostrophe (aucune modif appliquée, détecté par grep tnStart=0) → 2e passe réussie. QC : runtime global OK, HTTP 200.

- 17/08 P23 — « LA CONFRONTATION FINALE » (procès théâtral) : 3 nouvelles voix choisies par l'utilisateur (Gerald=voice-02, Pryce=voice-03 féminine, Ram Singh=voice-04 en-IN) + réutilisation Watson(01)/Holmes(00, joue aussi le Colonel — tradition radio-drama) ; 8 répliques audio EN victoriennes (accusation Watson → témoignages Pryce/Singh → déni Gerald → preuve → AVEUX → sentence du Colonel → éloge de Holmes au joueur) ; data/confrontation.js (8 étapes, sous-titres FR/EN complets) ; moteur : overlay cinéma 16:9, effet Ken Burns relancé par réplique, vignettage, séquenceur auto (enchaînement sur fin d'audio, pause 650ms), contrôles ‹ ▶/⏸ › + pastilles, succès 🎭 ; branché sur la victoire de l'enquête (bouton « JOUER LA CONFRONTATION FINALE ») + « Revoir » dans le dossier si résolu ; sw.js → sherlock-v3. QC : 8/8 audios présents, 8/8 images, sous-titres complets, runtime global OK, HTTP 200. LES 3 FONCTIONS DU PROGRAMME SONT LIVRÉES. 🎩

- 17/08 P24 (retours utilisateur — site déployé sur sherlock-map.duckdns.org !) : FIX Alors/Aujourd'hui (clip rect() en coordonnées de calque, méthode side-by-side, recalc sur move/zoom/viewreset/resize, sync sélecteur) ; Chambre close : onboarding COMMENT JOUER + bouton COMMENCER (chrono manuel), flash des zones, boutons ? et 💡 permanents, clics bloqués avant départ ; sw → sherlock-v4. QC runtime OK.

- 17/08 P25 (bug coffre inaccessible, rapport utilisateur + captures) :
  · CAUSE : dans la branche « déjà fait » de escClick, le test lisait hs.unlock au lieu de hs.detail.unlock → après le 1er pivotement du portrait, tout re-clic tombait dans « déjà fouillé » et le coffre devenait inatteignable. FIX : test corrigé (hs.detail && hs.detail.unlock==='safe' → escSafe()).
  · FILET DE SÉCURITÉ : dès que le coffre est découvert, un bouton permanent 🔒 apparaît dans la barre de l'escape (accès direct au cadran à tout moment) ; retiré au restart/fermeture.
  · RECALAGE HOTSPOTS mur cheminée d'après la capture (la zone portrait était décalée à gauche du tableau) : clock 55,40,12x18 ; portrait 50,6,24x36 ; embers 44,70,20x20.
  · sw → sherlock-v5. QC : scénario du bug simulé (re-clic après détour → escSafe rappelé ✔), 0 hotspot hors-cadre, HTTP 200.

- 17/08 P26 (retrait des filtres cartes, demande utilisateur) : PURGE COMPLÈTE des filtres sur les fonds de carte —
  · .l5ft-tiles (harmonisation London 5ft ajoutée en P26-préc.) : SUPPRIMÉ (CSS + className dans les 2 tileLayer) ;
  · tile-css-paper (sepia .18 sur « Londres 1895 » et « Angleterre 1890 ») : filter:none — les scans NLS s'affichent dans leurs couleurs d'origine ;
  · vestige map-tiles-1895 sur l'annexe Tamise : retiré ;
  · CONSERVÉS (volontairement, ce sont des STYLES et non des harmonisations) : 🌙 Nuit victorienne (filtre sombre = son identité) et 📜 Parchemin (idem) — les fonds « Londres 1895 », « Angleterre 1890 », OSM et satellite sont désormais 100 % bruts ;
  · sw → sherlock-v7. QC : grep l5ft=0, tile-css-paper=none, syntaxe OK, HTTP 200.

- 17/08 P27 (purge totale des filtres + réglage 5ft, demande utilisateur) :
  · ZÉRO FILTRE sur tous les fonds : Nuit victorienne rendue brute elle aussi (filter:none pour paper/night/none) — le fond « Nuit » est désormais simplement le CARTO voyager naturel ;
  · « Parchemin épuré » SUPPRIMÉ du registre BASEMAPS (5 fonds restants : Londres 1895, Angleterre 1890, Nuit, OSM, Satellite) ; garde-fou : les visiteurs ayant 'parchment' en localStorage sont migrés sur 'victorian' ;
  · « Londres 1895 » : le plan London 5ft n'apparaît qu'à partir du ZOOM 15 (minZoom:15, appliqué aussi au mode Alors/Aujourd'hui) → vue uniforme one-inch aux zooms larges, détail immeuble-par-immeuble en zoom rapproché ;
  · sw → sherlock-v8. QC : 1 seule occurrence 'parchment' (le garde-fou), minZoom:15 ×2, filtres tuiles=none, HTTP 200.

- 17/08 P28 (diversification des fonds, remarque utilisateur « 1895 et 1890 très similaires ») : exact — « Angleterre 1890 » (one-inch seul) était devenu un doublon de « Londres 1895 » sous z15 → SUPPRIMÉ (migration localStorage) ; DÉCOUVERTE par sondes : le tileset NLS bartholomew_great_britain répond (z≤15) → AJOUT « 🎨 Bartholomew 1900 (couleurs) » — la célèbre demi-pouce hypsométrique (parcs verts, routes rouges, style atlas de voyage), visuellement très distincte, vérifiée sur échantillon (Regent's Park/Baker St lisibles) ; « Nuit victorienne » (dénaturée depuis le retrait des filtres) remplacée par « 🌙 Londres noir » = CARTO dark_matter NATIF (sombre sans aucun filtre) ; sélecteur final : Londres 1895 (OS) · Bartholomew 1900 couleurs · Londres noir · OSM moderne · Satellite — 5 fonds tous réellement différents, zéro filtre ; sw → v9. QC : syntaxe OK, HTTP 200. Candidats testés et indisponibles consignés : OS 6inch/25inch/quarter/half/7th/ten-mile (404), OpenHistoricalMap (000).

- 17/08 P29 (tracé Aurora hors du fleuve, capture utilisateur) : le path de la poursuite coupait à travers l'Isle of Dogs et Greenwich → RETRACÉ en 32 points suivant fidèlement la Tamise : Westminster → Pool de Londres → coude de Wapping/Rotherhithe → descente Limehouse Reach (ouest de l'Isle of Dogs) → pointe de Greenwich → remontée Blackwall Reach → contournement péninsule de Greenwich (dôme O2) → Woolwich Reach → marais de Plumstead ; vitesse recalée 1400ms/seg (durée ≈45s conservée) ; les 6 marqueurs de l'ANNEXE Tamise recalés SUR le fleuve (Face à la Tour, Pool, Greenwich Reach, Blackwall, marais, trésor) ; sw → v10. QC géométrique : descente sous 51.484 (Greenwich) ✔ puis remontée >51.507 (Blackwall) ✔ = la boucle de l'Isle of Dogs est bien contournée ; HTTP 200.
