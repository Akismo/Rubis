export type ExpertiseId =
  | 'informatique'
  | 'reseaux'
  | 'telecoms'
  | 'telephonie'
  | 'audiovisuel';

export interface ExpertiseGroup {
  kicker: string;
  title: string;
  items: string[];
}

export interface Expertise {
  id: ExpertiseId;
  index: string;
  title: string;
  short: string;
  description: string;
  /** Photographie réelle (visuel principal). */
  image: string;
  imageAlt: string;
  /** Rendu 3D original (signature visuelle). */
  render: string;
  renderAlt: string;
  gallery: { src: string; alt: string; label: string }[];
  tags: string[];
  groups: ExpertiseGroup[];
}

/** Visuels transverses (identité, localisation, contact). */
export const MEDIA = {
  heroVideoMp4: '/media/hero-loop.mp4',
  heroVideoWebm: '/media/hero-loop.webm',
  heroPoster: '/media/hero-poster.jpg',
  logoLight: '/media/logo-rubis-light.png',
  logoRed: '/media/logo-rubis-red.png',
  logoMark: '/media/logo-mark.png',
  abidjan: '/media/photo-abidjan.jpg',
  abidjanAerien: '/media/photo-abidjan-aerien.jpg',
  abidjanPortrait: '/media/photo-abidjan-portrait.jpg',
  dataCenter: '/media/photo-data-center.jpg',
  contact: '/media/photo-ip-phone.jpg',
} as const;

/* -------------------------------------------------------------------------- */
/*  Coordonnées                                                               */
/* -------------------------------------------------------------------------- */

export const CONTACT = {
  company: 'Rubis Entreprises IRT SARL',
  brand: 'Rubis Entreprises',
  baseline: 'Solutions technologiques & communication unifiée',
  phoneStandard: '+225 27 22 34 88 82',
  phoneStandardHref: 'tel:+2252722348882',
  mobile: '+225 05 66 98 26 08',
  mobileHref: 'tel:+2250566982608',
  mobile2: '+225 01 53 62 46 43',
  mobile2Href: 'tel:+2250153624643',
  whatsapp: 'https://wa.me/2250566982608',
  email: 'infos@rbs.ci',
  emailHref: 'mailto:infos@rbs.ci',
  emailDirection: 'kkomenan@rbs.ci',
  emailSupport: 'kouame@rbs.ci',
  website: 'www.rubisentreprise.ci',
  websiteHref: 'https://www.rubisentreprise.ci',
  address: 'Cocody Bonoumin Extension, Rond Point ADO — 25BP 1464 Abidjan 25',
  addressShort: 'Cocody Bonoumin Extension, Abidjan',
  maps: 'https://maps.app.goo.gl/sCPY5KGSVeswf3qn8',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.365313434684!2d-3.9786!3d5.365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMjEnNTQuMCJOIDPCsDU4JzQzLjAiVw!5e0!3m2!1sfr!2sci!4v1645454545454',
  catalogue: '/media/rubis-catalogue-irt.pdf',
};

/* -------------------------------------------------------------------------- */
/*  Chiffres clés (catalogue)                                                 */
/* -------------------------------------------------------------------------- */

export interface StatItem {
  to?: number;
  pad?: number;
  suffix?: string;
  staticValue?: string;
  label: string;
}

export const STATS: StatItem[] = [
  { to: 5, pad: 2, label: "domaines d'expertises" },
  { to: 100, suffix: '%', label: 'solutions clés en main adaptées' },
  { staticValue: 'B2B', label: 'entreprises & institutions' },
  { to: 10, suffix: '+', label: 'marques & partenaires' },
];

/* -------------------------------------------------------------------------- */
/*  Les cinq domaines d'expertises                                            */
/* -------------------------------------------------------------------------- */

