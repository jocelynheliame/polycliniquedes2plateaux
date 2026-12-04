/**
 * Source unique du contenu factuel du site.
 *
 * Faits repris du site officiel https://polyclinique2plateaux.com/ (consulté le
 * 17 novembre 2026) : coordonnées, services, chefs de service, assureurs, FAQ,
 * réseaux sociaux, lien de rendez-vous. Ils restent à confirmer avec la clinique
 * avant diffusion large. Les accroches marquées « à valider » sont des
 * propositions de design. Règle : on n'invente jamais de numéro, d'avis,
 * de tarif, de médecin ou de délai.
 */

export const clinic = {
  name: "Polyclinique des II Plateaux",
  group: "Groupe Novamed",
  tagline: ["Vos soins,", "notre présence.", "Jour et nuit."], // accroche à valider
  statement: ["Votre", "santé d'abord"], // accroche du bandeau, à valider
  timeZone: "Africa/Abidjan",
  hours: "24h/24, 7j/7",
  address: {
    line1: "Bd Latrille, à gauche du carrefour La Farandole",
    line2: "Deux-Plateaux, Cocody, Abidjan",
  },
  phones: {
    emergency: "+225 27 22 41 33 34",
    main: "+225 27 22 41 33 20",
    mobile: "+225 01 53 11 63 78",
  },
  // Adresse telle qu'affichée sur le site officiel (orthographe à confirmer).
  email: "polyclnique2pltx@groupenovamed.com",
  visitingHours: "Tous les jours de 12h à 20h30",
  payments: ["Espèces (FCFA)", "Cartes bancaires", "Orange Money, MTN MoMo, Moov Money", "Assurances partenaires"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Polyclinique+des+II+Plateaux+Boulevard+Latrille+Abidjan",
  mapsEmbed:
    "https://maps.google.com/maps?q=Polyclinique%20des%20II%20Plateaux%2C%20Boulevard%20Latrille%2C%20Cocody%2C%20Abidjan&z=16&output=embed",
  // Plateforme de réservation utilisée par le site officiel.
  appointmentUrl: "https://afridoctor.com/profile/providergroup/QLKvqztJsJmAbDg3i",
  officialSite: "https://polyclinique2plateaux.com/",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/polycliniquedes2plateaux" },
    { label: "Instagram", href: "https://www.instagram.com/polyclinique_des_2plateaux/" },
    { label: "TikTok", href: "https://www.tiktok.com/@polycliniquedes2plateaux" },
  ],
} as const;

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

