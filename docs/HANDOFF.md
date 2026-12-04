# HANDOFF — état au 18 novembre 2026

> **Règle pour Codex** (voir `argent.md`) : à chaque fin de tâche, ajouter ici une entrée datée dans « Journal des interventions » (fait, fichiers, contrôles, écarts), sans effacer l'historique, puis mettre à jour `docs/todo.md`. Ne rien commiter.

## Journal des interventions (plus récent en haut)

### 04/12/2026 — Claude : envoi sur GitHub
- **À la demande d'Heliame :** commit et envoi sur `main` des quatre interventions ci-dessous (liens, portrait, e-mail, appel) ; les mentions « Non commité » sont dépassées.
- **Contrôles avant envoi :** lint, build de production, `scripts/check-quality.mjs` `passed`. Lighthouse non relancé.

### 04/12/2026 — Claude : bouton Appeler sur la page « non construite »
- **Demande d'Heliame :** ajouter l'appel, avec son numéro fourni dans la session.
- **Fait :** `developer.phone` dans `site.ts` ; bouton « Appeler » (`tel:`) et numéro affiché en clair dans `not-found.tsx`. Non commité.

### 04/12/2026 — Claude : lien E-mail de la page « non construite »
- **Signalé par Heliame :** le bouton E-mail n'ouvre pas l'application de messagerie. Le lien `mailto:` est correct ; sur son Mac, `mailto` est attribué au navigateur Dia.
- **Fait :** adresse e-mail affichée en clair sous les boutons (copiable en un clic), pour les visiteurs sans application de messagerie. Non commité.

### 04/12/2026 — Claude : portrait d'Heliame sur la page « non construite »
- **Demande d'Heliame :** « Vous avez un projet ? Contactez-moi » avec sa photo à droite (dessous sur mobile).
- **Fait :** `not-found.tsx` en deux colonnes ; `public/images/developpeur.webp` (900 px, métadonnées retirées) tirée de « Photo de profil - HELIAME JOCELYN » dans son Google Drive, avec son accord ; `developer.photo` dans `site.ts`.
- **Contrôles :** lint et typage OK ; rendu vérifié à 1440 et 375 px. Build de production non relancé. Non commité.

### 04/12/2026 — Claude : liens externes vers la page « non construite »
- **Demande d'Heliame :** les liens vers une page non construite doivent mener à la page « non construite ».
- **Fait :** nouvelle route `/page-non-construite` (réutilise `not-found.tsx`) ; `notBuilt` dans `site.ts` pour les boutons Rendez-vous, Facebook, Instagram, TikTok et les 4 liens de La clinique vers l'ancien site officiel (question ouverte ci-dessous : réglée). Ces liens s'ouvrent dans le même onglet (`next/link`).
- **Inchangés :** téléphones, e-mail de la clinique, itinéraire et carte Google Maps, WhatsApp / e-mail / LinkedIn du développeur.
- **Contrôles :** lint, build, `scripts/check-quality.mjs` `passed` ; clics vérifiés dans le navigateur, console sans erreur. Lighthouse non relancé.
- **Non commité.**

### 04/12/2026 — Claude : page « non construite »
- **Demande d'Heliame :** toute page manquante affiche « Cette page n'a pas été construite… » avec contact WhatsApp, e-mail et LinkedIn.
- **Fait :** `src/app/not-found.tsx` (404 de toute adresse inconnue, Header commun) ; `developer.email` et `developer.linkedin` dans `site.ts`. Aucun lien interne mort trouvé (menu, boutons, pied de page).
- **Contrôles :** lint, build, `scripts/check-quality.mjs` OK ; 404 à 375/768/1024/1440, avec et sans JavaScript, mouvement réduit, clavier.
- **Envoi :** commit et envoi sur GitHub (`main`) à la demande d'Heliame le 04/12/2026. Question ouverte : les 4 liens de La clinique vers l'ancien site officiel.