export const EXPERTISES: Expertise[] = [
  {
    id: 'informatique',
    index: '01',
    title: 'Informatique',
    short: 'Serveurs, postes de travail et périphériques',
    description:
      "De la salle serveur au poste de travail, nous fournissons et déployons les équipements informatiques qui équipent vos équipes au quotidien.",
    image: '/media/photo-informatique.jpg',
    imageAlt: 'Baies de serveurs illuminées dans une salle informatique',
    render: '/media/expertise-01-informatique.webp',
    renderAlt: 'Rendu 3D : baies de serveurs éclairées en rouge rubis',
    gallery: [
      { src: '/media/photo-data-center.jpg', alt: 'Allée centrale d’une salle de données', label: 'Salle serveur' },
      { src: '/media/expertise-01-informatique.webp', alt: 'Rendu 3D de baies de serveurs', label: 'Vision 3D' },
    ],
    tags: ['Serveurs', 'Ordinateurs de bureau', 'Laptops', 'Périphériques'],
    groups: [
      {
        kicker: 'Stockage & applications',
        title: 'Serveurs',
        items: ['Fichiers', 'Applications', 'Sauvegarde'],
      },
      {
        kicker: 'Postes de travail',
        title: 'Ordinateurs',
        items: ['Ordinateurs de bureau', 'Laptops'],
      },
      {
        kicker: 'Environnement utilisateur',
        title: 'Périphériques',
        items: ['Écrans', 'Imprimantes', 'Scanners', 'Claviers', 'Souris', 'Accessoires'],
      },
    ],
  },
  {
    id: 'reseaux',
    index: '02',
    title: "Réseaux d'entreprises",
    short: 'Cuivre, fibre optique et réseau sans fil',
    description:
      "Conception et déploiement de réseaux d'entreprise : câblage structuré cuivre certifié, fibre optique monomode et multimode, et couverture sans fil professionnelle.",
    image: '/media/photo-cablage.jpg',
    imageAlt: 'Baie de brassage réseau et câbles cuivre connectés à un commutateur',
    render: '/media/expertise-02-reseaux.webp',
    renderAlt: 'Rendu 3D : fibres optiques rouge rubis convergeant vers un concentrateur réseau',
    gallery: [
      { src: '/media/photo-fibre.jpg', alt: 'Fibres optiques lumineuses sur fond noir', label: 'Fibre optique' },
      { src: '/media/photo-fibre-couleurs.jpg', alt: 'Éventail de fibres optiques colorées', label: 'Connectique' },
      { src: '/media/expertise-02-reseaux.webp', alt: 'Rendu 3D d’un concentrateur relié par fibres', label: 'Vision 3D' },
    ],
    tags: ['Cuivre RJ45', 'Fibre optique', 'Wi-Fi professionnel', 'Norme EN 50173'],
    groups: [
      {
        kicker: 'Câblage structuré',
        title: 'Réseau filaire cuivre (RJ45)',
        items: [
          'Cat5e, Cat6, Cat6A',
          'Prises murales et brassage',
          'Certification et mesures',
          'Conformité à la norme EN 50173',
        ],
      },
      {
        kicker: 'Backbone & liaisons',
        title: 'Fibre optique',
        items: [
          'Monomode et multimode',
          'Tiroirs et connecteurs LC / SC',
          'Soudure et mesures OTDR',
          'Backbone inter-bâtiment',
        ],
      },
      {
        kicker: 'Wi-Fi professionnel',
        title: 'Réseau sans fil',
        items: [
          'Étude de couverture radio',
          'Points d’accès professionnels',
          'Sécurité WPA2 / WPA3',
          'Gestion centralisée',
        ],
      },
    ],
  },
  {
    id: 'telecoms',
    index: '03',
    title: 'Télécommunications',
    short: 'Faisceaux hertziens & liaisons point-à-point',
    description:
      "Interconnectez vos sites par faisceaux hertziens : une liaison privée, sécurisée et indépendante des opérateurs télécoms, même là où la fibre optique n'est pas disponible.",
    image: '/media/photo-telecoms.jpg',
    imageAlt: 'Pylône de télécommunications équipé d’antennes et de paraboles',
    render: '/media/expertise-03-telecoms.webp',
    renderAlt: 'Rendu 3D : pylônes de télécommunications reliés par un faisceau lumineux rouge',
    gallery: [
      { src: '/media/photo-antenne.jpg', alt: 'Antenne de télécommunications sur pylône au coucher du soleil', label: 'Liaison hertzienne' },
      { src: '/media/expertise-03-telecoms.webp', alt: 'Rendu 3D de pylônes reliés par faisceaux', label: 'Vision 3D' },
    ],
    tags: ['Faisceaux hertziens', 'Point-à-point', "Jusqu'à 99,99 % de disponibilité", 'Faible latence'],
    groups: [
      {
        kicker: 'Ce que nous déployons',
        title: 'Liaisons point-à-point',
        items: [
          'Interconnexion privée de sites',
          'Liaison dédiée sécurisée',
          'Installation rapide et évolutive',
        ],
      },
      {
        kicker: 'Ce que vous obtenez',
        title: 'Performance & disponibilité',
        items: [
          "Haute disponibilité jusqu'à 99,99 %",
          'Débits de quelques Mbps à plusieurs Gbps',
          'Faible latence pour la VoIP et les ERP',
          'Indépendance des opérateurs télécoms',
        ],
      },
      {
        kicker: 'Sites concernés',
        title: 'Pour qui ?',
        items: ['Entreprise multi-site', 'Campus & site industriel', 'Zones sans fibre optique'],
      },
    ],
  },
  {
    id: 'telephonie',
    index: '04',
    title: 'Téléphonie IP',
    short: 'Open source ou propriétaire, selon vos besoins',
    description:
      "Nous concevons et intégrons votre solution de téléphonie sur IP, en open source comme en propriétaire, avec les équipements des constructeurs certifiés.",
    image: '/media/photo-telephonie.jpg',
    imageAlt: 'Téléphone IP de bureau sous un éclairage bleu',
    render: '/media/expertise-04-telephonie-ip.webp',
    renderAlt: 'Rendu 3D : téléphone IP posé sur un socle, entouré d’arcs de signalisation',
    gallery: [
      { src: '/media/photo-ip-phone.jpg', alt: 'Utilisateur tenant un combiné téléphonique dans une salle technique', label: 'Postes IP' },
      { src: '/media/photo-standard.jpg', alt: 'Main décrochant un combiné de téléphone de bureau', label: 'Standard' },
      { src: '/media/expertise-04-telephonie-ip.webp', alt: 'Rendu 3D d’un téléphone IP entouré d’arcs', label: 'Vision 3D' },
    ],
    tags: ['Asterisk', 'Zycoo', 'Grandstream', 'Fanvil', 'Alcatel-Lucent', 'Mitel Unify', 'Aastra'],
    groups: [
      {
        kicker: 'Liberté & maîtrise',
        title: 'Open source',
        items: ['Moteur Asterisk'],
      },
      {
        kicker: 'Constructeurs certifiés',
        title: 'Propriétaire',
        items: [
          'Équipements partenaires : Zycoo, Grandstream, Fanvil',
          'Constructeurs intégrés : Alcatel-Lucent, Mitel Unify, Aastra',
        ],
      },
    ],
  },
  {
    id: 'audiovisuel',
    index: '05',
    title: 'Solutions audiovisuelles',
    short: 'Affichage dynamique, sonorisation, visioconférence',
    description:
      "Donnez à vos espaces la capacité d'informer, de diffuser et de collaborer : affichage dynamique, audio & sonorisation, visioconférence et projection sans fil.",
    image: '/media/photo-audiovisuel.jpg',
    imageAlt: 'Salle de conférence équipée d’écrans d’affichage',
    render: '/media/expertise-05-audiovisuel.webp',
    renderAlt: 'Rendu 3D : écran d’affichage dynamique entouré d’enceintes et d’arcs de diffusion',
    gallery: [
      { src: '/media/photo-salle-conference.jpg', alt: 'Table de réunion équipée d’écrans et de microphones de conférence', label: 'Salle de réunion' },
      { src: '/media/expertise-05-audiovisuel.webp', alt: 'Rendu 3D d’un écran d’affichage dynamique', label: 'Vision 3D' },
    ],
    tags: ['Affichage dynamique', 'Sonorisation', 'Visioconférence', 'Projection sans fil'],
    groups: [
      {
        kicker: 'Écrans & diffusion',
        title: 'Affichage dynamique',
        items: ['Contenus en temps réel', "Accueil, salle d'attente, showrooms", 'Pilotage centralisé'],
      },
      {
        kicker: 'Son & conférence',
        title: 'Audio & sonorisation',
        items: ['Micros', 'Enceintes', 'Systèmes de conférence'],
      },
      {
        kicker: 'Collaboration',
        title: 'Visioconférence & projection',
        items: ['Visioconférence', 'Projection sans fil'],
      },
    ],
  },
];

