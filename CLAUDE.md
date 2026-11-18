# Vitrine — Polyclinique des II Plateaux (proposition non officielle)

Vitrine **fictive** de 3 pages (Accueil, Contact, La clinique) pour présenter le travail d'Heliame Jocelyn, développeur, et attirer des clients. **Ce n'est pas le site officiel.** Aucun accord de la clinique n'est recherché (logos, photos, coordonnées) ; Heliame est joignable par WhatsApp (`developer` dans `site.ts`).

## Sources de vérité
- `docs/PRD — Refonte vitrine, Polyclinique des II Plateaux.md` : périmètre, public, garde-fous.
- `docs/design-system.md` (v3.1, avec la mise à jour du 18/11/2026 en tête) : couleurs, typo, composants, motion, ordre des sections. À suivre à la lettre.
- `docs/HANDOFF.md` : état courant. `docs/todo.md` : tâches restantes.

## Stack
Next.js 16 (App Router, `src/`), TypeScript, Tailwind v4, GSAP + ScrollTrigger, Manrope via `next/font`.
Style : « panneaux doux » (design-system v3.1, référence Dribbble choisie par Heliame). Les classes CSS maison sont dans `@layer components` (sinon elles écrasent les utilitaires Tailwind). Skills disponibles : impeccable (`.claude/skills/impeccable`), ui-ux-pro-max, gsap, ponytail (`.claude/skills/ponytail`, à appliquer sur toute tâche de code : solution la plus simple, pas d'abstraction inutile).
Si le CSS servi par `npm run dev` ne reflète pas les modifications : arrêter le serveur, supprimer `.next`, relancer.
**Next.js 16 a des changements incompatibles** : lire `node_modules/next/dist/docs/` avant d'utiliser une API que tu ne connais pas.

## Architecture
- `src/content/site.ts` : **unique** source du contenu factuel (coordonnées, spécialités, assureurs, FAQ). Rien dupliqué dans les pages.
- `src/app/globals.css` : tokens de direction artistique dans `@theme` (couleurs, polices, rayons, ombre) + classes `.btn`, `.display`, `.h2`, `.marquee`, `.drift-line`. Restyler = changer les tokens. Règles `.is-hscroll` et `.hero-frame` hors `@layer`, exprès.
- `src/components/` : une section = un composant. `Motion.tsx` centralise GSAP via attributs `data-*` (`data-hero-media`, `data-hero-title`, `data-hero-fade`, `data-reveal`, `data-reveal-img`, `data-stagger`, `data-parallax`, `data-speed`, `data-rise`, `data-words`, `data-drift`, `data-expand`, `data-stack`, `data-progress`, `data-hscroll`, `data-statement`, `data-figures`). `PageHero` = Hero des pages intérieures, `SkipLink` = lien d'évitement, `WhatsAppButton` = bouton du développeur.
- `ImageSlot` : emplacement de secours si un service n'a pas de photo. `Logo` : logo officiel tel quel.
- Icônes : `src/app/icon.png`, `apple-icon.png`, `favicon.ico` (symbole du logo, RGBA). `robots: noindex` dans `layout.tsx` (démonstration, ne doit pas se faire référencer à la place de la clinique).

## Règles non négociables
1. Zéro invention : aucun avis, tarif, nom de médecin, délai, numéro, e-mail ou statistique. Ce qui manque est laissé de côté. Depuis le 18/11/2026 (demande d'Heliame), plus aucune note « à valider / à confirmer / source officielle » ni mention « générée par IA » n'est affichée sur le site : ne pas les remettre.
2. Mention « Proposition de design non officielle » visible sur chaque page.
3. Logo original intact (pas de redessin, recoloration, ombre). Animation d'apparition autorisée par Heliame (18/11/2026) : dévoilement, mouvement, sans déformer ni modifier le logo.
4. Pas de stock photo présentée comme la clinique ; placeholders signalés.
5. Rouge `emergency` uniquement pour les urgences ; jamais de pulsation sur Urgences.
6. Mobile d'abord (375 px), puis 768, 1024, 1440. Contrastes AA, clavier, focus visibles.
7. Animations : `transform`/`opacity`, désactivées avec `prefers-reduced-motion`, contenu lisible sans JS, pas de scroll-jacking.
8. Pas de grille de cartes identiques, dégradés violets/bleus, glassmorphism, néons.
9. Ton : vouvoiement, phrases courtes. Français uniquement.

## Commandes
`npm run dev` (ou serveur `polyclinique-dev`, port 3100) · `npm run build` · `npm run lint`
Tests (serveur de production sur le port 3103 : `npm run build` puis `npm run start -- -p 3103`) : `SITE_URL=http://localhost:3103 node scripts/check-quality.mjs` (3 pages × 4 largeurs, mouvement réduit, clavier, sans JavaScript, console) et `node scripts/measure-lighthouse.mjs` (outils dans `/tmp/p2p-lighthouse`, à réinstaller si absents).

## Workflow
Finir une page avant la suivante. Avant d'annoncer « terminé » : build OK + captures à 375/768/1024/1440. Mettre à jour `docs/HANDOFF.md` et `docs/todo.md` en fin de session.
