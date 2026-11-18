# Crédits et sources des visuels

Relevé le 17 novembre 2026. Document interne (non affiché sur le site). Démonstration fictive : aucun accord de la clinique n'est recherché.

## Repris du site officiel (https://polyclinique2plateaux.com/) — usage à valider avec la clinique

| Fichier | Source |
| --- | --- |
| `public/brand/logo.webp` | `/images/logo-1920w.webp` (640×163, pas de version HD) |
| `public/images/clinique/accueil.webp` | `/images/contact-reception-1920w.webp` (réception de la clinique) |
| `public/images/clinique/scanner.webp` | `/images/actualites/bandeau-scanner-1920w.webp` (scanner, imagerie) |
| `public/assurances/*.webp` | `/images/assurances/{mugef-ci,wtw,sunu,nsia,ascoma}-1920w.webp` |

Informations reprises : coordonnées, numéro des urgences, e-mail, 13 services et chefs de service, « 28 spécialités », FAQ, moyens de paiement, horaires de visite, réseaux sociaux, lien de rendez-vous AfriDoctor.

## Illustrations V2 — générées par IA

Série créée le 17 novembre 2026 avec l’outil intégré Imagegen, pour cette démonstration non officielle. Les personnes, équipes et espaces sont fictifs et ne représentent pas la Polyclinique des II Plateaux. Le badge « Illustration » est conservé sur le site et tous les visuels remplacés restent `kind: "illustration"`.

Des résultats Unsplash/Pexels ont été examinés en priorité. Les portraits les plus proches du brief étaient notamment Unsplash+ (exclus) ; les autres résultats trouvés ne formaient pas une série homogène répondant aux quinze cadrages et au contexte ivoirien. Une série originale cohérente a donc été générée. Aucun nouveau fichier de banque d’images n’a été retenu.

Repères de recherche :
- Portrait pertinent mais premium, exclu : https://unsplash.com/photos/-IFz_qVBbWI
- Scène libre examinée, autre ambiance : https://www.pexels.com/photo/doctor-showing-diagnosis-to-pensive-black-female-patient-in-clinic-6303662/
- Laboratoire libre examiné, série et cadrage différents : https://www.pexels.com/photo/focused-african-american-researcher-conducting-biochemical-experiment-in-clinic-3825434/

### Fichiers finaux

Dossier : `public/images/stock/`. Traitement commun très léger : luminosité +1 %, saturation −5 %, balance des canaux R ×0,998 / G ×1 / B ×1,008, contraste ×1,015 avec offset −1,5 ; aucun remodelage de visage. Redimensionnement proportionnel et export JPEG mozjpeg qualité 78. Script : `scripts/prepare-images-v2.mjs`.

| Fichier | Source | Dimensions | Poids |
| --- | --- | --- | --- |
| `hero-medecin.jpg` | Générée par IA | 1600 × 1680 | 125 Ko |
| `urgences.jpg` | Générée par IA | 1600 × 2000 | 246 Ko |
| `consultations.jpg` | Générée par IA | 1600 × 1067 | 126 Ko |
| `pediatrie.jpg` | Générée par IA | 1600 × 2400 | 304 Ko |
| `gynecologie.jpg` | Générée par IA | 1600 × 1067 | 150 Ko |
| `biologie.jpg` | Générée par IA | 1600 × 2400 | 215 Ko |
| `chirurgie.jpg` | Générée par IA | 1600 × 2400 | 234 Ko |
| `reanimation.jpg` | Générée par IA | 1600 × 2133 | 215 Ko |
| `hospitalisation.jpg` | Générée par IA | 1600 × 1200 | 135 Ko |
| `oncologie.jpg` | Générée par IA | 1600 × 2400 | 197 Ko |
| `dentisterie.jpg` | Générée par IA | 1600 × 2400 | 219 Ko |
| `pharmacie.jpg` | Générée par IA | 1600 × 1280 | 142 Ko |
| `sourire.jpg` | Générée par IA | 1200 × 1800 | 142 Ko |
| `medecin-dehors.jpg` | Générée par IA | 1600 × 1280 | 193 Ko |
| `ophtalmologie.jpg` | Générée par IA | 1600 × 2400 | 236 Ko |

### Prompts utilisés

Chaque prompt complet est le préambule commun ci-dessous, suivi de `Scene: ` puis du texte spécifique du fichier. Les prompts complets sont reproduits ci-dessous ; les sources brutes avant traitement ne sont plus conservées.

#### Préambule commun