export const getExpertise = (id: ExpertiseId): Expertise =>
  EXPERTISES.find((e) => e.id === id) ?? EXPERTISES[0];

/* -------------------------------------------------------------------------- */
/*  Approche, atouts et engagements                                           */
/* -------------------------------------------------------------------------- */

export const APPROCHE = {
  title: 'Une expertise technique rigoureuse, au service de votre budget.',
  text: "Rubis Entreprises IRT SARL est spécialisée dans la fourniture de solutions technologiques complètes et l'intégration de solutions de communication unifiée. Nous accompagnons les entreprises, administrations et institutions dans la modernisation de leurs infrastructures informatiques, réseaux, systèmes de communication, téléphonie et audiovisuel.",
  text2:
    "Notre approche s'appuie sur les meilleures technologies du marché et des marques reconnues, pour des solutions sur mesure et un service personnalisé adapté à vos besoins comme à votre budget.",
};

export const ATTOUTS = [
  {
    index: 'A1',
    title: 'Expertise technique',
    text: "Une maîtrise technique rigoureuse, appuyée sur les meilleures technologies du marché et des marques reconnues.",
  },
  {
    index: 'A2',
    title: 'Réactivité & proximité',
    text: "Un service personnalisé et un interlocuteur proche de vos équipes, pour des réponses rapides et concrètes.",
  },
  {
    index: 'A3',
    title: 'Solutions sur mesure',
    text: 'Des architectures et des équipements choisis pour vos besoins réels, sans superflu, et adaptés à votre budget.',
  },
  {
    index: 'A4',
    title: 'Support & maintenance',
    text: 'Un service après-vente réactif pour maintenir vos systèmes en condition opérationnelle, dans la durée.',
  },
];

