# todo

Règle : chaque agent (Codex, Claude) résume son travail dans `docs/HANDOFF.md` et met à jour ce fichier avant de dire « terminé ». Un élément passe de « À faire » à « En cours », puis à « Terminé ».
Dernière mise à jour : 18 novembre 2026 (Claude : audit code, tests et favicon).

---

## 1- En cours

Aucune tâche en cours.


---

## 2- À faire

Rien d'obligatoire : le site est une démonstration fictive, prête à être montrée.

### Idées (facultatif)
- [ ] Héberger la démonstration sur un domaine à part (qui n'imite pas celui de la clinique) pour la partager avec des clients
- [ ] Recadrer les photos des Hero de La clinique et de Contact sur mobile si besoin (non signalé par Heliame)
- [ ] Texte de mission qui s'allume mot à mot (`data-words`) : départ à 16 % d'opacité, contraste mesuré à 1,3 par Lighthouse à l'état initial (accessibilité de `/la-clinique` : 96). À remonter si l'effet peut être plus doux

---

## 3- Terminé

### 04/12/2026 — Page « non construite » (Claude)
- [x] Page 404 avec contact WhatsApp, e-mail et LinkedIn ; envoyée sur GitHub à la demande d'Heliame

### 18/11/2026 — Audit du code, tests, favicon (Claude)
- [x] Favicon, icône Apple et `icon.png` : symbole du logo ; pastille « N » de Next.js masquée (`devIndicators: false`)
- [x] Code nettoyé : CSS mort retiré, `SkipLink` factorisé, README réécrit, `.gitignore` OK, aucun `any`, `console`, `eslint-disable` ni `<img>` brut
- [x] Métadonnées : `robots: noindex` (démonstration), Open Graph, couleur de thème
- [x] Lighthouse mobile : accueil 98/100/100, La clinique 100/96/100, Contact 97/100/100 (performance / accessibilité / bonnes pratiques)
- [x] Mouvement réduit émulé, clavier (menu, onglets, FAQ, liens de La clinique), sans JavaScript, console : `scripts/check-quality.mjs` passe sur 3 pages × 4 largeurs
- [x] Tous les `.md` relus et mis à jour (CLAUDE, argent, README, design system, PRD, CREDITS, rapport Lighthouse)

### 18/11/2026 — Notes retirées, WhatsApp, Hero (Claude)
- [x] Notes « à valider / à confirmer / source officielle » et mentions « générées par IA » retirées du site
- [x] Bouton WhatsApp en bas à droite
- [x] Hero desktop : tête et visage entiers dans la carte

### 18/11/2026 — WhatsApp, onglets mobiles, Hero (Claude)
- [x] WhatsApp du développeur : bandeau du haut, bouton flottant, pied de page (lien fourni par Heliame)
- [x] Mobile : onglets des services sous le détail du service
- [x] Mobile : photo de la Hero recadrée (visage et blouse entiers)

### 18/11/2026 — Seconde série de corrections Heliame (Claude)
- [x] Plus aucune légende d'image (portrait du gérant compris)
- [x] « Défiler » retiré des Hero
- [x] Hero de l'accueil : carte image descendue sous le menu
- [x] Logo animé à l'ouverture et dans l'en-tête (autorisé par Heliame)
- [x] Chiffres clés animés au défilement (blocs inclinés qui se posent, chiffres qui comptent)

### 18/11/2026 — Corrections Heliame (Claude)
- [x] Photos latérales retirées (Hero de l'accueil, bloc « Un établissement ancré à Cocody »)
- [x] Toutes les étiquettes sur les photos retirées ; origine des images indiquée dans le pied de page
- [x] Chiffres clés en 4 blocs animés au lieu de lignes pleine largeur
- [x] Contact : numéros Standard et Mobile réduits
- [x] Photos du pied de page et du gérant recadrées (visages entiers)

### 18/11/2026 — Accueil immersif (Claude, retour client 50 %)
- [x] Hero desktop : la carte image s'ouvre jusqu'au plein écran au défilement, la feuille de contenu arrive ensuite
- [x] Accroche épinglée : les lettres s'allument, puis la photo de l'accueil sort de la pastille et remplit l'écran
- [x] Deux lignes géantes des services qui glissent en sens opposés
- [x] La clinique : photo du scanner en pleine largeur qui s'ouvre, parallaxe et profondeur
- [x] Chiffres clés : grandes lignes, chiffres qui montent et comptent (fin de la grille de cartes identiques)
- [x] Build et lint OK ; 1440 et 375 px contrôlés ; aucune erreur console ni débordement

### 18/11/2026 — Accueil : ouverture marquante rétablie (Claude)
- [x] Rideau : logo fixe (jamais animé), filet qui se trace, puis le rideau remonte comme un volet
- [x] Hero : l'image se découvre de bas en haut et dézoome, mots du titre qui montent, textes et photo flottante qui arrivent, en-tête qui descend (aussi sur les Hero de La clinique et Contact)
- [x] Accroche « Votre santé d'abord » : les lettres s'allument franchement au défilement (départ à 16 % d'opacité)
- [x] Changement de service : la nouvelle photo s'ouvre par un volet sur la précédente
- [x] Build et lint OK, aucune erreur console

### 18/11/2026 — Pages intérieures immersives (Claude)
- [x] Hero plein écran épinglée sur La clinique et Contact (`PageHero`), comme l'accueil : la feuille de contenu glisse par-dessus, l'image zoome, le titre monte mot à mot
- [x] La clinique : mission qui s'allume mot à mot, portrait du gérant épinglé avec parallaxe, ligne géante des valeurs qui glisse, parcours horizontal épinglé des valeurs (desktop) avec photo en parallaxe, axes qualité en cartes empilées, objectifs le long d'un trait qui se remplit
- [x] Contact : grands numéros, photo épinglée en parallaxe, adresse géante qui glisse, carte qui s'ouvre jusqu'au plein écran au défilement
- [x] Volets d'images (clip-path) rétablis sur tout le site ; parallaxe du pied de page réactivé sur les pages intérieures
- [x] Build et lint OK ; 375 et 1440 px contrôlés, aucun débordement, aucune erreur ni avertissement console sur les trois pages

### 18/11/2026 — Qualité (Codex)
- [x] Lighthouse mobile ≥ 90 (performance, accessibilité) sur l'accueil et Contact ; mesurer l'impact du rideau d'intro et de l'iframe Google Maps
- [x] Audit clavier complet de l'accueil (menu, onglets des services, FAQ) et test « mouvement réduit »
- [x] Contact : vérifier en production (`npm run build` puis `npm run start`) que les apparitions `data-reveal` ne laissent pas le texte pâle plusieurs secondes ; sinon raccourcir le délai du mode `simple` dans `Motion.tsx`
- [x] Skill `ponytail` : vérifier à la prochaine tâche de code qu'il est appliqué par Codex et Claude

### 18/11/2026 — La clinique (Codex)
- [x] **Page `/la-clinique`** — Codex
  - Présentation, mot du gérant (Dr Boris Paul-Émile, photo sur le site officiel), mission, valeurs, équipe dirigeante, politique qualité
  - Contenu repris du site officiel dans `src/content/site.ts` (rien dupliqué dans la page) ; ce qui manque est marqué « à valider »
  - Mêmes contrôles que Contact : build, lint, captures 375/768/1024/1440, clavier, mouvement réduit, sans JavaScript, console propre
  - Préchargement du lien « La clinique » réactivé dans Header/Footer


### Fondations
- [x] Projet Next.js 16, TypeScript, Tailwind v4, GSAP (ScrollTrigger + SplitText), Manrope
- [x] Conventions : `CLAUDE.md`, `argent.md` (seul fichier lu par Codex), `docs/`, skills (impeccable, ui-ux-pro-max, gsap, ponytail)
- [x] Contenu réel du site officiel dans `src/content/site.ts` (coordonnées, 13 services et chefs de service, FAQ, paiements, horaires, réseaux, rendez-vous)

### Accueil
- [x] Logo officiel, logos des 5 assureurs, photos réelles de l'accueil et du scanner (préservées)
- [x] 15 illustrations IA cohérentes, signalées « Illustration », documentées dans `CREDITS.md` (dont l'ophtalmologie)
- [x] Vraie carte Google Maps
- [x] Animations GSAP : rideau d'intro, Hero épinglée, reveals, parallaxe, panneaux, chiffres, boutons magnétiques
- [x] Erreur GSAP `ScrollTrigger.refresh` corrigée (parallaxe d'un conteneur masqué sous 1024 px) — Claude, 18/11
- [x] Mentions « Unsplash » devenues fausses remplacées par « générées par IA » (pied de page, badge, commentaires) — Claude, 18/11

### Contact (livrée par Codex, acceptée par Claude le 18/11)
- [x] Urgences en premier, coordonnées depuis `site.ts`, carte, itinéraire, rendez-vous
- [x] Formulaire « Formulaire de démonstration — envoi désactivé » : cinq champs, validation locale, aucun envoi ni stockage
- [x] Métadonnées, Header/Footer communs, lien Contact actif
- [x] Build et lint OK ; 375/768/1024/1440 sans débordement ni erreur console
- [x] Clavier, erreurs accessibles, mouvement réduit, sans JavaScript (Codex : `screenshots/contact-v1/verification.json`)