Use case: photorealistic-natural. One image only, no collage. Editorial documentary healthcare photography for a fictional private polyclinic in Abidjan, Côte d'Ivoire. All people Black West African with natural skin texture, believable contemporary Ivorian appearance. Same coherent photographic series: soft warm tropical window daylight, neutral white walls and pale tiled floors, restrained teal #087F86 scrubs and details, muted mint and peach, low saturation, gentle natural contrast, straight verticals, realistic modest modern clinical spaces, no luxury or American hospital visual conventions. No text, no logo, no signage, no legible screen or medical information, no name badges, no watermarks. No exaggerated advertising smiles, no implausible hands or anatomy, no blood, no shocking procedures. Fictional illustrative people and facilities, never portray actual Polyclinique des II Plateaux staff or spaces.

#### hero-medecin.jpg

Nearly square portrait aspect ratio 1:1.05. A confident warm Black Ivorian female doctor in her late thirties, white coat over muted teal blouse, simple stethoscope, relaxed friendly smile looking at camera, centered standing three-quarter portrait, head in upper middle with generous clear headroom. Ordinary bright clinic corridor softly defocused behind. Hands naturally relaxed partly in coat pockets, not holding equipment. Keep face and shoulders in upper 55%; bottom 40% uncluttered white coat for dark gradient and white webpage text overlay. Highest quality hero image, plausible quiet human warmth, no theatrical pose.

#### urgences.jpg

Portrait 4:5. A clean modern modest emergency room in a private urban Abidjan clinic, freshly maintained white walls, pale tiles, muted mint privacy curtain. Three Black Ivorian healthcare professionals in teal scrubs calmly coordinate around a clean white examination trolley. Female nurse in foreground checks a neat tray of basic supplies wearing clean disposable gloves, male colleague behind adjusts the height of the bed, another female clinician speaks calmly to a fully clothed seated adult patient visible in profile. Focus on calm competent teamwork with enough space between people and clearly natural hands. All equipment clean, contemporary and well maintained. NO oxygen cylinder, NO rust, NO distressed or damaged fixtures, no clipboard writing, no paper text, no blood, no urgent gestures, no procedure in progress. Soft warm daylight through a plain window with tropical foliage, restrained documentary composition.

#### consultations.jpg

Landscape 3:2. A Black Ivorian female doctor in her forties in a white coat over teal scrubs sits at a simple light wood desk speaking naturally and listening attentively to a Black Ivorian adult male patient in a pale peach cotton shirt. Three-quarter view showing both faces, restrained friendly expressions, ordinary consultation room, pale wall and daylight window with tropical foliage. Nothing readable on desk, no screens, no diagnostic charts. Calm authentic interaction, not posed at camera.

#### pediatrie.jpg

Portrait 2:3. A Black Ivorian pediatric nurse in teal scrubs gently listens with a stethoscope over the clothed upper chest of a cheerful six-year-old Black girl wearing a simple light peach cotton dress. The girl's mother wearing a restrained wax-print skirt sits close by, reassuring her. Natural eye-level human exchange, no child distress, no exposed body. White simple examination room, warm daylight, small teal chair, realistic private clinic.

#### gynecologie.jpg

Landscape 3:2. A Black Ivorian midwife in simple teal scrubs sits beside an expectant Black Ivorian mother in a modest peach maternity dress and a neatly tied wax-print headwrap, both fully clothed in a consultation room. The mother rests one hand on her pregnant abdomen while they talk calmly, midwife listens. No examination, no exposed body, no ultrasound screen. Ordinary white clinic room with daylight and restrained teal accents, caring documentary moment.

#### biologie.jpg

Portrait 2:3. A Black West African female medical laboratory technologist with short natural hair, white lab coat over teal scrubs, protective clear glasses and disposable gloves, focused naturally at an ordinary laboratory bench. She uses a standard micropipette above a small rack of plain capped sample tubes, no labels or readable information. Simple realistic benchtop equipment, no glowing liquids, no futuristic machines. Compose hands and pipette clearly with believable anatomy, softly defocused background.

#### chirurgie.jpg

Portrait 2:3. Two Black West African surgeons, a woman in foreground and a male colleague slightly behind, wearing plain teal surgical scrubs, caps and correctly fitted surgical masks, calmly preparing a covered sterile instrument table in an ordinary clean operating room. No patient visible, no surgery in progress, no blood or exposed tissue. A practical overhead operating light softly blurred, white tiled walls. Natural side light blended with neutral clinical illumination, not dark dramatic or blue cinematic lighting. Both faces and relaxed eyes clearly visible.

#### reanimation.jpg