export const ENGAGEMENTS = [
  {
    index: '01',
    title: 'Expertise multitechnologie',
    text: "Open source et propriétaire : nous maîtrisons les deux environnements et choisissons celui qui sert le mieux votre organisation.",
  },
  {
    index: '02',
    title: 'Accompagnement personnalisé',
    text: "De l'audit initial à la mise en production, nous avançons à vos côtés à chaque étape de votre projet.",
  },
  {
    index: '03',
    title: 'Installation & configuration',
    text: 'Des techniciens certifiés déploient, paramètrent et mettent en service vos équipements.',
  },
  {
    index: '04',
    title: 'Support & maintenance',
    text: 'Un service après-vente réactif pour assurer la continuité et la disponibilité de vos infrastructures.',
  },
];

export const METHODE = [
  {
    index: '01',
    title: 'Audit initial',
    text: "Nous analysons l'existant, les usages et les contraintes de votre site pour partir d'une base solide.",
  },
  {
    index: '02',
    title: 'Conception sur mesure',
    text: 'Choix des technologies, des marques et des architectures adaptées à votre besoin et à votre budget.',
  },
  {
    index: '03',
    title: 'Installation & configuration',
    text: 'Déploiement par des techniciens certifiés, paramétrage et mise en production de votre solution.',
  },
  {
    index: '04',
    title: 'Support & maintenance',
    text: 'Service après-vente réactif et accompagnement dans la durée pour faire vivre votre infrastructure.',
  },
];