/** Contenus institutionnels vérifiés le 18/11/2026 ; résumés à valider avec la clinique. */
export const clinicProfile = {
  presentation: `${clinic.name} fait partie du ${clinic.group}. Située à ${clinic.address.line2}, elle accueille les patients pour les consultations, les urgences et les soins hospitaliers.`,
  source: clinic.officialSite,
  manager: {
    name: "Dr Boris Paul-Émile",
    role: "Gérant",
    photo: {
      src: "/images/clinique/gerant.webp",
      alt: "Portrait du Dr Boris Paul-Émile, gérant de la Polyclinique des II Plateaux, repris du site officiel",
      kind: "clinique",
    } satisfies Photo,
    message: [
      "Dans son message, le gérant présente une ambition : développer une offre de soins moderne et attentive aux besoins de la population.",
      "Il souligne le rôle des équipes pluridisciplinaires, de la formation et de l’amélioration des pratiques. L’écoute, le respect et l’attention portée à chaque patient accompagnent cette démarche.",
    ],
    source: "https://polyclinique2plateaux.com/mot-du-gerant/",
  },
  mission: "Proposer des soins sûrs et adaptés à chaque patient, grâce au travail et à l’engagement des équipes.",
  vision: "Le groupe exprime l’ambition de devenir une référence médicale en Afrique de l’Ouest, avec une gouvernance responsable.",
  values: [
    { name: "Humanité", description: "Écouter, faire preuve d’empathie et respecter la dignité des patients comme des collaborateurs." },
    { name: "Excellence & Innovation", description: "Développer les compétences, faire évoluer les pratiques et améliorer la sécurité des soins." },
    { name: "Intégrité", description: "Agir avec éthique, prendre des décisions transparentes et traiter chacun avec équité." },
    { name: "Engagement", description: "Soutenir les équipes par une gouvernance responsable, la formation et de meilleures conditions de travail." },
  ],
  valuesSource: "https://polyclinique2plateaux.com/mission-valeurs/",
  leadership: [
    { name: "Dr Boris Paul-Émile", role: "Gérant" },
    { name: "M. Léon MESSOU", role: "Directeur des Opérations" },
    { name: "Dr Éric N’GORAN", role: "Directeur Médical et Scientifique" },
    { name: "M. Bachir OUMAROU", role: "Directeur Financier et Comptable" },
    { name: "M. Sibiri TRAORE", role: "Responsable Commercial" },
    { name: "M. Marcel KOUAKOU", role: "Responsable des Ressources Humaines" },
    { name: "Mme Sally TAPSOBA Epse BAMBA", role: "Responsable Réception" },
    { name: "Mme Aya Florence KOUAME Epse KOFFI", role: "Responsable Facturation" },
    { name: "Mme Sonia AYEMOU", role: "Responsable Achats & Moyens Généraux" },
  ],
  leadershipSource: "https://polyclinique2plateaux.com/equipe-dirigeante/",
  quality: {
    axes: [
      { name: "Patient", description: "Personnaliser l’accompagnement et respecter la personne soignée." },
      { name: "Sécurité", description: "Développer une culture commune de prévention des risques." },
      { name: "Performance", description: "Améliorer les pratiques médicales et l’organisation." },
      { name: "Humain et sociétal", description: "Mobiliser les équipes autour d’une démarche collective." },
    ],
    objectives: [
      "Soigner l’accueil et la clarté de l’information.",
      "Mieux coordonner les équipes tout au long du parcours patient.",
      "Prévenir les risques et les événements indésirables liés aux soins.",
      "Veiller aux équipements médicaux et aux règles d’hygiène.",
      "Accompagner la formation continue du personnel.",
      "Encourager la confiance et le travail en commun.",
      "Intégrer les déchets et les consommations d’énergie à une démarche écoresponsable.",
    ],
    source: "https://polyclinique2plateaux.com/politique-qualite/",
  },
};

export const nav = [
  { label: "La clinique", href: "/la-clinique" },
  { label: "Spécialités", href: "/#specialites" },
  { label: "Assurances", href: "/#assurances" },
  { label: "Contact", href: "/contact" },
] as const;

/** Logos repris du site officiel ; usage public à faire valider. */
export const insurers = [
  { name: "MUGEF-CI", logo: "/assurances/mugef-ci.webp", w: 218, h: 83 },
  { name: "WTW", logo: "/assurances/wtw.webp", w: 283, h: 96 },
  { name: "SUNU Assurances", logo: "/assurances/sunu.webp", w: 304, h: 167 },
  { name: "NSIA Assurances", logo: "/assurances/nsia.webp", w: 300, h: 147 },
  { name: "Ascoma", logo: "/assurances/ascoma.webp", w: 258, h: 120 },
] as const;

export type Photo = {
  src: string;
  alt: string;
  /** "clinique" = photo réelle du site officiel ; "illustration" = image générée par IA, non représentative. */
  kind: "clinique" | "illustration";
};

/** Contact du développeur de cette proposition (pas de la clinique). */
export const developer = {
  name: "Heliame Jocelyn",
  whatsapp: "https://wa.me/message/XKHPMTX2PHP2K1",
  email: "contact@heliamejocelyn.com",
  linkedin: "https://www.linkedin.com/in/jocelynheliame/",
} as const;

