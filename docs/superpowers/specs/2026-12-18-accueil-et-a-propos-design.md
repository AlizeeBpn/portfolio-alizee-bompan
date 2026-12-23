# Accueil et page À propos : design

Date : 18 décembre 2026
Statut : brouillon, à valider par Alizée
Maquettes de référence (serveur local de maquettes) : `projects-grid-v14.html` (accueil) et `a-propos-v1.html` (À propos), dans `.superpowers/brainstorm/1226-1797596555/content/`.

## Pourquoi

Le portfolio actuel charge trop l'accueil : des projets petits et serrés, des badges trop nombreux, un fond aurora peu présent, un curseur poisson près du chat qui gêne, et une fiche À propos en modale qui ressemble à un second CV.

L'objectif est qu'un recruteur ait envie de regarder les projets dès l'arrivée, puis comprenne en une page qui est Alizée et comment elle travaille.

## Objectifs

- Une arrivée mémorable, avec une scène qui donne un univers fort, sans texte « généré par IA ».
- Des projets grands et lisibles dès qu'on descend.
- Une navigation moderne et discrète, qui garde les dossiers comme repère.
- Une page À propos qui donne envie de contacter Alizée, sans rejouer le CV.

## Hors périmètre

- Les pages de projet (études de cas) : seuls leur en-tête et la navigation seront harmonisés plus tard.
- Le contenu des projets : textes, images et vidéos restent ceux d'aujourd'hui.

## À éviter absolument

- Une accroche de landing page générique, ou « Disponible immédiatement ».
- Des mouvements mécaniques : tout se déplace avec inertie.
- Les images floues ou coupées au mauvais endroit.
- Une page À propos qui se lit comme une liste d'adjectifs.

## Approches envisagées

1. **Une scène illustrée en plans de parallaxe, puis une grille de projets (retenue).** Les photos sortent du dossier « Mes projets » et se posent en bas de la scène, puis se rangent dans la grille au défilement. C'est l'option la plus mémorable. En contrepartie, il faut des images bien découpées et un soin particulier pour le mobile et les performances.
2. **Un hero sobre (titre et sous-titre), puis la grille.** Plus simple, mais Alizée l'a jugé « très IA ».
3. **Des piles de projets à manipuler.** Écartée : il faut trop cliquer pour voir les projets.

## Accueil : décisions prises

### Scène du hero

- **Plans en parallaxe :** ciel, lune avec ornements en SVG qui tournent, nuages qui dérivent, montagnes, lac, lanternes flottantes, étoiles, pendentif et branches. Ils suivent la souris avec une amplitude « Forte » (A = 170 px).
- **Vent :** des rafales toutes les 7 à 13 s font bouger les branches et le pendentif, et 18 pétales sont portés par le vent.
- **Ciel :** voilé, avec l'aurora visible derrière (image du ciel à 45 % d'opacité).
- **Montagnes :** « Seulement sur les côtés ». Les sommets les plus hauts et les montagnes du milieu disparaissent en fondu, pour laisser respirer le centre.
- **Lac :** découpé en deux coulisses entières, le pavillon et le petit pavillon à gauche, le pont et le pavillon à droite, avec une bande d'eau séparée. Les bâtiments ne sont jamais rognés en haut.
- **Images :** en version ×2. Le ciel, l'eau et le lac sont en JPEG, les montagnes et les coulisses en WebP avec transparence.
- **Étoiles :** halo #7C5CFF qui respire sur 3 à 4 s, scintillement irrégulier, et de temps en temps 2 ou 3 étincelles qui s'échappent.
- **Texte :** le nom « Alizée Bompan », puis « Product Designer UX UI », et l'indication « Découvrir les projets », le tout en violet foncé #2a1d66, sans halo.
- **Mouvement réduit :** si le système le demande, la parallaxe et les animations s'arrêtent.

### Photos des projets