/* -------------------------------------------------------------------------- */
/*  Marques & partenaires                                                     */
/* -------------------------------------------------------------------------- */

export interface Brand {
  name: string;
  kind: string;
}

export const BRANDS: Brand[] = [
  { name: 'Zycoo', kind: 'Équipements partenaires' },
  { name: 'Grandstream', kind: 'Équipements partenaires' },
  { name: 'Fanvil', kind: 'Équipements partenaires' },
  { name: 'Alcatel-Lucent', kind: 'Constructeurs intégrés' },
  { name: 'Mitel Unify', kind: 'Constructeurs intégrés' },
  { name: 'Aastra', kind: 'Constructeurs intégrés' },
  { name: 'Asterisk', kind: 'Moteur open source' },
];

/* -------------------------------------------------------------------------- */
/*  Catalogue produits (familles de solutions)                                */
/* -------------------------------------------------------------------------- */

export interface Product {
  slug: string;
  name: string;
  expertise: ExpertiseId;
  tagline: string;
  description: string;
  highlights: { label: string; value: string }[];
  includes: string[];
  brands?: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'serveurs-fichiers-applications-sauvegarde',
    name: 'Serveurs fichiers, applications & sauvegarde',
    expertise: 'informatique',
    tagline: "Le cœur de votre système d'information",
    description:
      "Serveurs dédiés à la gestion de vos fichiers, à l'hébergement de vos applications métiers et à la sauvegarde de vos données. Nous dimensionnons la configuration avec vous, selon vos usages.",
    highlights: [
      { label: 'Rôles', value: 'Fichiers · Applications · Sauvegarde' },
      { label: 'Prestation', value: 'Fourniture & déploiement' },
    ],
    includes: [
      'Étude de vos besoins et dimensionnement',
      'Fourniture du serveur',
      'Installation et configuration',
      'Accompagnement à la mise en service',
    ],
  },
  {
    slug: 'ordinateurs-de-bureau-et-laptops',
    name: 'Ordinateurs de bureau & laptops',
    expertise: 'informatique',
    tagline: 'Des postes de travail adaptés à chaque métier',
    description:
      "Fourniture d'ordinateurs de bureau et d'ordinateurs portables pour équiper vos équipes, vos bureaux et vos salles de réunion.",
    highlights: [
      { label: 'Formats', value: 'Bureau · Portable' },
      { label: 'Prestation', value: 'Fourniture & installation' },
    ],
    includes: [
      'Recommandation de configurations',
      'Fourniture du matériel',
      'Préparation et installation',
      'Livraison sur site',
    ],
  },
  {
    slug: 'peripheriques-et-accessoires',
    name: 'Périphériques & accessoires',
    expertise: 'informatique',
    tagline: 'Écrans, impression, scan et postes complets',
    description:
      "Écrans, imprimantes, scanners, claviers, souris et accessoires : tout le nécessaire pour compléter et équiper vos postes de travail.",
    highlights: [
      { label: 'Périphériques', value: 'Écrans · Imprimantes · Scanners' },
      { label: 'Accessoires', value: 'Claviers · Souris' },
    ],
    includes: [
      'Écrans',
      'Imprimantes et scanners',
      'Claviers et souris',
      'Accessoires divers',
    ],
  },
  {
    slug: 'cablage-structure-cuivre-rj45',
    name: 'Câblage structuré cuivre RJ45',
    expertise: 'reseaux',
    tagline: 'Un réseau filaire certifié, conforme à la norme EN 50173',
    description:
      "Câblage structuré en cuivre pour vos locaux : catégories Cat5e, Cat6 et Cat6A, prises murales, brassage, certification et mesures.",
    highlights: [
      { label: 'Catégories', value: 'Cat5e · Cat6 · Cat6A' },
      { label: 'Norme', value: 'EN 50173' },
      { label: 'Prestations', value: 'Câblage · Brassage · Certification' },
    ],
    includes: [
      'Câblage structuré Cat5e, Cat6 ou Cat6A',
      'Prises murales et brassage',
      'Certification et mesures',
      'Conformité à la norme EN 50173',
    ],
  },
  {
    slug: 'fibre-optique-et-backbone',
    name: 'Fibre optique & backbone',
    expertise: 'reseaux',
    tagline: 'Monomode ou multimode, jusqu’au backbone inter-bâtiment',
    description:
      "Déploiement de liaisons fibre optique monomode et multimode, avec tiroirs et connecteurs LC / SC, soudure et mesures OTDR.",
    highlights: [
      { label: 'Fibres', value: 'Monomode · Multimode' },
      { label: 'Connectique', value: 'LC / SC' },
      { label: 'Mesures', value: 'OTDR' },
    ],
    includes: [
      'Tiroirs et connecteurs LC / SC',
      'Soudure de fibre optique',
      'Mesures OTDR',
      'Backbone inter-bâtiment',
    ],
  },
  {
    slug: 'reseau-sans-fil-professionnel',
    name: 'Réseau sans fil professionnel',
    expertise: 'reseaux',
    tagline: 'Une couverture Wi-Fi étudiée et sécurisée',
    description:
      "Étude de couverture radio, points d'accès professionnels, sécurité WPA2 / WPA3 et gestion centralisée : un Wi-Fi d'entreprise fiable et maîtrisé.",
    highlights: [
      { label: 'Sécurité', value: 'WPA2 / WPA3' },
      { label: 'Supervision', value: 'Gestion centralisée' },
    ],
    includes: [
      'Étude de couverture radio',
      "Points d'accès professionnels",
      'Configuration de la sécurité WPA2 / WPA3',
      'Gestion centralisée',
    ],
  },
  {
    slug: 'faisceaux-hertziens-point-a-point',
    name: 'Faisceaux hertziens & liaisons point-à-point',
    expertise: 'telecoms',
    tagline: 'Interconnectez vos sites, avec ou sans fibre',
    description:
      "Liaisons point-à-point privées et sécurisées pour relier vos sites : haute disponibilité, débits évolutifs et faible latence, indépendamment des opérateurs télécoms.",
    highlights: [
      { label: 'Disponibilité', value: "Jusqu'à 99,99 %" },
      { label: 'Débits', value: 'De quelques Mbps à plusieurs Gbps' },
      { label: 'Latence', value: 'Faible (VoIP, ERP)' },
      { label: 'Atout', value: 'Indépendance des opérateurs télécoms' },
    ],
    includes: [
      'Interconnexion privée de sites',
      'Liaison dédiée sécurisée',
      'Installation rapide et évolutive',
      'Adapté aux entreprises multi-sites, campus & sites industriels et zones sans fibre optique',
    ],
  },
  {
    slug: 'telephonie-ip-open-source-asterisk',
    name: 'Téléphonie IP open source — Asterisk',
    expertise: 'telephonie',
    tagline: 'La liberté du moteur Asterisk',
    description:
      "Solution de téléphonie sur IP fondée sur le moteur open source Asterisk, pour les organisations qui souhaitent maîtriser leur plateforme de communication.",
    highlights: [
      { label: 'Moteur', value: 'Asterisk (open source)' },
      { label: 'Prestation', value: 'Intégration & configuration' },
    ],
    includes: [
      'Étude de vos besoins',
      'Mise en place de la plateforme Asterisk',
      'Configuration des postes et des usages',
      'Accompagnement à la prise en main',
    ],
  },
  {
    slug: 'telephonie-ip-proprietaire',
    name: 'Téléphonie IP propriétaire',
    expertise: 'telephonie',
    tagline: 'Zycoo, Grandstream, Fanvil & constructeurs certifiés',
    description:
      "Équipements et solutions de téléphonie IP de constructeurs certifiés : équipements partenaires Zycoo, Grandstream et Fanvil, et constructeurs intégrés Alcatel-Lucent, Mitel Unify et Aastra.",
    highlights: [
      { label: 'Équipements partenaires', value: 'Zycoo · Grandstream · Fanvil' },
      { label: 'Constructeurs intégrés', value: 'Alcatel-Lucent · Mitel Unify · Aastra' },
    ],
    includes: [
      'Étude de vos besoins',
      'Fourniture des équipements',
      'Installation et configuration',
      'Accompagnement à la mise en service',
    ],
    brands: ['Zycoo', 'Grandstream', 'Fanvil', 'Alcatel-Lucent', 'Mitel Unify', 'Aastra'],
  },
  {
    slug: 'affichage-dynamique',
    name: 'Affichage dynamique',
    expertise: 'audiovisuel',
    tagline: 'Des contenus en temps réel, un pilotage centralisé',
    description:
      "Diffusez vos contenus en temps réel sur vos écrans : accueil, salle d'attente, showrooms, avec un pilotage centralisé de vos affichages.",
    highlights: [
      { label: 'Diffusion', value: 'Contenus en temps réel' },
      { label: 'Pilotage', value: 'Centralisé' },
    ],
    includes: [
      "Accueil, salle d'attente, showrooms",
      'Diffusion de contenus en temps réel',
      'Pilotage centralisé des écrans',
    ],
  },
  {
    slug: 'audio-sonorisation-et-visioconference',
    name: 'Audio, sonorisation & visioconférence',
    expertise: 'audiovisuel',
    tagline: 'Micros, enceintes, conférence et visioconférence',
    description:
      "Systèmes audio et de visioconférence pour équiper vos salles de réunion et vos espaces de collaboration.",
    highlights: [
      { label: 'Audio', value: 'Micros · Enceintes' },
      { label: 'Collaboration', value: 'Systèmes de conférence · Visioconférence' },
    ],
    includes: [
      'Micros et enceintes',
      'Systèmes de conférence',
      'Salles de visioconférence',
    ],
  },
  {
    slug: 'projection-sans-fil',
    name: 'Projection sans fil',
    expertise: 'audiovisuel',
    tagline: 'Partagez vos contenus sans câble',
    description:
      "Solutions de projection sans fil pour partager vos contenus depuis vos appareils et équiper simplement vos espaces de réunion et de présentation.",
    highlights: [
      { label: 'Usage', value: 'Réunion · Présentation' },
      { label: 'Prestation', value: 'Fourniture & intégration' },
    ],
    includes: [
      'Projection sans fil',
      'Intégration à vos espaces de réunion',
      'Accompagnement à la prise en main',
    ],
  },
];