export const photos = {
  hero: {
    src: "/images/stock/hero-medecin.jpg",
    alt: "Une médecin noire en blouse blanche et tenue teal sourit dans un couloir lumineux",
    kind: "illustration",
  },
  accueil: {
    src: "/images/clinique/accueil.webp",
    alt: "Une hôtesse au téléphone à la réception de la Polyclinique des II Plateaux",
    kind: "clinique",
  },
  scanner: {
    src: "/images/clinique/scanner.webp",
    alt: "Le scanner du service d'imagerie médicale de la clinique",
    kind: "clinique",
  },
  sourire: {
    src: "/images/stock/sourire.jpg",
    alt: "Une soignante noire aux cheveux courts, en tenue teal, sourit dans un intérieur lumineux",
    kind: "illustration",
  },
  medecinDehors: {
    src: "/images/stock/medecin-dehors.jpg",
    alt: "Un médecin noir en blouse blanche se tient près de plantes tropicales en fin de journée",
    kind: "illustration",
  },
} satisfies Record<string, Photo>;

/**
 * Les 13 services du site officiel, avec leur chef de service.
 * Les descriptifs définissent le service en général et sont à valider.
 * Les urgences sont aussi mises en avant dans un bloc dédié.
 */
export const services: {
  name: string;
  head: string;
  summary: string;
  photo?: Photo;
}[] = [
  {
    name: "Urgences",
    head: "Dr KONÉ Yacouba",
    summary: "Un service ouvert 24h/24 et 7j/7, avec une équipe médicale et chirurgicale prête à intervenir.",
    photo: { src: "/images/stock/urgences.jpg", alt: "Trois soignants en tenue teal coordonnent un accueil aux urgences auprès d’un patient assis", kind: "illustration" },
  },
  {
    name: "Consultations",
    head: "Dr N'GORAN Éric",
    summary: "Consultations de médecine générale et spécialisée : nos médecins consultent dans 28 spécialités.",
    photo: { src: "/images/stock/consultations.jpg", alt: "Une médecin en blouse blanche échange avec un patient en chemise pêche à son bureau", kind: "illustration" },
  },
  {
    name: "Pédiatrie",
    head: "Dr MENSAH Codjovi",
    summary: "La santé des enfants, de la naissance à l'adolescence : consultations et suivi de croissance.",
    photo: { src: "/images/stock/pediatrie.jpg", alt: "Une soignante en tenue teal ausculte une petite fille accompagnée de sa mère en pagne wax", kind: "illustration" },
  },
  {
    name: "Gynécologie-Obstétrique",
    head: "Dr KOFFI Brou Martin",
    summary: "Suivi gynécologique, suivi de grossesse, accouchement et suivi post-natal de la mère et du nouveau-né.",
    photo: { src: "/images/stock/gynecologie.jpg", alt: "Une sage-femme en tenue teal échange avec une femme enceinte en robe pêche et foulard wax", kind: "illustration" },
  },
  {
    name: "Imagerie médicale",
    head: "Dr DOSSA Gérald",
    summary: "Les examens d'imagerie prescrits par votre médecin pour poser ou confirmer un diagnostic.",
    photo: { src: "/images/clinique/scanner.webp", alt: "Le scanner du service d'imagerie médicale de la clinique", kind: "clinique" },
  },
  {
    name: "Biologie",
    head: "Dr KOUAKOU Kévin",
    summary: "Les prélèvements et analyses biologiques prescrits par votre médecin.",
    photo: { src: "/images/stock/biologie.jpg", alt: "Une technicienne de laboratoire en blouse blanche utilise une pipette avec des gants et des lunettes", kind: "illustration" },
  },
  {
    name: "Chirurgie",
    head: "Pr KELLY Élie",
    summary: "La prise en charge des interventions, de la consultation jusqu'au suivi après l'opération.",
    photo: { src: "/images/stock/chirurgie.jpg", alt: "Deux chirurgiens en tenue teal, masques et coiffes préparent une table au bloc opératoire", kind: "illustration" },
  },
  {
    name: "Réanimation",
    head: "Dr TRAORÉ Ibrahim",
    summary: "La surveillance et les soins continus des patients dont l'état le nécessite.",
    photo: { src: "/images/stock/reanimation.jpg", alt: "Une infirmière et un médecin en tenue teal surveillent un patient allongé sous un drap menthe", kind: "illustration" },
  },
  {
    name: "Hospitalisation",
    head: "Dr N'GORAN Éric",
    summary: "L'accueil des patients hospitalisés. Visites autorisées tous les jours de 12h à 20h30.",
    photo: { src: "/images/stock/hospitalisation.jpg", alt: "Une chambre lumineuse avec un lit blanc, un rideau menthe et une fenêtre sur la végétation tropicale", kind: "illustration" },
  },
  {
    name: "Oncologie",
    head: "Pr TOURÉ Moctar",
    summary: "La prise en charge et le suivi des patients atteints de cancer.",
    photo: { src: "/images/stock/oncologie.jpg", alt: "Une médecin en blouse blanche écoute un patient adulte assis à son bureau", kind: "illustration" },
  },
  {
    name: "Ophtalmologie",
    head: "Pr SOUMAHORO Massesse",
    summary: "Consultations pour la santé des yeux et de la vision.",
    photo: { src: "/images/stock/ophtalmologie.jpg", alt: "Une ophtalmologue examine les yeux d’un patient avec une lampe à fente", kind: "illustration" },
  },
  {
    name: "Dentisterie / Orthodontie",
    head: "Dr MAMADOU Jean-Luc",
    summary: "Les soins dentaires, l'orthodontie et le suivi de la santé bucco-dentaire.",
    photo: { src: "/images/stock/dentisterie.jpg", alt: "Une dentiste en tenue teal examine un patient installé dans un fauteuil dentaire", kind: "illustration" },
  },
  {
    name: "Pharmacie",
    head: "Dr KONÉ Fétégué",
    summary: "La délivrance des médicaments prescrits et les conseils associés.",
    photo: { src: "/images/stock/pharmacie.jpg", alt: "Une pharmacienne en blouse blanche conseille une patiente en pagne wax devant un comptoir", kind: "illustration" },
  },
];