- **Arrivée :** les photos sortent du dossier « Mes projets » du dock, puis se posent en bas de l'écran : 3 à gauche, 2 à droite, le centre reste libre.
- **Cadrage :** chaque photo touche le bord bas, mais son titre reste lisible.
- **Cadre :** verre dépoli, coins arrondis (1.25rem, et .9rem pour l'image).
- **Survol dans le hero :** la photo se soulève légèrement (0.55rem), pivote un peu et passe devant les autres.
- **Passage à la grille :** mode « Souple ». Les photos suivent le défilement avec inertie, l'une après l'autre, en suivant une courbe, et se redressent.
- **Grille :** 2 colonnes droites, avec une description sous chaque projet (contexte, résumé, « Voir le projet »). Largeur limitée à environ 1240 px sur grand écran.
- **Survol dans la grille :** pas de rotation, un léger soulèvement (0.25rem) et une ombre plus marquée.

### Navigation et contact

- **Dock :** le dock validé, à 75 % de sa taille, avec le style Figma : verre, contour dégradé, coins de 2.75rem. Il contient les dossiers « Mes projets » et « Expertises » et l'avatar « À propos ».
- **Dock dans le hero :** une fois les photos sorties, il se replie en pilule de verre avec trois points (le premier blanc plein, les autres légers). Il se redéploie dès qu'on quitte le hero, ou au survol.
- **Liens de contact :** en haut à droite, chaque lien dans sa propre pastille de verre (pas un conteneur commun) : CV, M'écrire, LinkedIn et Behance. M'écrire ouvre le formulaire de contact. Sur téléphone, seules les icônes restent.

### Chat

- **Socle :** posé sur le socle de jade généré, les pattes sur le plateau.
- **Animations :**
  - ses yeux suivent la souris, et il regarde autour de lui quand la souris ne bouge plus ;
  - il cligne des yeux et remue la queue ;
  - au survol, il plisse les yeux, ses joues rosissent et il envoie des cœurs.
- **Retirés :** le curseur poisson et la patte levée.

### Responsive

- **Tablette (jusqu'à 1100 px) :** les photos du hero sont plus grandes, la grille reste en 2 colonnes et les coulisses du lac sont plus petites.
- **Téléphone (jusqu'à 640 px) :**
  - les photos du hero s'ouvrent en éventail ;
  - la grille passe à 1 colonne, le dock à 60 % ;
  - le petit nom en haut à gauche est masqué et les lanternes sont retirées ;
  - le chat ferme la page, comme un pied de page.

## Page À propos : décisions prises

C'est une vraie page, pas une modale. Elle se lit de haut en bas, centrée, avec le même univers que l'accueil en plus calme : un bandeau de ciel, des branches qui se balancent, l'aurora, le dock et le chat.

1. **En-tête :**
   - avatar centré avec effet holographique et étoile ;
   - nom et rôle ;
   - une phrase de positionnement ;
   - trois repères : 2 ans sur un CRM B2B, Master UX UI, Anglais B2 et bases de chinois ;
   - les liens de contact (CV, M'écrire, LinkedIn, Behance), dans les mêmes pastilles de verre que sur l'accueil, avec leur libellé. Ils remplacent la barre du haut sur cette page : pas de doublon.
2. **Comment je travaille :** 4 principes (le besoin d'abord, l'écoute, la collaboration, la pérennité) dans des cartes en verre.
3. **Ce que je fais :** retiré le 21 décembre (ce sont des compétences, voir Expertises).
4. **Mon fil conducteur :**
   - un parcours vertical relié par un fil rouge qui se dessine au défilement ;
   - il fait référence à la légende chinoise du fil rouge (红线) ;
   - les étapes : dessin, LEA à Chengdu, master management, passage au digital, médiation, alternance chez Initiative Solutions ;
   - les qualités humaines se lisent dans le parcours, sans liste d'adjectifs.
5. **Ce qui me guide :** 4 cartes entièrement rouges, façon sceau, avec le mot chinois et sa prononciation. Elles se retournent (au survol sur ordinateur, au toucher sur téléphone) et montrent le texte au dos sur une feuille blanche : 客观 Objectivité, 尊重 Respect, 创新 Innovation, 开放 Ouverture d'esprit. Le survol est porté par l'élément de liste, qui ne bouge pas, pour que la carte ne clignote pas en tournant.
6. **Sur mon bureau :**
   - uniquement des notes UX : les post-it de l'accueil actuel, plus « Penser à l'état vide et au message d'erreur » (les notes Chengdu et langues sont retirées) ;
   - au-dessus, une seule phrase : « Commençons le brainstorming. » ;
   - la section passe après « Échangeons » et ferme la page ; les post-it sont posés en désordre, certains se chevauchent ;
   - on peut les déplacer sur ordinateur ;
   - sur téléphone, ils sont rangés en grille ;
   - le post-it « M'écrire », vert menthe (aucun autre post-it n'a cette couleur), est glissé sous un autre : seul un coin dépasse, il faut déplacer celui du dessus. Au survol, le curseur devient un crayon ; au clic (sans glisser), il ouvre le formulaire de contact.
7. **Contact :** « Ouverte aux opportunités. Échangeons. », avec les quatre pastilles de l'en-tête (CV, M'écrire, LinkedIn, Behance), et un sceau 设计 (« le design ») en signature.
8. **Détails chinois :** chaque titre de section a son mot chinois, qui affiche sa prononciation et son sens au survol ou au focus clavier.

## Pages projet : le résumé en haut de page

Maquette : `projet-v1.html` (un sélecteur, propre à la maquette, montre les 5 projets).

Aujourd'hui, chaque page projet a un en-tête différent. Il est remplacé par un même résumé, dans l'univers de l'accueil (aurora, bandeau de ciel calme, une branche, dock et chat) :

- **À gauche, un texte léger :**
  - lien « ← Tous les projets » ;
  - une ligne de contexte (rôle, cadre) avec un point à la couleur du projet ;
  - le titre ;
  - une phrase de présentation ;
  - trois repères : année, type, outils ;
  - « Lire l'étude de cas ↓ ».
- **À droite, trois photos détachées :**
  - des tirages à bord blanc, posés un peu en désordre : l'image principale au centre, une autre derrière avec un morceau de scotch, une devant ;
  - ils tombent sur la table l'un après l'autre à l'arrivée, puis suivent légèrement la souris ;
  - au survol, la photo passe devant et se redresse un peu, sans se soulever beaucoup.
- **Liens de contact :** les mêmes pastilles qu'en haut de l'accueil. Le dock remplace le bouton de fermeture actuel.
- **Responsive :** sur tablette et téléphone, le texte passe au-dessus et les photos en dessous.
- **Le reste de l'étude de cas ne change pas** dans cette étape.
- **Accueil :** chaque carte de projet mène à sa page.

## Intégration dans le site (18 décembre 2026)

- **Accueil :** `src/pages/index.astro`, reprise de la maquette v14 sans le panneau de réglages. Les réglages retenus sont posés sur `<body>` (nouvel attribut `bodyAttrs` de BaseLayout).
- **Liens :**
  - chaque photo de projet mène à son étude de cas ;
  - « M'écrire » ouvre le vrai formulaire (ContactDialog, Web3Forms) ;
  - l'avatar du dock ouvre la page À propos.
- **Expertises :** une page à part, `src/pages/expertises.astro`, avec les onglets et les vidéos de l'ancienne accueil, dans l'univers calme de la page À propos. Le dossier « Expertises » du dock l'ouvre.
- **Mise en page :** l'accueil, À propos et Expertises utilisent `SceneLayout`, qui ne charge pas Tailwind. Sa remise à zéro des styles réduisait les montagnes du hero (une image ne pouvait plus dépasser son cadre) et changeait les interlignes.
- **À propos :** `src/pages/a-propos.astro` (maquette v1). Le post-it caché ouvre le formulaire.
- **Pages projet :**
  - le composant `ProjectSummary` remplace l'ancien en-tête des 5 pages ;
  - dessous, une fiche pour les recruteurs : le défi, ma réponse (notre réponse pour Netflix), trois chiffres, puis « Lire l'étude de cas complète » et « Projet suivant » avec sa vignette. Les textes viennent de l'ancien aperçu rapide de l'accueil ;
  - `CaseStudyLayout` remplace la croix de fermeture par le nom (lien vers l'accueil) et les liens de contact (`ContactLinks`).
  - pas de chat sur ces pages ; le dock y est ajouté le 21 décembre (voir plus bas).
- **Images de la scène :** converties en WebP dans `public/images/v2/`.
- **L'aperçu rapide des projets** (fenêtre avec chiffres clés) n'existe plus sur l'accueil : son contenu est passé dans le résumé de chaque page projet.
- **Plus utilisés, pas encore supprimés :** AboutDialog, CatCompanion, StickyStars, AuroraBackground, FolderButton.

## Retours du 21 décembre 2026

- **Boutons :** `src/styles/buttons.css` reprend à l'identique les boutons de la fenêtre d'aperçu du site en ligne : `.btn--primary` (violet, reflet en haut à gauche, ombres intérieures, texte blanc gras 16 px, hauteur 40 px, sans flèche) et `.btn--ghost` (clair bordé de gris, texte gris). Valeurs en px et sélecteurs doublés (`.btn.btn--primary`) pour qu'aucun style de page ne les modifie. Plus `.btn--glass`, la pastille de verre des liens CV / M'écrire. Utilisés pour « Voir le projet » (accueil), « Voir les projets » (Expertises) et « Lire l'étude de cas complète ».
- **Icônes :** même style que les icônes CV / M'écrire (carré de verre violet incliné) : `social-back.svg`, `social-arrow.svg`, `social-down.svg` dans `public/images/v2/`. « Tous les projets » devient une pastille de verre avec la flèche retour ; « Projet suivant » prend la flèche.
- **Cartes de l'accueil :** le titre occupe toujours la hauteur de deux lignes ; un titre d'une ligne est centré verticalement. Toutes les cartes ont la même hauteur.
- **Badges et type :** Bibliothèque de Bordeaux passe à « Service public » (type : « Service public, application web (PWA) ») ; la billetterie Reggae passe à « Site responsive ».
- **Expertises :** le premier onglet devient « Design System & Design UI » et sa description commence par la conception et la refonte d'interfaces. Pas de section en plus sous les onglets, ni de bouton « Voir les projets » (refusés). Section « Mes outils » : une roue animée (inspirée d'Orbiting Circles de Magic UI, refaite en CSS sans bibliothèque). Figma au centre ; cercle intérieur : Design Tokens, Suite Adobe, HTML, CSS ; cercle extérieur, en sens inverse : VS Code, Cline, Bolt, v0, Google AI Studio. Logos Simple Icons (CC0) quand ils existent ; Adobe, VS Code, Bolt et Design Tokens ont une icône au trait (pas de logo libre). Le nom s'affiche au survol ou au focus ; la roue s'arrête au survol et ne tourne pas si l'utilisateur réduit les animations.
- **Dock sur les pages projet et les mentions légales :** composant `Dock` dans CaseStudyLayout, le même dock ouvert que sur À propos et Expertises (une première version réduite en pilule a été refusée). Sur téléphone, il monte au-dessus de la barre Précédent / Suivant du CRM (`data-dock-avoid`).
- **Frise du CRM sur ordinateur :** elle n'est plus collée en bas de l'écran ; elle reste sous l'image qu'elle pilote. Le dock ne saute donc plus en montant au-dessus d'elle.
- **Deux parties sur chaque page projet :** un titre « Résumé du projet » au-dessus de la fiche (défi, réponse, chiffres) et un titre « Étude de cas » au début de l'étude (c'est la cible de « Lire l'étude de cas complète », qui a une flèche vers le bas). « Voir le projet » sur l'accueil a une flèche vers la droite.
- **Pied de page :** `SiteFooter` sur toutes les pages, très discret : Accueil, Projets, Expertises, À propos, Mentions légales, © année. Il garde de la place en bas pour le dock.
- **Mentions légales :** page `/mentions-legales` : édition (sans le titre de « directrice de la publication »), hébergeur (Vercel Inc., adresse tirée de sa politique de confidentialité), vidéos Cloudinary, droits sur les contenus (sans nommer de client ni affirmer d'accord), données du formulaire (Web3Forms, RGPD, CNIL), pas de cookie ni de mesure d'audience.
- **Maquettes :** à partir de ces retours, les pages Astro sont modifiées directement ; `port.cjs` (régénération depuis les maquettes) n'est plus à relancer, il écraserait ces changements.

## Ce qui reste au développeur

- **Transfert dans Astro :**
  - transférer les maquettes dans le projet Astro et découper en composants : scène, photos, dock, barre de contact, chat ;
  - retirer le panneau d'options et fixer les réglages choisis.
- **Liens à brancher :**
  - « M'écrire » vers le formulaire de contact existant ;
  - les cartes vers les pages de projet ;
  - l'avatar du dock vers `/a-propos`.
- **Performances :**
  - précharger le ciel et les coulisses ;
  - réduire la taille des images pour mobile (`srcset`) ;
  - mettre en pause la parallaxe hors écran.
- **Police chinoise :** charger un sous-ensemble limité aux quelques caractères utilisés, par exemple Noto Serif SC. La maquette utilise les polices du système.
- **Accessibilité :**
  - la scène est décorative (`aria-hidden`) ;
  - les cartes valeurs sont des boutons avec un libellé ;
  - le post-it caché est atteignable au clavier (Entrée ouvre le formulaire) ;
  - les post-it doivent rester lisibles sans être déplacés ;
  - le mouvement réduit doit être respecté partout.

## Questions ouvertes

- **Textes de la page À propos :** ils reprennent les notes d'Alizée en plus court. Ils sont à relire, surtout la phrase sur la médiation et celle sur le fil rouge.
- **Mentions légales :** à relire par Alizée (durée de conservation d'un an des messages, adresse de Vercel). Si elle facture en indépendante, ajouter le statut et le SIRET.
- **Pages projet :** faut-il ensuite harmoniser le corps des études de cas (couleurs propres à chaque projet, frise du CRM, etc.) ?

### Retours du 21 décembre 2026 (suite)

- Titres de partie : « Résumé du projet » et « Étude de cas » gardent le style du portfolio (serif Pphatton, fines lignes de part et d'autre). Seule la page Initiative a un titre dans le style de l'en-tête du Tracking Dashboard (« Résumé des projets de l'année », gras italique, ombre menthe), sans fond coloré ; son bouton devient « Voir les projets de l'année ».
- CRM : flèches précédent / suivant sur ordinateur. À partir de 1180 px, de part et d'autre de l'image, bien à l'écart de l'image et de la carte ; entre 768 et 1179 px, au-dessus de l'image à droite. Elles prennent la couleur du projet affiché.
- Photos du résumé : le paquet reste dans la colonne (il débordait à droite).
- Dock des pages projet : valeurs négatives écrites « -calc(…) » (invalides) corrigées, ce qui cassait la sortie des cartes du dossier et le survol de l'avatar ; survoler le dossier ouvert ne le referme plus. Barre d'outils de développement d'Astro désactivée (elle se plaçait sous le dock, en local).
- Barre du haut : CV et M'écrire seulement ; LinkedIn et Behance restent sur la page À propos, avec leur nom.
- À propos : badges retirés ; « Comment je travaille » puis « Ce qui me guide » ; parcours : « Formation Concepteur Designer UI » (au lieu de « Le passage au digital »), médiatrice retirée ; phrase de fin « Ce qui relie toutes ces étapes, c'est l'envie de comprendre les autres. » ; légende du fil rouge conservée (origine chinoise : Yue Lao).
- Expertises, roue des outils : logos officiels en couleur (public/images/tools). Centre : Figma. Anneau intérieur : Miro, Whimsical, Suite Adobe, Notion, Asana. Anneau extérieur : Jira, Mixpanel, GitHub, VS Code, Claude, Bolt (Cline retiré : peu utilisé en entreprise). Nom de l'outil au survol pour tous, Figma compris. HTML, CSS, Design Tokens, v0 et Google AI Studio retirés ; Maze non retenu.
- Pastilles CV et M'écrire en haut à droite : un seul composant (ContactLinks) pour l'accueil, Expertises et les pages projet, tailles sur l'échelle --u, police Plus Jakarta Sans ; identiques au pixel près.

### Accueil allégé (21 décembre 2026)

Retour : l'accueil paraît trop chargé ; du texte passe derrière d'autres éléments ; les cartes prennent trop de place. On garde le mouvement (parallaxe, vent, pétales).

- Lune : tous les cercles ont le centre de la lune et tournent sur eux-mêmes (rotation autour de 0,0 du dessin). La taille de la lune s'ajuste à la hauteur de l'écran pour que les cercles (rayon max 160/400) restent au-dessus de « Alizée Bompan ».
- Décor : 2 nuages au lieu de 5, plus de lanternes volantes, plus d'étoiles scintillantes ; pétales et parallaxe conservés. Branches un peu plus grandes (41vw) et moins coupées ; pendentif un peu plus grand et moins coupé (48vh, top -2vh, left 66 %).
- Cartes : en éventail, plus petites (15 % de la largeur) et à moitié cachées sous le bord ; elles s'écartent quand la souris approche. Le dock réduit reste seul au centre.
  - Par défaut : 3 à gauche, 2 à droite.
  - Variante « toutes à gauche » avec `?essai` (panneau en bas à gauche, `cartes=gauche`). À décider, puis retirer le panneau.
  - Décidé ensuite (même jour) : de part et d'autre. Le panneau d'essai est retiré.
- Corrigé : le titre « Projets » n'apparaît qu'une fois les cartes rangées ; le nom en haut à gauche n'apparaît qu'après la scène.
- À propos : la légende du fil rouge est remplacée par « 千里之行，始于足下 » (« Un voyage de mille li commence par un pas. », Laozi, Dao De Jing, chapitre 64 ; extrait, traduction maison).

### Finitions de l'accueil et du responsive (21 décembre 2026, suite)

- Lune : les ronds ne se déplacent plus dans l'écran, ils tournent seulement sur eux-mêmes autour de la lune (animation SVG `animateTransform`, centre 0,0 ; mise en pause si l'utilisateur réduit les animations). Les deux cercles en pointillé sont retirés.
- Cartes du hero : un premier clic soulève la carte pour la lire, un second clic ouvre le projet. Un clic ailleurs ou un défilement la repose.
- Pendentif : masqué sous 1100 px de large et en portrait (tablette, mobile), car il chevauchait la branche droite.
- Mobile : plus d'espace sous le chat (le socle de jade débordait sur le pied de page), sur l'accueil, À propos et Expertises.
- Pages projet, mobile : « Projet suivant » passe avant « Lire l'étude de cas complète », qui reste collé au contenu de l'étude.
- Flèches des boutons violets (« Voir le projet », « Lire l’étude de cas complète ») : flèche simple au trait de la librairie (24 px, épaisseur 2, bouts arrondis), affichée en 20 px. L’effet de verre est réservé aux pastilles en verre (CV, M’écrire, Tous les projets, Projet suivant).
- Pages projet : plus d’espace entre les photos et « Résumé du projet ».
- À propos : le fil rouge ressemble à un vrai fil (bord plus sombre, fibres torsadées, reflet, ombre légère, bouts arrondis). Le dessin n’est plus étiré selon la taille d’écran.

### Retours sur le lien de test (22 décembre 2026)

- « Explorer d'autres projets » : les ombres des cartes ne sont plus coupées (marge interne du carrousel élargie, sans laisser voir la carte suivante).
- Fin de page : plus d'espace sous le pied de page (13rem, 9.5rem sur mobile), pour que le dock se pose sur une zone vide.
- Initiative CRM : le bouton du haut devient « Voir le projet complet ». Les autres projets gardent « Lire l'étude de cas complète ».
- À propos : l'avatar est agrandi vers le bas, le buste n'est plus coupé net ; l'étoile violette est retirée.

### Version téléphone (22 décembre 2026)

- À propos : la photo d'Alizée (photo du CV, recadrée, sans métadonnées) remplace l'avatar illustré dans l'en-tête. Le dock garde l'avatar.
- Accueil : plus de débordement à droite (les cartes posées en bas élargissaient la page à 426 px, ce qui coupait CV et M'écrire). Sur téléphone, les cartes restent rangées dans la liste, sans vol ni éventail ; les montagnes sont retirées.
- Dock sur téléphone (`src/styles/dock-mobile.css`) : le dock d'ordinateur (dossiers + avatar), collé au bas de l'écran sur toute la largeur, toujours ouvert, réduit à 78 %. (Une barre flottante à tuiles a été essayée puis rejetée : jugée laide.)
- Initiative CRM : la barre Précédent / Suivant n'est plus collée en bas de l'écran.
- Boutons plus grands sur téléphone (48 px ; CV et M'écrire du haut en 44 px ; liens de contact d'À propos en 48 px). Chat un peu plus grand en bas de page.
- Accueil téléphone : le nom est centré dans l'écran ; « Projets » commence sous la scène, sur le fond neutre.
- À propos téléphone : bureau éparpillé comme sur ordinateur (positions --mx / --my), post-it déplaçables au doigt, le post-it vert caché sous un autre.
- CV et M'écrire en haut de l'écran : retirés sur téléphone (trop petits). Ils restent en grand dans l'en-tête d'À propos.
- Dock sur téléphone (essai demandé) : réduit en permanence en pilule à trois points ; un toucher l'ouvre (dock d'ordinateur collé en bas), il se referme au défilement, au toucher ailleurs ou avec Échap (`src/scripts/dock-mobile.ts`).
- Dock sur téléphone (décision finale) : même fonctionnement et mêmes couleurs que sur ordinateur. Accueil : pilule grise à points blancs en haut de page, dock ouvert dès qu'on descend ; autres pages : toujours ouvert. Ouvert, il est collé en bas sur toute la largeur. L'essai « réduit en permanence, ouvert au toucher » est abandonné.
- À propos, parcours : « Le dessin » retiré ; Master « Management et Commerce International, anglais et chinois » ; « Formation Concepteur Designer UI en alternance » (Webforce3, en alternance graphiste et community manager chez Quiz Coach) ; phrase de fin : « Chaque jour est l'occasion d'apprendre de nouvelles choses. Le fil conducteur de mon parcours, c'est l'envie de créer, d'imaginer, d'analyser et de comprendre le monde qui m'entoure. »
- Dock téléphone sur l'accueil : réduit dès l'arrivée (pas d'ouverture pendant l'intro) ; plus d'animation de largeur entre réduit et ouvert (elle faisait glisser la pilule à droite), simple montée en fondu à l'ouverture.
- Petites tablettes (641 à 900 px) : le chat passe en bas de page, centré, comme sur téléphone.
- À propos, tablette : le post-it le plus à droite ne sort plus du bureau (débordement de 11 px à 768 px).

## Retours du 23 décembre 2026 (branche feature/home-v3)

- **Hero :** une phrase courte sous « Product Designer UX UI », gris foncé, sur une ligne : « Je conçois des produits cohérents pour des humains qui ne le sont pas toujours. » Masquée sur téléphone (trop lourde sous le nom).
- **Qui je suis (accueil) :** nouvelle section après la grille, alignée sur la même largeur que « Projets » (72rem), sans carte ni ombre. Photo ronde (10rem, 7rem sur téléphone) centrée en hauteur avec le texte. Une phrase en grand (« Product Designer, j'ai passé deux ans… CRM… 900 commerciaux »), puis en petit le travail avec les développeurs, puis « Avant le design produit… » (langues, Chengdu, graphiste, ouverture aux autres, regard côté entreprise). Deux pastilles de verre, icône à droite : « En savoir plus sur moi » et « Voir les expertises ». Sur téléphone, photo et boutons centrés. Pas de deux-points ni de « dessiner » dans les textes. Ce texte n'est pas repris dans À propos (le fil conducteur couvre déjà le parcours).
- **Expertises, section « Méthodes » :** entre les vidéos et « Mes outils », deux colonnes de cartes de verre avec icône SVG animée en CSS (à l'apparition et au survol, rien si mouvement réduit). Gestion de projet et produit : Priorisation MoSCoW, User stories et job stories, Travail avec les développeurs. Recherche et évaluation : Entretiens utilisateurs, Tests utilisateurs, Audit ergonomique, Accessibilité (bonnes pratiques, pas « audit RGAA »). Écartés : Shape Up, design sprint, ateliers, tri par cartes, parcours (déjà dans les vidéos).
- **Chat (accueil, À propos, Expertises) :** composant `CatFeedback`. Indice au survol (« Un avis ? Cliquez sur moi ») ou, sur écran tactile, 4 s quand le chat apparaît. Au clic, une bulle propose « Envoyer un cœur » (un seul par visiteur, mémorisé dans le navigateur) ou « Laisser un mot » (anonyme). Envoi par Web3Forms vers la boîte d'Alizée, comme « M'écrire » ; pas de compteur public. Le chat arrête de flotter tant que la bulle est ouverte. La clé Web3Forms est maintenant dans `src/consts.ts`.