Portrait 3:4. A Black West African nurse and a Black West African male doctor in muted teal scrubs stand beside an adult Black male patient resting comfortably in a clean hospital bed under a pale mint sheet, patient wears a simple neutral gown and is fully covered. The nurse observes a small bedside monitor from a side angle with no legible display, the doctor looks calmly at the patient. Modest realistic clean care room with simple bed and equipment, no excessive tubes, no invasive procedures, no distressed expressions, no graphic content. Soft daylight, low saturation.

#### hospitalisation.jpg

Landscape 4:3. An unoccupied clean modest hospital room in an Abidjan private clinic: a simple neatly made white hospital bed, a mint curtain, pale floor tiles, white walls, small wood bedside cabinet, tropical foliage glimpsed through a window. Believable tidy practical healthcare room, no luxury hotel, no readable labels, no monitors or people. Soft warm daylight, understated calm.

#### oncologie.jpg

Portrait 2:3. A calm reassuring conversation between a Black Ivorian female physician in white coat and a Black Ivorian middle-aged male patient wearing a cream cotton shirt, seated at a simple desk. Frame both faces close enough to convey attention and dignity. The doctor listens with hands naturally resting on the desk, the patient feels heard, no exaggerated smile and no stereotypical illness props. Warm daylight through a clinic window, neutral wall with a muted mint chair, no visible papers or screens.

#### dentisterie.jpg

Portrait 2:3. A Black West African female dentist in teal scrubs, disposable mask and gloves, sits beside a Black adult male patient reclining in a simple dental chair for a gentle routine oral examination. Side view, realistic small dental mirror held just near his mouth, patient comfortable, no graphic teeth closeup, no drilling or blood. A clean ordinary dental room with a white dental lamp, white walls and restrained teal accents. Keep anatomy and mirror placement plausible, hands clearly natural. Soft warm neutral daylight.

#### pharmacie.jpg

Landscape 5:4. A Black Ivorian female pharmacist wearing a plain white coat over teal blouse talks with a Black adult female customer wearing a restrained patterned wax blouse at a clean simple white pharmacy counter. The pharmacist explains a small plain unbranded medicine box, holding it naturally, customer listens. Shelves behind are tidy and softly blurred with no readable packages, no logos, no vintage wooden apothecary, no huge supermarket aisle. Warm daylight and white tiled clinic pharmacy, both faces visible and natural.

#### sourire.jpg

Portrait 2:3, gentle close editorial portrait. A Black Ivorian female nurse around thirty with a short natural afro, in plain muted teal scrubs, enjoying a genuine small spontaneous smile while looking just beside the camera. Relaxed face and shoulders, realistic warm brown skin, no commercial exaggerated laughter. Soft white clinical interior defocused, window daylight and a hint of tropical greenery. Upper-body portrait with ample background and clear natural facial anatomy, no medical procedure or equipment.

#### medecin-dehors.jpg

Landscape 5:4. A Black Ivorian male physician in his early forties wearing white coat over teal shirt, standing naturally outside beside a modest white clinic wall and tropical shrubs in Abidjan. Relaxed warm smile, gaze slightly away from camera, hands naturally at sides, no tablet or badge. Soft late-afternoon tropical light, no sea or beach, no American architecture, no luxury facade, no readable signs. Three-quarter documentary portrait with vegetation and pale wall, calm warmth, straight verticals.

#### ophtalmologie.jpg

Portrait 2:3. A Black Ivorian female ophthalmologist in a white coat over teal scrubs examines the eye of a Black adult male patient in a plain peach shirt using a conventional slit-lamp biomicroscope. Patient seated with chin properly on the chin rest and forehead against the support, doctor seated opposite looking through the binocular eyepieces. Side three-quarter view, both profiles visible, physically plausible clinic equipment and positions, no glowing lasers or strange futuristic machine. Clean modest white eye exam room, soft warm window daylight, no readable screens or charts.

Les sources photographiques authentiques et les logos listés en début de fichier n’ont pas été remplacés. Pour une diffusion institutionnelle, les illustrations pourront être remplacées par un reportage réel autorisé.

## Portrait institutionnel — 18 novembre 2026

`public/images/clinique/gerant.webp` : portrait réel du Dr Boris Paul-Émile repris sans modification de https://polyclinique2plateaux.com/images/directeur/dr-boris-paul-emile-1.webp (800 × 490, 13 454 octets). Page source : https://polyclinique2plateaux.com/mot-du-gerant/. Diffusion et droit à l’image à valider avec la clinique. Aucun portrait généré.