export const keyFigures = [
  { value: "24h/24", label: "Urgences ouvertes", note: "7j/7, toute l'année" },
  { value: "28", label: "Spécialités en consultation", note: "" },
  { value: "13", label: "Services coordonnés", note: "Chacun avec son chef de service" },
  { value: String(insurers.length), label: "Assureurs partenaires", note: "" },
] as const;

/** Questions et réponses reprises de la FAQ du site officiel. */
export const faq = [
  {
    q: "La clinique est-elle ouverte la nuit et le week-end ?",
    a: "Oui. La Polyclinique des II Plateaux est ouverte 24h/24 et 7j/7 pour répondre à vos urgences et besoins médicaux à tout moment.",
  },
  {
    q: "Comment contacter la clinique en cas d'urgence ?",
    a: "Appelez directement le service des urgences au +225 27 22 41 33 34, numéro disponible 24h/24.",
  },
  {
    q: "Comment prendre rendez-vous avec un médecin ?",
    a: "Vous pouvez prendre rendez-vous en ligne via la plateforme de la clinique, ou appeler le standard au +225 27 22 41 33 20.",
  },
  {
    q: "Mon assurance est-elle acceptée ?",
    a: "La clinique collabore avec plusieurs assureurs, dont MUGEF-CI, WTW, SUNU, NSIA et Ascoma. Rapprochez-vous de l'accueil pour vérifier votre couverture.",
  },
  {
    q: "Quels moyens de paiement sont acceptés ?",
    a: "Espèces (FCFA), cartes bancaires, transferts mobiles (Orange Money, MTN Mobile Money, Moov Money) et certaines assurances santé partenaires.",
  },
  {
    q: "Quels sont les horaires de visite ?",
    a: "Les visites aux patients hospitalisés sont autorisées tous les jours de 12h à 20h30.",
  },
] as const;