### 18/11/2026 — Claude : nettoyage des captures et des scripts anciens
- **Supprimés (accord d'Heliame) :** `screenshots/images-v2/`, `contact-v1/`, `la-clinique-v1/`, `audit-accueil/`, `contact-production/`, les rapports Lighthouse bruts (`*.html`, `*.json` hors `invalides/`), `_archives/` (ancienne accueil), et les scripts `capture-images-v2.mjs`, `prepare-images-v2.mjs`, `check-contact-v1.mjs`.
- **Conservé :** `screenshots/lighthouse/RAPPORT.md`, `screenshots/lighthouse/invalides/`, `screenshots/*-verification.json`. Le dossier `screenshots/` est exclu de Git (`.gitignore`), sauf `lighthouse/RAPPORT.md`.
- **Conséquence :** les mentions de ces dossiers plus anciens dans les entrées du journal ne pointent plus vers des fichiers. Les tests à relancer sont `scripts/check-quality.mjs` et `scripts/measure-lighthouse.mjs`.

### 18/11/2026 — Claude : audit du code, tests, favicon, mise à jour des .md
- **Favicon :** `src/app/icon.png` (512), `apple-icon.png` (180) et `favicon.ico` (16/32/48) générés depuis le symbole du logo (RGBA obligatoire pour Next), à la place de l'ancien favicon. La pastille « N » vue dans le coin était l'indicateur de développement de Next.js : masquée par `devIndicators: false` dans `next.config.ts` (n'existe pas en production).
- **Code :** CSS inutilisé `.outline-text` supprimé ; `SkipLink.tsx` factorisé (dupliqué dans les 3 pages) ; commentaire vide de `next.config.ts` retiré ; README réécrit ; métadonnées (`robots noindex`, Open Graph, `themeColor`) dans `layout.tsx`. Aucun `any`, `console.*`, `eslint-disable`, `@ts-ignore`, `<img>` brut ; tous les `target="_blank"` ont `rel="noopener noreferrer"`. `Motion.tsx` (530 lignes) reste un seul fichier commenté par section : le découper n'apporterait pas de gain net.
- **Tests (serveur de production, port 3103, Chrome local) :** `scripts/check-quality.mjs` passe : 3 pages × 375/768/1024/1440 sans débordement, 1 seul `h1`, aucune image cassée, aucune animation en cours en mouvement réduit émulé ; clavier (menu mobile, onglets flèches/Début/Fin, 6 accords FAQ, liens de La clinique dans l'ordre) ; sans JavaScript ; console sans erreur. Deux ajustements du script : les onglets sont maintenant sous le détail sur mobile (on les amène au centre avant de tester) et l'apparition échelonnée de 12 onglets prend ~1,3 s (attente 1,7 s). `scripts/measure-lighthouse.mjs` ne mesure plus que les 3 pages (anciennes expériences de Codex retirées). Lighthouse mobile : accueil 98 / 100 / 100, La clinique 100 / 96 / 100, Contact 97 / 100 / 100 (performance / accessibilité / bonnes pratiques) ; SEO 63 uniquement à cause du `noindex` voulu.
- **Point connu :** les 4 points d'accessibilité perdus par `/la-clinique` viennent du texte de mission qui part à 16 % d'opacité avant de s'allumer (contraste 1,3 à l'état initial). Effet voulu, noté dans `docs/todo.md`.
- **Docs :** `CLAUDE.md` (architecture, commandes de test, site fictif), `argent.md`, `docs/design-system.md` (note du 18/11 en tête), `docs/PRD`, `CREDITS.md`, `screenshots/lighthouse/RAPPORT.md`, `docs/todo.md` (tâches de validation avec la clinique retirées : site fictif).

### 18/11/2026 — Claude : notes retirées, WhatsApp à droite, cadrage Hero desktop
- **Notes retirées (demande d'Heliame) :** toutes les mentions « à valider / à confirmer / reprises du site officiel / source » et les mentions « générées par IA » sont supprimées des pages (Contact, La clinique, Hero, Spécialités, FAQ, Localisation, assurances, chiffres clés, pied de page). Le pied de page garde « Proposition de design non officielle, réalisée par Heliame Jocelyn. Ce site n'est pas le site de la … » (règle 2) et le lien WhatsApp. Liens vers les pages d'origine conservés mais renommés sans « officiel » (« Voir toute l'équipe », « Mission, vision et valeurs »). `CLAUDE.md` règle 1 mise à jour pour ne pas les remettre. Les notes des chiffres clés 28 et 5 sont vides (`KeyFigures.tsx` n'affiche une note que si elle existe). Les commentaires de code et `CREDITS.md` ne sont pas visibles du public et sont inchangés.
- **WhatsApp :** bouton flottant toujours en bas à droite (desktop : pastille avec « Écrire au développeur » ; mobile : rond).
- **Hero desktop :** la tête était coupée par le haut de la carte (image positionnée à 22 %). Image en `object-position` haut, décalée de 8 % vers le bas (`translate(29.5%, 8%)` dans `.hero-shift`, même valeur dans la timeline de `Motion.tsx` ; `x: 0, y: 0` obligatoires pour que GSAP n'additionne pas le décalage CSS). Vérifié à 1440×900 et 1850×1156.

### 18/11/2026 — Claude : WhatsApp du développeur, onglets mobiles, cadrage de la Hero
- **WhatsApp (proposition validée par Heliame, « développeur » et non « designer ») :** `developer` ajouté dans `src/content/site.ts` (lien `https://wa.me/message/XKHPMTX2PHP2K1`). Trois emplacements : bandeau du haut dans `Header.tsx` (« Écrire au développeur »), bouton flottant vert `src/components/WhatsAppButton.tsx` (desktop : pastille avec texte en bas à gauche ; mobile : pastille ronde à droite pour ne pas couvrir le contenu), ligne dans le mentions du pied de page (`Footer.tsx`). Liens en nouvel onglet avec mention `sr-only`. Les boutons « Rendez-vous » de la clinique ne sont **pas** touchés.
- **Services, mobile (`Specialties.tsx`) :** le détail du service s'affiche en haut et les onglets en dessous (`order-1/order-2`), pour changer de service sans remonter. Desktop inchangé (onglets au-dessus).
- **Hero de l'accueil, mobile (`Hero.tsx`) :** la photo n'est plus plein écran derrière le menu et le texte (visage et blouse étaient coupés) : elle occupe 60 % de la hauteur sous le menu, `object-position` en haut, estompée vers le texte. Desktop inchangé.
- **Contrôles :** build et lint OK ; console propre sur `/`, `/contact`, `/la-clinique` (onglet neuf) ; aucun débordement ; mobile 375 px et desktop 1440 px vérifiés.
- **Non vérifié :** les autres Hero (La clinique, Contact) n'ont pas été recadrés sur mobile ; Lighthouse, mouvement réduit et clavier (voir `docs/todo.md`).

### 18/11/2026 — Claude : seconde série de corrections Heliame
- **Légendes :** légende sous le portrait du gérant supprimée (`la-clinique/page.tsx`, `figure` → `div`). Plus aucune légende d'image sur le site. Les notes « à valider » des contenus (pas des images) restent, règle 1.
- **« Défiler » :** indicateur retiré des Hero (`Hero.tsx`, `PageHero.tsx`) et animation CSS `scroll-cue` supprimée.
- **Hero de l'accueil :** la carte image descend sous le menu (haut à 144 px au lieu de 116, dans `.hero-frame` et dans `frame()` de `Motion.tsx`).
- **Logo animé (règle 3 assouplie par Heliame, `CLAUDE.md` et `docs/design-system.md` mis à jour) :** rideau = logo dévoilé de gauche à droite en montant, puis il s'efface avant que le rideau remonte ; en-tête = logo dévoilé de gauche à droite à chaque chargement (`data-header-logo`). Logo jamais déformé ni recoloré.
- **Chiffres clés :** animation liée au défilement : les 4 blocs arrivent d'en bas, inclinés et décalés, puis se posent à plat (`scrub`) ; à 65 % de l'écran, chiffres qui montent et comptent, libellés qui arrivent.
- **WhatsApp :** lien fourni par Heliame (`https://wa.me/message/XKHPMTX2PHP2K1`), intégration proposée, **en attente de validation**, rien n'est codé.
- **Contrôles :** build et lint OK ; rideau, Hero et chiffres vérifiés à 1440 px ; aucun débordement à 375 px.

### 18/11/2026 — Claude : corrections demandées par Heliame
- **Photos latérales retirées :** photo flottante de la Hero (`Hero.tsx`, code GSAP `data-hero-float` supprimé) et photo en profondeur du bloc « Un établissement ancré à Cocody » (`ClinicPreview.tsx`).
- **Étiquettes retirées partout :** `Photo.tsx` n'affiche plus de badge (prop `badge` supprimée), badges de `Hero.tsx` et `PageHero.tsx` supprimés, légende de l'accroche (`Statement.tsx`) supprimée, règle CSS `[data-photo-badge]` retirée. L'origine des images reste indiquée dans le pied de page (« Les autres images sont des illustrations générées par IA… »). La légende sous le portrait du gérant (source et « usage à valider ») est conservée : c'est un texte, pas une étiquette sur la photo.
- **Chiffres clés (`KeyFigures.tsx`) :** les grandes lignes pleine largeur sont remplacées par 4 blocs de largeurs et tons différents (vert profond, menthe, pêche, ciel ; mobile : 1 + 2 + 1). Animation à l'entrée, une seule fois : volet de bas en haut en cascade, chiffre qui monte et compte, libellé qui arrive ; profondeur `data-speed` sur desktop.
- **Contact :** numéros Standard et Mobile ramenés de ~70 px à 26 px (mobile) / 34 px (desktop), interlignes réduits.
- **Recadrages :** pied de page en cadre carré sans débord de parallaxe (`object-[38%_center]`), tête et buste entiers ; portrait du gérant en 4:3 sans débord de parallaxe, visage entier.
- **Contrôles :** build et lint OK ; captures 1440 (accueil, Contact, gérant, pied de page) et 375 px (chiffres) ; aucun débordement.

### 18/11/2026 — Claude : accueil rendu immersif (retour client 50 %)
- **Demande :** Heliame donne 50 % à l'accueil : il veut un site immersif, animé au défilement, avec parallaxe.
- **Hero (`Hero.tsx`, `Motion.tsx`, `globals.css`) :** sur desktop, l'image est en plein cadre, découpée en carte à droite (`.hero-frame` en `clip-path`, `.hero-shift` pour centrer le sujet). Au défilement, la carte s'ouvre jusqu'au plein écran pendant que le texte s'efface ; la feuille de contenu arrive 60 % d'écran plus tard (`marginTop` posé par GSAP, retiré avec le contexte). Mobile et pages intérieures inchangés (branche `else`).
- **Accroche (`Statement.tsx`) :** section épinglée (+160 %) ; les lettres s'allument, puis la vraie photo de l'accueil sort de la pastille et remplit l'écran (`data-statement-fill`, `clip-path` calculé depuis la pastille), avec la légende « photo de la clinique ». `refreshPriority: 1` pour que les déclencheurs suivants tiennent compte de l'épinglage.
- **Nouveau :** deux lignes géantes des noms de services (issus de `services`) qui glissent en sens opposés, entre l'accroche et Spécialités (`page.tsx`, décoratif `aria-hidden`).
- **La clinique (`ClinicPreview.tsx`) :** photo réelle du scanner en pleine largeur qui s'ouvre jusqu'au plein écran (`data-expand`) avec parallaxe ; photo de l'accueil en profondeur ; carte de texte en vitesse différente.
- **Chiffres clés (`KeyFigures.tsx`) :** grille de 4 cartes identiques remplacée par de grandes lignes (titre ajouté « La clinique en quatre repères. ») ; le chiffre monte de son masque et compte au défilement (valeurs numériques seules), libellé qui glisse. Valeur exacte en `sr-only`.
- **Contrôles :** build (4 routes) et lint OK ; captures 1440 et 375 px (Hero, accroche, lignes, clinique, chiffres) ; défilement complet de `/`, `/la-clinique`, `/contact` sans erreur console ; aucun débordement horizontal (un débordement à 375 px dû au glissement des libellés a été corrigé par `overflow-hidden` sur les lignes).
- **Note de test :** quand le panneau navigateur est masqué, GSAP ne tourne pas (rAF gelé) ; les valeurs lues en JS restent figées. Prendre une capture force le rendu.
- **Non vérifié :** Lighthouse (l'image de la Hero est désormais chargée en `100vw` sur desktop, et la photo de l'accueil en plein écran est détectée comme LCP en défilant), mouvement réduit émulé, clavier.

### 18/11/2026 — Claude : ouverture de l'accueil rétablie
- **Demande :** Heliame veut aussi une ouverture marquante sur l'accueil (adoucie plus tôt par Codex pour Lighthouse).
- **Fait (`src/components/Motion.tsx`) :** rideau = filet qui se trace puis volet qui remonte (`yPercent: -100`), logo fixe conformément à la règle 3 ; Hero = `clip-path` de bas en haut (`clearProps` en fin), image qui dézoome de 1,3, mots du titre (1,1 s), `data-hero-fade` et photo flottante qui arrivent depuis l'invisible, en-tête qui descend. Accroche : opacité de départ des lettres 0,16 (au lieu de 0,65). `src/components/Specialties.tsx` : volet `clip-path` depuis la droite au changement de service. `IntroCurtain.tsx` : commentaire mis à jour.
- **Contrôles :** build (4 routes) et lint sans avertissement ; à 1440 px, rideau puis Hero complète, accroche qui s'allume, volet visible en plein changement de service, aucune erreur console.
- **Risque connu :** Lighthouse performance de l'accueil probablement en baisse (rideau ~2 s une fois par session, image masquée pendant le volet). À re-mesurer, voir `docs/todo.md`. Contraste de l'accroche signalable par les audits pendant l'animation.

### 18/11/2026 — Claude : La clinique et Contact rendues immersives
- **Contexte :** retour client à 50 % sur les pages livrées par Codex (trop statiques : mode `simple` de `Motion.tsx` limité à des fondus). Demande : site immersif, animé au défilement, avec parallaxe.
- **Fait :** nouveau composant `src/components/PageHero.tsx` (Hero plein écran épinglée, mêmes attributs que l'accueil). `Motion.tsx` : mode `simple` supprimé, toutes les pages utilisent le même chef d'orchestre ; sélecteurs absents ignorés (`has()`), volets `clip-path` des images rétablis, nouveaux effets `data-words` (mots qui s'allument), `data-drift` (ligne géante qui glisse), `data-expand` (fenêtre qui s'ouvre au plein écran), `data-stack` (cartes empilées), `data-progress` (trait qui se remplit), `data-hscroll` (parcours horizontal épinglé, desktop, avec `containerAnimation` pour la parallaxe interne et `refreshPriority`).
- **Pages :** `src/app/la-clinique/page.tsx` (Hero scanner réel, manifeste mission, gérant épinglé, valeurs en parcours horizontal, équipe, qualité en cartes empilées) et `src/app/contact/page.tsx` (Hero accueil réel, urgences, grands numéros, adresse qui glisse, carte qui s'ouvre). Contenu inchangé, toujours issu de `site.ts`, mentions « à valider » conservées. `Footer.tsx` : parallaxe réactivé partout.
- **CSS :** `.drift-line` dans `@layer components` ; règles `.is-hscroll` volontairement hors calque (sinon écrasées par les utilitaires `grid`/`container-page`). Sans JavaScript ou en mouvement réduit, les valeurs restent empilées.
- **Contrôles :** `npm run build` (4 routes statiques) et `npm run lint` sans avertissement ; captures navigateur à 1440 et 375 px des deux pages ; défilement complet des trois pages sans erreur ni avertissement console ; aucun débordement horizontal.
- **Non vérifié :** Lighthouse après refonte, émulation réelle de `prefers-reduced-motion`, parcours clavier complet des pages intérieures (voir `docs/todo.md`). Accueil non modifié hors volets d'images : son intro reste celle adoucie par Codex.

### 18/11/2026 — Codex : qualité et production validées (tâches 2 à 4)
- **Résultat :** Lighthouse mobile final **accueil 95 performance / 100 accessibilité**, **Contact 100 / 100**. CSS HTTP 200 contrôlé ; rapports HTML/JSON, scores et méthodologie dans `screenshots/lighthouse/` (`RAPPORT.md`, `scores.json`). Référence valide avant correction : accueil 77/93, Contact 100/100. Les deux anciens essais sur un serveur avec CSS HTTP 500 sont isolés sous `invalides/` et ne servent à aucune conclusion.
- **Impact mesuré :** essais indépendants avec/sans rideau et avec/sans Maps (`experiments.json`). Le rideau pénalisait le rendu principal ; sa neutralisation de test faisait passer le LCP simulé d'environ 5,45 à 3,07 s. Les requêtes Maps représentent environ 466–469 Ko sur l'ensemble de la mesure, dont le passage d'accessibilité qui défile la page. Les gains des expériences ne s'additionnent pas. Carte conservée en `loading="lazy"` ; proposition d'affichage sur commande avec fallback sans JavaScript documentée, sans nouvelle interaction imposée.
- **Corrections :** entrée raccourcie à 0,5 s, logo statique ; transforms/opacité pour les reveals, changement de service et accroche ; correction des deux contrastes du panneau Services et des ARIA automatiques sur les éléments génériques de SplitText. Menu animé avec transformations, défilement et transitions coupés en mouvement réduit. Le rideau de secours ne peut plus intercepter les clics sans JavaScript ; masquage explicite en mouvement réduit, y compris lorsque JavaScript est désactivé. Doublons du marquee masqués dans ce mode.
- **Fichiers modifiés :** `src/components/Motion.tsx`, `IntroCurtain.tsx`, `Specialties.tsx`, `Header.tsx`, `Hero.tsx`, `Photo.tsx`, `Statement.tsx` (tous sous `src/components/`), `src/app/globals.css`. Les modifications de préchargement concernent aussi `src/components/Footer.tsx`. Nouveaux scripts : `scripts/check-quality.mjs`, `scripts/measure-lighthouse.mjs`. Aucun paquet applicatif ajouté : Lighthouse 13.6.0 installé dans `/tmp/p2p-lighthouse`.
- **Contrôles :** dernier `npm run build` et dernier `npm run lint` sans avertissement ; `npm run start -- --port 3103`. `screenshots/quality-verification.json` : 12 vues (trois routes × 375/768/1024/1440), zéro débordement, image cassée ou erreur console. Quatre audits clavier de l'accueil (375/1440, normal/réduit) : ouverture/fermeture du menu à Entrée, Échap avec focus restitué, flèches/Home/End des douze onglets, six FAQ à Entrée/Espace, focus visibles. Les cinq liens du contenu de La clinique sont atteints par Tabulation.
- **Contact en production :** à 375 px et CPU ralenti ×4, titre pâle pendant **398 ms** environ (référence dédiée 415 ms) ; durée `simple` de 0,7 s conservée, aucun retard de plusieurs secondes. Les six scénarios sans JavaScript (trois routes, mouvement normal/réduit) passent, avec contrôle que le rideau ne recouvre pas les boutons de l'accueil.
- **Captures et preuves :** `screenshots/la-clinique-v1/`, `screenshots/audit-accueil/`, `screenshots/contact-production/` ; quatre Hero et quatre pages complètes par dossier, variantes sans JavaScript et capture de Contact en mouvement normal. `screenshots/assets-verification.json` confirme les 24 médias préservés. Revue de La clinique : **disposition: ship**, portée statique, dans `screenshots/la-clinique-v1/revue.md`.
- **Liste et écarts :** les trois tâches qualité et la vérification Ponytail passent de « 1- En cours » à « 3- Terminé » avec date. Les sections « Contenu à obtenir » et « Avant publication » sont préservées. Aucun écart fonctionnel restant pour les quatre tâches ; le détecteur Impeccable demeure indisponible (lecture/revue manuelle, pas de faux résultat annoncé). Les scores Lighthouse sont des mesures locales, pas des données terrain.
- **À valider / restant :** accord public sur le portrait, les logos et photos ; noms/fonctions et synthèses institutionnelles, coordonnées et orthographe de l'e-mail, horaires spécifiques de l'accueil. Photos réelles des équipes et hébergement de démonstration restent à obtenir. Aucun commit ni push.


### 18/11/2026 — Codex : page La clinique et reprise des contrôles de qualité
- **Fait :** `/la-clinique` créée avec présentation, résumé identifié du mot du gérant, son vrai portrait, mission/vision/valeurs, neuf dirigeants et politique qualité. Données ajoutées dans `src/content/site.ts` à partir des quatre rubriques officielles ; aucun nom ni titre déduit. Préchargement des navigations réactivé, puisque la route existe.
- **Fichiers :** `src/app/la-clinique/page.tsx`, `src/content/site.ts`, `public/images/clinique/gerant.webp`, `CREDITS.md`, `docs/la-clinique-design.md` ; réutilisation des composants `Header.tsx`, `Footer.tsx`, `Photo.tsx`, `Motion.tsx`. Le style limité à Contact est partagé avec les pages intérieures via `.inner-page` dans `src/app/globals.css` et `src/app/contact/page.tsx`.
- **Sources :** https://polyclinique2plateaux.com/mot-du-gerant/ ; https://polyclinique2plateaux.com/mission-valeurs/ ; https://polyclinique2plateaux.com/equipe-dirigeante/ ; https://polyclinique2plateaux.com/politique-qualite/ (consultées le 18/11/2026). Portrait 800×490 téléchargé sans modification depuis le site officiel ; provenance dans `CREDITS.md`.
- **Contrôles de page :** build/lint sans avertissement ; captures 375/768/1024/1440 dans `screenshots/la-clinique-v1/`, aucun débordement ni image manquante. Revue déléguée Impeccable : `disposition: ship`, aucun correctif matériel, au périmètre des huit captures et de la fidélité statique. Le contrôle final commun clavier/mouvement réduit/sans JavaScript est en cours avec les autres pages.
- **Skills :** Ponytail appliqué ; système v3.1 préservé, aucune nouvelle dépendance applicative. Moteur/détecteur Impeccable indisponibles ; lecture directe du contexte et revue des fichiers/captures, sans inventer de résultat du détecteur.
- **À valider :** droit à l’image du portrait, maintien des fonctions de direction, formulation des synthèses et usages publics des logos/photos. Les synthèses sont signalées et les sources restent accessibles. Aucun label ni certification ajouté.
- **Liste :** page déplacée de « 1- En cours » vers « 3- Terminé » ; les trois tâches qualité et la vérification du skill sont déplacées de « 2- À faire » vers « 1- En cours ». Les tâches de contenu à obtenir et de publication restent intactes.


### 18/11/2026 — Revue de la page Contact par Claude (chef de projet)
- **Verdict : Contact accepté**, avec deux corrections de Claude et une réserve.
- Contrôles refaits par Claude : `npm run build` et `npm run lint` sans avertissement (routes `/`, `/contact`, `/_not-found` prérendues) ; `/contact` à 375, 768, 1024 et 1440 px : aucun débordement horizontal, aucune image cassée, un seul `h1`, mention « Proposition de design non officielle » visible, « Formulaire de démonstration — envoi désactivé » présent, carte avec titre accessible, aucune erreur console dans un onglet neuf. Lecture du code de `src/app/contact/page.tsx` et `src/components/ContactForm.tsx` : coordonnées issues de `site.ts`, rouge réservé aux urgences, bouton du formulaire de type `button`, aucun envoi.
- Corrigé par Claude : (1) erreur GSAP `Cannot read properties of undefined (reading 'end')` : le parallaxe de la photo de la FAQ partait d'un conteneur `hidden lg:block` masqué sous 1024 px ; garde ajoutée dans `src/components/Motion.tsx` (parent sans `getClientRects`). (2) Textes faux « Unsplash » remplacés par « générées par IA » dans `src/components/Footer.tsx`, `src/components/Photo.tsx` (infobulle du badge) et le commentaire de `src/content/site.ts`.
- Configuration : `agentRules: false` dans `next.config.ts` (Next ne recrée plus `AGENTS.md`) ; `argent.md` est le seul fichier d'instructions agents, il renvoie à `CLAUDE.md`, aux docs et aux skills (dont `ponytail`, installé dans `.claude/skills/ponytail/`). `todo.md` et `HANDOFF.md` déplacés dans `docs/`.
- Réserve : les apparitions de Contact paraissent lentes en mode dev (texte pâle plusieurs secondes à 375 px) ; à confirmer en production (voir `docs/todo.md`).
- Prochaine tâche : page `/la-clinique` (Codex).

## Fait
- Next.js 16, TypeScript, Tailwind v4, GSAP 3.15 (ScrollTrigger + SplitText). Build, lint et types OK.
- **Contenu réel** repris du site officiel dans `src/content/site.ts` : téléphones (urgences +225 27 22 41 33 34, standard, mobile), e-mail, 13 services et chefs de service, 28 spécialités, FAQ officielle, paiements, horaires de visite, réseaux sociaux, rendez-vous AfriDoctor. Tout reste « à confirmer avec la clinique ».
- **Visuels V2** : vrai logo, logos des 5 assureurs et photos réelles de l'accueil et du scanner préservés à l'identique (SHA-256 vérifiés). Les 14 illustrations ont été remplacées par une famille générée par IA ; une quinzième a été ajoutée pour l'ophtalmologie. Lumière tropicale douce, personnes noires d'Afrique de l'Ouest, tons teal/menthe/pêche. Ce sont des personnes et lieux fictifs, jamais des photos de l'établissement. Prompts complets dans `CREDITS.md`.
- **Accueil immersif** (`Motion.tsx`) :
  - Rideau d'intro court (logo statique + ligne), une fois par session, puis ouverture de la Hero par transformations et dézoom, mots du titre qui montent ; en-tête statique.
  - Hero épinglée : au défilement, le contenu glisse par-dessus comme une feuille, la Hero s'assombrit, l'image zoome, la photo flottante monte plus vite (profondeur).
  - Titres ligne à ligne (SplitText), reveals d'images, parallaxe, panneaux qui se posent, chiffres qui montent, accroche dont les lettres deviennent opaques, bloc final qui s'élargit, boutons magnétiques (souris).
  - Changement de service : fondu et translation de la nouvelle photo sur la précédente.
  - `prefers-reduced-motion` : tout est désactivé, rideau retiré. Sans JavaScript : contenu visible, rideau masqué par CSS après 3 s.
- Carte Google Maps réelle intégrée (chargement différé).
- **Page `/la-clinique` livrée** : données officielles dans `site.ts`, portrait authentique du gérant, orientations, neuf dirigeants et politique qualité ; sources et validations visibles.
- **Qualité validée le 18/11** : Lighthouse mobile 95/100 sur l’accueil et 100/100 sur Contact ; clavier normal/réduit et lecture sans JavaScript contrôlés, voir dernier journal.
- **Page `/contact` livrée** : hero court, urgences en premier, coordonnées issues de `site.ts`, carte commune, itinéraire et rendez-vous externes, formulaire de démonstration sans envoi. Contact actif dans les navigations communes. Métadonnées françaises et mention non officielle visibles.
- **Contact vérifié** : build et lint sans avertissement ; captures à 375/768/1024/1440 px dans `screenshots/contact-v1/`. Aucun débordement horizontal, aucune erreur console ni image manquante. Champs parcourus au clavier avec focus visibles de 3 px, erreurs liées via `aria-describedby`, mouvement réduit et fonctionnement sans JavaScript contrôlés. L'essai du formulaire ne produit aucune requête ni écriture dans localStorage/sessionStorage. Détails dans `screenshots/contact-v1/verification.json`.
- Vérifié à 375, 1024 et 1440 px : pas de débordement, aucune erreur console.
- Archives : `_archives/accueil-v1-sonnet.tar.gz`. La version alternative Codex a été supprimée à la demande du client ; la version Claude à la racine est conservée.

## À faire valider avec la clinique
- Usage public du logo, des logos d'assureurs et des photos du site officiel.
- Coordonnées (l'e-mail officiel s'écrit « polyclnique2pltx@… », orthographe à confirmer).
- Accroches « Vos soins, notre présence. Jour et nuit. » et « Votre santé d'abord ».
- Descriptifs généraux des services.

## Pas encore fait
- Hébergement de démonstration.

## Pièges connus
- Disque externe : si le CSS servi par `npm run dev` est périmé, arrêter le serveur, supprimer `.next`, relancer.
- L'intro est mémorisée en `sessionStorage` (`p2p-intro-vue`) : la vider pour la revoir.

## Livraison des illustrations V2
- Périmètre limité aux JPG, aux textes alternatifs français et à la photo ajoutée au service Ophtalmologie. Aucun composant, style, animation ou texte éditorial modifié ; preuve dans `screenshots/images-v2/verification.json` (29 fichiers sources/protégés comparés).
- 15 JPEG qualité 78, dimensions demandées, 125 à 304 Ko par image. Colorimétrie commune via `scripts/prepare-images-v2.mjs` ; manifeste des générations et rapport des exports dans `screenshots/images-v2/`.
- `npm run build` et `npm run lint` passent, sans avertissement ESLint.
- Captures de production à 375/768/1024/1440 px : Hero, douze services sélectionnés, aperçu clinique, FAQ et footer. Planche contact : `screenshots/images-v2/planche.jpg`. Aucun débordement horizontal, aucune image manquante ni erreur JavaScript dans les quatre sessions en mouvement réduit (voir `browser-report.json`).
- Réserve visuelle : le cadrage existant de la chirurgie est serré sur les soignants ; la scène reste identifiable. La mise en page a été conservée conformément à la demande.
- Attribution historique « Unsplash » encore présente dans le texte du footer et les infobulles : conservée car les textes et composants étaient hors périmètre. Les crédits V2 identifient explicitement chaque image comme générée par IA.
- Les pages Contact et La clinique restent hors de cette intervention consacrée aux images.

## Livraison Contact V1 — fichiers et limites
- Créés : `src/app/contact/page.tsx` (page serveur et metadata), `src/components/ContactForm.tsx` (vérification locale des cinq champs), `scripts/check-contact-v1.mjs` (captures et contrôles navigateur).
- Adaptés : `src/components/Header.tsx` et `src/components/Footer.tsx` (prop optionnelle `activeHref`), `src/components/Location.tsx` (export de la carte existante `ClinicMap`, même rendu sur l'accueil), `src/components/Motion.tsx` (mode optionnel `simple`, réservé aux reveals transform/opacity de Contact), `src/components/Photo.tsx` (attribut pour le contraste local des badges), `src/app/globals.css` (classes Contact uniquement dans `@layer components`).
- `src/app/page.tsx`, `src/content/site.ts` et tous les médias sont inchangés (empreintes comparées au début de l'intervention). Aucun nouveau paquet. Aucun commit ni push.
- Le bouton « Tester l’envoi » reste actif, de type `button` pour empêcher aussi un envoi HTML sans JavaScript. Validation et erreurs sont locales ; le statut ne prétend jamais qu'un message est parti. Aucun endpoint, appel externe ou stockage du formulaire. La carte et les liens externes restent des ressources distinctes du formulaire.
- À valider avec la clinique : coordonnées, orthographe de l'e-mail, localisation, horaires spécifiques de l'accueil et autorisation des visuels/logos. Les horaires d'ouverture et de visite connus proviennent de `site.ts` ; les horaires spécifiques de l'accueil sont explicitement « à valider ».
- Aucun écart de direction artistique pour Contact : Manrope, panneaux et pilules v3.1, palette existante, marges mobiles 20 px, aucun nouveau rouge hors urgences. Hero court conformément au brief Contact. Les mentions historiques du footer commun ne sont pas réécrites.
- Les captures complètes peuvent montrer la carte hors écran sans ses tuiles à cause du rendu différé de Google Maps dans Chrome ; les fichiers `*-carte.png` documentent son affichage dans la zone visible.
