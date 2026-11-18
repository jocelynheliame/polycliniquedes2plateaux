# Mesures mobiles — 18 novembre 2026

## Mise à jour (Claude, après la refonte immersive et les corrections d'Heliame)

Production locale sur le port 3103, Lighthouse mobile, `node scripts/measure-lighthouse.mjs` :

| Page | Performance | Accessibilité | Bonnes pratiques | LCP | TBT |
| --- | --- | --- | --- | --- | --- |
| / | 98 | 100 | 100 | 0,9 s | 32 ms |
| /la-clinique | 100 | 96 | 100 | 0,75 s | 8 ms |
| /contact | 97 | 100 | 100 | 2,6 s | 6 ms |

SEO 63 sur les trois pages : uniquement « page bloquée à l'indexation », voulu (`robots: noindex`, la démonstration ne doit pas être référencée à la place de la clinique). L'accessibilité de `/la-clinique` perd 4 points pour un seul élément : le texte de mission qui s'allume mot à mot au défilement part à 16 % d'opacité (contraste 1,3 mesuré à l'état initial) ; l'effet est voulu.

Les mesures ci-dessous datent de la première série de Codex (avant refonte).

Production locale : `npm run build`, puis `npm run start -- --port 3103`. Lighthouse 13.6.0, Chrome installé sur la machine, profil mobile et ralentissement simulé par défaut. Performances et accessibilité mesurées ; ce ne sont pas des mesures terrain. Les CSS des rapports retenus répondent en HTTP 200 et leur rendu est contrôlé.

## Avant / après

| Page | État | Performance | Accessibilité | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| / | reference | 77 | 93 | 5.33 s | 81 ms | 0 |
| / | final | 95 | 100 | 2.96 s | 21 ms | 0 |
| /contact | reference | 100 | 100 | 0.75 s | 2 ms | 0 |
| /contact | final | 100 | 100 | 0.75 s | 2 ms | 0 |

L’objectif de 90 dans les deux catégories est atteint sur les deux pages. L’entrée conserve le filet et une transition vers la Hero : elle dure désormais 0,5 s, au lieu d’environ 2,35 s pour le rideau seul. Le logo reste statique. Les mouvements de la Hero et du défilement sont conservés en transform/opacity ; les masques animés, changements de largeur et de couleur ont été remplacés par des transformations et variations d’opacité. Les deux contrastes du panneau Services et les ARIA automatiques sur les éléments génériques ont été corrigés.

## Expériences indépendantes sur la référence avant correction

Le script `scripts/measure-lighthouse.mjs` utilise un navigateur neuf pour chaque essai. « Sans rideau » retire uniquement le rideau dans le navigateur de mesure. « Sans carte » remplace les réponses de Maps par une page vide ; rien de ce dispositif n'est livré dans l'application.

| Expérience | Performance | Accessibilité | LCP | TBT | Transfert Maps observé |
| --- | --- | --- | --- | --- | --- |
| temoin-accueil | 76 | 93 | 5.45 s | 106 ms | 466.4 Ko |
| sans-rideau-accueil | 91 | 93 | 3.07 s | 37 ms | 466.4 Ko |
| sans-carte-accueil | 92 | 93 | 3.03 s | 21 ms | 0.2 Ko |
| temoin-contact | 100 | 100 | 0.75 s | 2 ms | 468.7 Ko |
| sans-carte-contact | 100 | 100 | 1.38 s | 2 ms | 0.2 Ko |

Ces comparaisons ne s’additionnent pas et restent sensibles aux variations du laboratoire et aux services tiers. Le rapport réseau couvre aussi le passage d’accessibilité et ses déplacements dans la page : les ~466–469 Ko de Maps ne sont donc pas tous des octets du premier écran. Les 154 octets restants en mode « sans carte » correspondent à la réponse de remplacement, pas au service Maps.

## Corrections et choix

- Retenu : raccourcir l’entrée, rendre le logo statique, conserver la Hero animée et les reveals, améliorer les contrastes et éviter les attributs ARIA interdits. Le LCP simulé de l’accueil passe de 5,33 à 2,96 s.
- Carte : `loading="lazy"` conservé, itinéraire externe et carte disponibles sans JavaScript. Le seuil est atteint avec la carte existante.
- Proposition pour une optimisation complémentaire si les mesures terrain la justifient : charger l’iframe sur une commande explicite, avec la carte dans un fallback `<noscript>`. Cela réduit les ressources tierces sans supprimer la localisation ; ce changement d’interaction reste une proposition, pas une fonction ajoutée à cette intervention.
- Contact : mesure dédiée à 375 px avec CPU ralenti ×4 dans `screenshots/contact-production/opacite-reference.json` ; texte pâle pendant environ 415 ms. Aucun délai de plusieurs secondes constaté, donc durée `simple` de 0,7 s conservée. Le contrôle final figure également dans `screenshots/quality-verification.json`.

## Rapports et reproduction

- `reference-*.report.html/json` : références valides avant correction ; `final-*.report.html/json` : version livrée.
- `sans-*.report.html/json`, `temoin-*.report.html/json`, `experiments.json` : expériences et témoins.
- `invalides/` : deux essais d’un ancien serveur avec CSS HTTP 500, explicitement exclus. Leurs scores ne prouvent rien sur le site livré.
- Lighthouse a été installé uniquement dans `/tmp/p2p-lighthouse` ; aucune dépendance du projet ajoutée. CLI : `CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' node /tmp/p2p-lighthouse/node_modules/lighthouse/cli/index.js http://localhost:3103/ --only-categories=performance,accessibility --output=json --output=html --chrome-flags='--headless --no-sandbox'`.