export const getProduct = (slug?: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const PRODUCT_CATEGORIES = EXPERTISES.map((e) => ({ id: e.id, title: e.title }));

/* Chaque famille d'une même expertise reçoit un visuel distinct (photo principale puis galerie). */
export const productVisual = (product: Product): { src: string; alt: string } => {
  const expertise = getExpertise(product.expertise);
  const visuals = [
    { src: expertise.image, alt: expertise.imageAlt },
    ...expertise.gallery.filter((g) => g.label !== 'Vision 3D'),
  ];
  const siblings = PRODUCTS.filter((p) => p.expertise === product.expertise);
  const index = Math.max(0, siblings.findIndex((p) => p.slug === product.slug));
  return visuals[index % visuals.length];
};
export const productImage = (product: Product): string => productVisual(product).src;
export const productRender = (product: Product): string => getExpertise(product.expertise).render;
export const productsByExpertise = (id: ExpertiseId): Product[] =>
  PRODUCTS.filter((p) => p.expertise === id);
export const relatedProducts = (product: Product, limit = 3): Product[] =>
  PRODUCTS.filter((p) => p.expertise === product.expertise && p.slug !== product.slug).slice(0, limit);

/* -------------------------------------------------------------------------- */
/*  Scénarios & profils (page Solutions)                                      */
/* -------------------------------------------------------------------------- */

export interface Profile {
  id: string;
  title: string;
  enjeu: string;
  reponse: string;
  expertises: ExpertiseId[];
}

export const PROFILES: Profile[] = [
  {
    id: 'multi-sites',
    title: 'Entreprise multi-site',
    enjeu: 'Relier plusieurs sites par une liaison privée, sans dépendre uniquement des opérateurs télécoms.',
    reponse: 'Faisceaux hertziens point-à-point, téléphonie IP et réseau d’entreprise unifié.',
    expertises: ['telecoms', 'reseaux', 'telephonie'],
  },
  {
    id: 'campus',
    title: 'Campus & site industriel',
    enjeu: 'Couvrir de grands espaces, relier les bâtiments entre eux et sécuriser les échanges.',
    reponse: 'Backbone fibre optique, câblage cuivre certifié, Wi-Fi professionnel et liaisons hertziennes.',
    expertises: ['reseaux', 'telecoms'],
  },
  {
    id: 'sans-fibre',
    title: 'Zone sans fibre optique',
    enjeu: "Disposer d'une liaison performante là où la fibre optique n'est pas disponible.",
    reponse: 'Liaison hertzienne dédiée, à faible latence, installée rapidement et évolutive.',
    expertises: ['telecoms'],
  },
  {
    id: 'accueil',
    title: 'Accueil, salle d’attente & showroom',
    enjeu: 'Informer, diffuser et faire collaborer vos visiteurs et vos équipes.',
    reponse: 'Affichage dynamique piloté centralement, sonorisation, visioconférence et projection sans fil.',
    expertises: ['audiovisuel'],
  },
];

export interface Scenario {
  index: string;
  title: string;
  context: string;
  steps: string[];
  expertises: ExpertiseId[];
}

export const SCENARIOS: Scenario[] = [
  {
    index: '01',
    title: 'Interconnecter deux sites',
    context: 'Deux implantations à relier de manière privée et sécurisée, avec une qualité de service maîtrisée.',
    steps: [
      'Liaison hertzienne point-à-point entre les deux sites',
      'Téléphonie IP pour relier les équipes',
      'Réseau local certifié à chaque extrémité',
    ],
    expertises: ['telecoms', 'telephonie', 'reseaux'],
  },
  {
    index: '02',
    title: "Moderniser le réseau d'un bâtiment",
    context: 'Un réseau local à structurer, certifier et compléter par une couverture Wi-Fi professionnelle.',
    steps: [
      'Audit et étude des besoins',
      'Câblage cuivre Cat6 / Cat6A ou fibre optique',
      'Wi-Fi professionnel sécurisé WPA2 / WPA3, géré centralement',
    ],
    expertises: ['reseaux'],
  },
  {
    index: '03',
    title: "Équiper un espace d'accueil",
    context: 'Un espace visiteurs qui doit informer, diffuser et faciliter les échanges.',
    steps: [
      'Affichage dynamique et pilotage centralisé',
      'Sonorisation et systèmes de conférence',
      'Visioconférence et projection sans fil',
    ],
    expertises: ['audiovisuel'],
  },
  {
    index: '04',
    title: 'Équiper les équipes',
    context: 'Des postes de travail complets, des serveurs adaptés et une salle de réunion opérationnelle.',
    steps: [
      'Serveurs fichiers, applications et sauvegarde',
      'Ordinateurs de bureau et laptops',
      'Périphériques : écrans, imprimantes, scanners, accessoires',
    ],
    expertises: ['informatique', 'audiovisuel'],
  },
];
