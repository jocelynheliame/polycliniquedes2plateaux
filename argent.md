# Instructions pour Codex

Avant toute action, lis OBLIGATOIREMENT `CLAUDE.md` à la racine du projet : c'est la source des règles du projet (zéro invention, mention « Proposition de design non officielle », logo intact, animations sans scroll-jacking, mobile d'abord, français uniquement, workflow de fin de session). Ce fichier renvoie lui-même aux skills à utiliser.

Puis lis, selon la tâche :
- `docs/PRD — Refonte vitrine, Polyclinique des II Plateaux.md` : périmètre et garde-fous.
- `docs/design-system.md` (v3.1) : couleurs, typo, composants, motion. À suivre à la lettre ; sa mise à jour du 18/11/2026 (en tête) prime : site fictif, aucune note « à valider / source / IA » affichée, aucune légende sur les photos.
- `docs/HANDOFF.md` (état courant) et `docs/todo.md` (tâches restantes).
- `.claude/skills/` : skills du projet (impeccable, ui-ux-pro-max, gsap, ponytail). Applique leurs consignes quand la tâche s'y rapporte. Pour tout travail de code, applique en priorité `ponytail` : la solution la plus simple qui fonctionne, sans abstraction ni option non demandée.

Les classes CSS maison vont dans `@layer components` (exceptions documentées dans `CLAUDE.md`). Les tests se lancent comme indiqué dans `CLAUDE.md` (« Commandes »). Si le CSS servi par `npm run dev` est périmé : arrêter le serveur, supprimer `.next`, relancer (port 3100).

## Résumé obligatoire dans `docs/HANDOFF.md`
À partir de maintenant, tout ce que tu fais doit être résumé dans `docs/HANDOFF.md`, à chaque fin de tâche, avant de répondre « terminé » :
- Ajoute une entrée datée en tête du fichier : ce qui est fait, fichiers créés ou modifiés (chemins), contrôles réalisés (build, lint, tailles 375/768/1024/1440, clavier, mouvement réduit), écarts et points « à valider ».
- Ne supprime pas l'historique : déplace ce qui est ancien sous « Historique ».
- Coche ou ajoute les tâches correspondantes dans `docs/todo.md`.
- Ne commite rien et ne pousse rien. Un autre agent relit ton travail à partir de ce résumé.

**Next.js 16 a des changements incompatibles** : lis `node_modules/next/dist/docs/` avant d'utiliser une API que tu ne connais pas.
