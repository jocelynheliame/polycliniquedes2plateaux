# Polyclinique des II Plateaux — proposition de design (non officielle)

Vitrine de démonstration de 3 pages (Accueil, La clinique, Contact), réalisée par Heliame Jocelyn pour présenter son travail. Ce n'est pas le site de la clinique.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3100 via le serveur « polyclinique-dev », sinon port 3000
npm run build    # build de production (4 routes statiques)
npm run lint
```

Si le CSS servi par `npm run dev` ne reflète pas les modifications : arrêter le serveur, supprimer `.next`, relancer. Ne jamais lancer `npm run build` pendant que le serveur de développement tourne.

## Stack

Next.js 16 (App Router, `src/`), TypeScript, Tailwind v4, GSAP (ScrollTrigger, SplitText), Manrope via `next/font`.

## Où est quoi

- `src/content/site.ts` : unique source du contenu (coordonnées, services, FAQ, assureurs, textes de La clinique).
- `src/components/Motion.tsx` : toutes les animations, pilotées par des attributs `data-*`.
- `src/app/globals.css` : tokens de direction artistique (`@theme`) et classes maison.
- `docs/` : PRD, design system, `HANDOFF.md` (journal), `todo.md` (tâches).
- `CLAUDE.md` / `argent.md` : règles pour les agents (Claude, Codex).
