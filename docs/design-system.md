# Design system — Polyclinique des II Plateaux

**Version :** 3.1 — Direction « Une présence qui rassure »  
**Statut :** proposition non officielle · démonstration fictive  
**Périmètre :** Accueil, La clinique, Contact · Mobile-first : 375 px  
**Destination :** référence de conception et d'intégration pour Claude Code

> **Mise à jour du 18/11/2026 (décisions d'Heliame, elles priment sur le reste du document).** Le site est une **démonstration fictive** pour présenter un travail : aucun accord de la clinique n'est recherché (logos, photos, coordonnées). En conséquence :
> - plus aucune note « à valider / à confirmer / source officielle » ni mention « générée par IA » sur le site ; plus aucune légende ni étiquette sur les photos ;
> - le logo peut être animé à l'apparition (jamais déformé ni recoloré) ;
> - motion immersive : Hero épinglée dont la carte image s'ouvre au plein écran, accroche épinglée dont la photo remplit l'écran, lignes géantes qui glissent, parcours horizontal (desktop), cartes empilées, carte Google qui s'ouvre, chiffres qui comptent ; tout en `transform`/`opacity`/`clip-path`, coupé en mouvement réduit ;
> - contact du développeur : lien WhatsApp (bandeau du haut, bouton flottant en bas à droite, pied de page), jamais sur les boutons de la clinique ;
> - mobile : détail du service au-dessus, onglets dessous ; photo de la Hero cadrée sous le menu.

> **Ambition :** la prestance d'une institution médicale, la chaleur d'un établissement proche des patients et la fluidité d'une expérience digitale contemporaine.
>
> Ce document fixe des **règles de design**, pas une maquette rigide. L'intégration doit rester originale, cohérente et exigeante. Les informations de santé et les actions essentielles priment toujours sur l'effet visuel.

## Révision v3.1 — style « panneaux doux » (17 nov. 2026)

Heliame a choisi comme référence visuelle la maquette Dribbble « Healthtech Website Design » ([lien](https://dribbble.com/shots/26881314-Healthtech-Website-Design)). Cette révision **remplace** les points suivants de la v3.0, le reste (couleurs de marque, zéro invention, accessibilité, ordre des sections) reste en vigueur :

- **Typographie** : Manrope seule, graisse 400–500 pour les titres (tracking ≈ −0.04em). Source Serif 4 est abandonnée.
- **Formes** : grands panneaux arrondis (24 px mobile, 36 px desktop) sur fond `page` `#E8EEEC` ; boutons et rangées en **pilule** (rayon 999 px). Remplace « rayon 6 px, pas de pilules ».
- **Boutons** : primaire = sauge `#C7E3D0` + texte `#073D40` ; secondaire = contour `#073D40` ; urgences = `#A63832`.
- **Surfaces pastel** pour les chiffres clés : menthe `#D3E8DB`, pêche `#F5E4D2`, ciel `#D9E7EE`, brume `#E0E6E8`.
- **Hero** : grand panneau arrondi plein cadre, titre en bas à gauche, pastille « Ouvert 24h/24, 7j/7 », carte blanche « Nous trouver ».
- **Bandeau d'assurances** : pilules blanches défilantes. **Bandeau fantôme** « Votre santé d'abord » (accroche à valider).
- **Plus de sur-titres** (« eyebrow ») au-dessus des titres.

## 1. Principes non négociables

1. **Architecture éditoriale.** Grands titres, photographie généreuse, compositions asymétriques, séparateurs discrets et alternance de surfaces.
2. **Une présence humaine réelle.** Privilégier l'architecture, les équipes et les lieux authentiques de la clinique, avec autorisations.
3. **Une animation qui raconte.** Le mouvement révèle les contenus et crée de la profondeur, mais ne fait jamais obstacle à la navigation.
4. **Une lecture immédiate.** Les accès Rendez-vous, Urgences, Appeler, adresse et horaires restent faciles à trouver.
5. **Zéro invention.** Aucune statistique, certification, durée d'attente, nom de médecin, tarif, avis ou promesse médicale fictifs.
6. **Design non générique.** Refuser les mosaïques de cartes identiques, les petites icônes répétées, les dégradés violets/bleus, les néons et le glassmorphism.

**Signature éditoriale proposée :** « Vos soins, notre présence. Jour et nuit. » **(à valider)**.  
**Faits fournis :** ouverture 24h/24, 7j/7 ; plus de 20 spécialités ; adresse à Cocody, Deux-Plateaux.

## 2. Logo et couleurs

### Logo

Utiliser **exactement le logo original transmis**, avec ses proportions, son teal et son gris. Ne pas redessiner le symbole, changer sa typographie, le recolorer ou lui appliquer une ombre. Animation d'apparition autorisée par Heliame (18/11/2026), sans déformer le logo. Favoriser un fond blanc ou ivoire clair. Privilégier le SVG officiel s'il est fourni ; sinon préserver le PNG original.

- Largeur indicative : **190–210 px** sur mobile et **260–290 px** sur desktop, selon le menu.
- Préserver une zone de respiration autour du logo ; ne pas le comprimer pour faire tenir les CTA.
- Une version monochrome ne peut être utilisée que si la clinique la fournit officiellement.

### Palette

| Token | Hex | Rôle |
|---|---|---|
| `brand.logo` | `#009BA9` | Teal identitaire du logo, détails graphiques |
| `brand.action` | `#087F86` | Boutons et liens principaux avec texte blanc |
| `brand.deep` | `#073D40` | Hero, grands fonds, chapitres, footer |
| `brand.logoGray` | `#C6C6C6` | Gris d'origine du logo (pas de texte courant) |
| `surface.cream` | `#F6F3ED` | Ivoire chaleureux |
| `surface.sage` | `#E7EDE7` | Fond secondaire doux |
| `surface.white` | `#FFFFFF` | Lecture, formulaires |
| `text.primary` | `#153638` | Texte principal |
| `text.muted` | `#617371` | Métadonnées et légendes |
| `border.default` | `#D5DEDA` | Séparateurs, accordéons, champs |
| `state.emergency` | `#A63832` | Exclusivement les urgences |
| `state.emergencySoft` | `#F8EDE9` | Surfaces informatives liées aux urgences |
| `state.focus` | `#D5AA64` | Focus visible sur fond sombre |

**Composition des couleurs :** environ 55–65 % blanc/ivoire, 20–30 % vert profond, 10–15 % teal/sauge. Le rouge n'est jamais décoratif.

**Contraste :** `#009BA9` est insuffisant derrière un petit texte blanc ; réserver ce teal à l'identité. Préférer `#087F86` pour un bouton blanc sur teal. Contrôler les contrastes réels selon WCAG AA.

## 3. Typographie

**Titres :** Source Serif 4 (SIL OFL), Regular 400, italique ponctuel.  
**Interface et textes :** Manrope (SIL OFL), Regular 400 à Bold 700/800.

| Élément | Mobile 375 px | Desktop 1440 px | Interligne |
|---|---:|---:|---:|
| Display / Hero | 50–64 px | 88–120 px | 0,98–1,05 |
| H1 intérieur | 40 px | 72 px | 1,06 |
| H2 | 34–42 px | 56–72 px | 1,10 |
| H3 | 25–28 px | 30–36 px | 1,18 |
| Intro | 17 px | 19–20 px | 1,55 |
| Corps | 16 px | 17 px | 1,65 |
| Texte secondaire | 14 px | 14 px | 1,50 |
| Eyebrow | 11 px | 12 px | 1,30 |
| Bouton | 14 px | 14 px | 1,20 |

- Titres en grands blocs éditoriaux : 2 à 4 lignes, jamais un mur de texte.
- `letter-spacing` des grands titres : autour de `-0.035em`, à ajuster à la police réelle.
- Eyebrow en capitales, Manrope 700, `letter-spacing: .12em` à `.18em`.
- Longueur idéale des paragraphes : 50–70 caractères par ligne.
- La hiérarchie HTML reste sémantique : un seul `<h1>` par page.

## 4. Mise en page et rythme

### Grille

| Écran | Structure | Marges latérales |
|---|---|---|
| 320–374 px | 1 colonne | 16 px |
| **375–767 px** | **1 colonne, mobile-first** | **20 px** |
| 768–1023 px | 6 colonnes | 32 px |
| ≥ 1024 px | 12 colonnes | 40–56 px |
| ≥ 1440 px | 12 colonnes, `max-width: 1320px` | Centrées |

### Espacements, rayons, ombres

- Échelle : `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px`.
- Sections : **64–80 px** mobile ; **96–128 px** desktop.
- Champs/boutons : rayon **6 px** ; panneaux : **12 px** si nécessaire. Éviter les pillules systématiques.
- Ombre : `0 16px 48px rgb(7 61 64 / 7%)` ; jamais d'ombres massives sur toutes les sections.
- Préférer les séparateurs `1px` et le contraste de surfaces à une grille de cartes.
- Compositions recommandées : 52/48, 42/58, image pleine largeur, titres qui chevauchent légèrement une photographie lorsque le contraste est garanti.

## 5. Direction photo et vidéo

**Photographie de marque :** reportage architectural et humain à la clinique. Lumière naturelle, blanc neutre, tons chauds, verticales redressées, perspective profonde, expressions spontanées. Les personnes doivent avoir consenti à la diffusion.

**Photos à demander :** façade avec enseigne ; entrée et accès ; accueil ; couloirs ; salles d'attente ; personnel d'accueil ; soignants en activité ; espaces des spécialités réelles ; équipements autorisés ; portraits validés de la direction ; repères autour du boulevard Latrille.

**Placeholders :** Unsplash/Pexels autorisés uniquement durant la conception et **signalés comme illustrations non représentatives de la clinique**. Jamais de faux bâtiment ou de faux personnel présenté comme authentique.

**Vidéo hero optionnelle :** 6–10 secondes, muette, boucle douce, poster statique, contrôles accessibles si nécessaire. Une excellente photographie vaut mieux qu'une vidéo générique. Respecter `prefers-reduced-motion` et l'économie de données sur mobile.

## 6. Composants

### Header

Desktop : logo original, **La clinique / Spécialités / Assurances / Contact**, puis **Appeler** et **Rendez-vous**. Header blanc, ligne fine, sticky discret facultatif.

Mobile : logo + menu accessible, actions dans le menu ; Urgences et Rendez-vous restent visibles dans le hero. Menu avec `aria-expanded`, fermeture Escape et navigation clavier.

### Boutons

| Variante | Fond | Texte |
|---|---|---|
| Primary | `#087F86` | Blanc |
| Secondary | Transparent, bord `#087F86` | `#087F86` |
| On-dark | Blanc/ivoire | `#073D40` |
| Emergency | `#A63832` | Blanc |

Hauteur `48px` minimum ; zone tactile ≥ 44×44 px ; padding horizontal 20–24 px ; hover translation ≤ 2 px ; focus visible 2–3 px. **Jamais d'animation pulsante sur Urgences.**

### Spécialités

Une **liste éditoriale hiérarchisée**, accompagnée d'une grande photographie. Chaque ligne : index, intitulé, trait de séparation, flèche. Sur desktop, léger mouvement au hover et changement éventuel de photo **si photo authentique disponible**. Sur mobile, aucune fonctionnalité ne dépend du hover. Ordre exact des spécialités **à valider**.

### Assurances

Marquee horizontal des noms **MUGEF-CI, WTW, SUNU, NSIA, ASCOMA**, sous réserve de validation de leur partenariat. Logos officiels seulement si fournis/autorisés. Durée cible **28–32 s**, boucle sans saut, pause au survol et au focus, alternative statique en réduction de mouvement.

### FAQ et formulaire

FAQ en accordéon avec séparateurs et navigation clavier. Formulaire sur Contact : labels persistants, champs 48–52 px, messages d'erreur accessibles ; pas de collecte de symptômes, diagnostics ou informations médicales sensibles. Tant que non connecté : **« Formulaire de démonstration — envoi désactivé »**.

## 7. Motion design — GSAP + ScrollTrigger

### Principes

**Cinématographique, pas spectaculaire pour le plaisir.** Les animations expriment la présence, la continuité et l'espace architectural.

| Interaction | Animation recommandée | Durée / amplitude |
|---|---|---|
| Hero — ouverture | Timeline titre ligne par ligne, média révélé par masque | 0,8–1,2 s |
| Hero — détail | Léger zoom image `1.05 → 1`, overlay progressif | ≤ 1,5 s |
| Scroll — textes | Reveal de lignes, translation Y et opacité | 0,5–0,9 s ; Y 16–28 px |
| Scroll — images | Masque vertical, parallaxe douce | décalage ≤ 6–8 % |
| Sections | Passage de surfaces et rythme typographique | selon défilement, sans scroll-jacking |
| Spécialités | Index / texte / flèche en léger décalage | 0,22–0,32 s |
| Boutons | Translation et changement de fond | 0,18–0,26 s |
| Chiffres confirmés | Apparition séquencée, sans faux compteur | 0,5–0,7 s |
| Assurances | Défilement linéaire, pause au hover/focus | 28–32 s |
| FAQ | Ouverture douce | 0,15–0,25 s |

**Easing :** `power3.out`, `expo.out` ponctuellement, `none` pour parallaxe/marquee. Pas de `bounce`, `elastic`, glitch ni rotations gratuites.

**Règles GSAP :** enregistrer ScrollTrigger ; utiliser `gsap.context()` par composant ; nettoyer les triggers au démontage ; limiter les propriétés animées à `transform` et `opacity` lorsque possible ; réserver `scrub` aux transformations véritablement liées au scroll. Ne pas piéger le défilement avec un pin interminable.

**Accessibilité et performance :** désactiver timelines de scroll, parallaxe et autoplay si `prefers-reduced-motion: reduce` ; garder le contenu lisible sans JavaScript ; ne jamais retarder ou masquer durablement le bouton Urgences ; optimiser LCP/CLS et les médias.

## 8. Pages et ordre des contenus

### Accueil — ordre obligatoire

1. **Header** : logo, navigation, Appeler, Rendez-vous.
2. **Hero plein écran** : « Vos soins, notre présence. Jour et nuit. » (à valider), 24h/24, 7j/7, CTA Rendez-vous et Urgences.
3. **Assurances** : bandeau défilant à validation.
4. **Spécialités** : hiérarchie éditoriale, média ample, liste de services.
5. **La clinique** : image authentique, présentation à valider, lien vers la page La clinique.
6. **Chiffres clés** : 24h/24, 7j/7, 20+ spécialités ; aucun autre nombre fictif.
7. **Localisation** : Bd Latrille, à gauche du carrefour La Farandole, Deux-Plateaux, Cocody, Abidjan ; carte réelle à confirmer.
8. **FAQ** : horaires, accès, rendez-vous, assurances.
9. **Footer** : identité, navigation, coordonnées validées, mention non officielle.

### La clinique

**Présentation → Mission → Vision et valeurs → Équipe dirigeante → Politique qualité.**  
Pas de noms, portraits, labels qualité ou certifications inventés ; textes non fournis « à valider ».

### Contact

**Téléphones → E-mail → Adresse → Horaires → Carte → Formulaire.**  
Les coordonnées absentes restent « à valider ». Ne jamais inventer un numéro d'urgence ou une adresse e-mail.

## 9. Contenus, conformité et ton

- **Vouvoiement**, phrases courtes, vocabulaire clair, sans emphase commerciale agressive.
- Signature éditoriale, mission, vision, valeurs, qualité et ordre des spécialités : **à valider**.
- Logos d'assurances, images, équipe et coordonnées : **à valider** si les pièces officielles manquent.
- Mention : **« Proposition de design non officielle »** dans la présentation et le footer de la maquette.
- Respecter les droits à l'image et la confidentialité des patients. Ne montrer aucune information médicale visible sur des écrans ou dossiers.
- Aucune garantie de guérison, de temps d'attente, de sécurité absolue ou de qualité chiffrée sans preuve.

## 10. Critères d'acceptation pour Claude Code

- [ ] Logo officiel inchangé et net.
- [ ] Identité reconnaissable, non générique et cohérente avec les couleurs.
- [ ] Hero plein écran impactant **sans perdre les CTA**.
- [ ] Réels contrastes de compositions d'une section à l'autre.
- [ ] Les neuf sections d'accueil sont présentes dans l'ordre.
- [ ] Mobile 375 px traité comme une vraie composition, pas un desktop réduit.
- [ ] Menu, FAQ, liens, clavier et focus fonctionnels.
- [ ] Animations GSAP/ScrollTrigger fluides, contrôlées et désactivables.
- [ ] Aucun débordement horizontal ni contenu invisible sans JS.
- [ ] Photos et coordonnées provisoires explicitement identifiées.
- [ ] Validation visuelle par captures à 375, 768, 1024 et 1440 px.
- [ ] Compilation et tests réalisés avant d'annoncer une reproduction fidèle.

**Instruction finale :** suivre ce design system comme source de vérité. Exprimer l'exigence artistique par la **composition, la photographie et le mouvement**, non par une accumulation de gadgets. Concevoir d'abord un accueil fort, puis décliner le même langage sur les deux autres pages.
