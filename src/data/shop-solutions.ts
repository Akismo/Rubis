import type { ShopSolution } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Solutions par secteur — textes traduits en français d'après les pages     */
/*  solution officielles Fanvil (Medical, Hotel, Educational, Industrial).    */
/* -------------------------------------------------------------------------- */

const PEXELS_NOTE =
  'Photo d’illustration (Pexels) — ne représente pas un chantier réalisé par Rubis Entreprises IRT.';
const FANVIL_VISUALS = 'Visuels et schémas : documentation officielle Fanvil.';

const board = (folder: string, file: string, alt: string, caption: string) => ({
  src: `/media/solutions/${folder}/${file}`,
  alt,
  caption,
});

export const SHOP_SOLUTIONS: ShopSolution[] = [
  {
    slug: 'sante',
    name: 'Santé & établissements de soins',
    shortName: 'Santé',
    sector: 'Cliniques, hôpitaux, maisons de retraite',
    eyebrow: 'Solution · Santé',
    tagline: 'Appel infirmière et interphonie : des soins plus réactifs, une information claire.',
    intro:
      'Le système d’appel infirmière Fanvil repose sur les protocoles IP et SIP et s’adresse aux maisons de retraite, cliniques, résidences assistées et hôpitaux. Il réunit un système d’appel d’urgence et une interphonie infirmière pour faciliter le quotidien des résidents, des soignants et des patients.',
    image: '/media/solutions/medical/hero.jpg',
    imageAlt: 'Équipe soignante dans un établissement de santé, visuel officiel Fanvil',
    imageCredit: FANVIL_VISUALS,
    value: [
      {
        title: 'Une information claire en un coup d’œil',
        text: 'La console infirmière affiche le numéro de chambre et de lit des appels entrants ; des couleurs et sonneries différentes signalent le type d’appel pour une réponse rapide.',
      },
      {
        title: 'Appel instantané, soins continus',
        text: 'Connexion de multiples appareils : en cas d’urgence, le patient déclenche un appel d’aide à tout moment et depuis n’importe quel point de la chambre ou de la salle de bain.',
      },
      {
        title: 'Plusieurs moyens d’alerte',
        text: 'Voyants de porte, affichages de couloir, annonces sonores et renvoi vers des appareils mobiles permettent aux soignants d’agir rapidement.',
      },
      {
        title: 'Déploiement simple, configuration centralisée',
        text: 'Collecte des informations des appareils via l’application Device Link, synchronisation Bluetooth avec la console A320i et configuration centralisée des extensions.',
      },
      {
        title: 'Intégration multi-systèmes',
        text: 'S’intègre au système de diffusion et aux portiers Fanvil : annonces d’urgence, diffusion par zone, appel en un clic et ouverture de porte à distance.',
      },
    ],
    topology: {
      src: '/media/solutions/medical/topologie.jpg',
      alt: 'Schéma de topologie de la solution médicale Fanvil : console A320i au poste infirmier, intercoms de chambre, voyants CL-01, affichages CMD-01 et entrée d’hôpital',
      caption:
        'Schéma de topologie officiel Fanvil : la console A320i, les intercoms de chambre, les voyants CL-01 et les affichages CMD-01 convergent via le réseau IP.',
    },
    scenario: {
      src: '/media/solutions/medical/scenario.jpg',
      alt: 'Scénario d’application de la solution médicale Fanvil : poste infirmier, médecin, pharmacie, chambre, couloir et clinique',
      caption:
        'Scénario d’application officiel Fanvil : soignants, chambres, couloirs, clinique et pharmacie échangent via le système d’appel et de diffusion.',
    },
    products: [
      'fanvil-a320i',
      'fanvil-y501',
      'fanvil-x305',
      'fanvil-cl01',
      'fanvil-cmd01',
      'fanvil-kt10-kt20',
      'fanvil-kt30',
      'fanvil-kt31',
    ],
    notes: [
      'Textes traduits et adaptés de la page Medical Solution officielle Fanvil ; les schémas et illustrations sont les visuels officiels Fanvil (libellés d’origine en anglais).',
      'La compatibilité entre équipements (console, intercoms, voyants, boutons) et les fonctions disponibles dépendent du firmware et de la configuration retenus. Prix et configuration sur devis.',
    ],
    source: 'https://fanvil.com/solution/MedicalSolution.html',
    sourceLabel: 'fanvil.com — Medical Solution',
  },
  {
    slug: 'hotellerie',
    name: 'Hôtellerie & restauration',
    shortName: 'Hôtellerie',
    sector: 'Hôtels, résidences, restaurants',
    eyebrow: 'Solution · Hôtellerie',
    tagline: 'Téléphonie, interphonie et diffusion unifiées pour les hôtels de taille petite et moyenne.',
    intro:
      'La solution hôtelière Fanvil réunit téléphonie, interphonie, diffusion et contrôle d’accès sur une infrastructure IP unifiée. Elle simplifie le travail de l’accueil, de la réception et des services, et s’intègre aux systèmes existants (téléphonie, interphonie, diffusion, vidéosurveillance).',
    image: '/media/solutions/hotellerie.jpg',
    imageAlt: 'Hall et réception d’un hôtel, photo d’illustration',
    imageCredit: `${PEXELS_NOTE} Planches de présentation : documentation officielle Fanvil (Hotel Solution).`,
    value: [],
    board: [
      board(
        'hotellerie',
        'board-1.webp',
        'Planche Fanvil sur les défis des hôtels de taille petite et moyenne taille : budgets limités, maintenance complexe, manque de personnel, formation, équipements sous-utilisés',
        'Les défis des hôtels de taille petite et moyenne : budgets, maintenance, personnel et équipements existants.'
      ),
      board(
        'hotellerie',
        'board-2.webp',
        'Vue d’ensemble Fanvil « Audio and Video IoT Solutions » : 2-Wire, périphériques de réunion, téléphonie, portiers, diffusion, interphonie et contrôle d’accès sur un réseau unifié',
        'Solutions audio et vidéo IoT : un réseau unifié pour la téléphonie, l’interphonie, la diffusion et le contrôle d’accès.'
      ),
      board(
        'hotellerie',
        'board-3.webp',
        'Schéma de topologie de la solution hôtelière Fanvil : panneau IoT, points d’accès Wi-Fi, réseau local, postes IP, intercoms et diffusion',
        'Schéma de topologie : équipements Wi-Fi, téléphonie IP, interphonie et diffusion reliés au réseau local.'
      ),
      board(
        'hotellerie',
        'board-4.webp',
        'Intégration des communications unifiées dans l’hôtel : téléphonie, interphonie, diffusion et vidéosurveillance sur une même plateforme',
        'Intégration des communications unifiées : interphonie, diffusion, téléphonie et vidéosurveillance.'
      ),
      board(
        'hotellerie',
        'board-5.webp',
        'Prévention, traitement en cours et revue après incident : caméra IA, alarme et analyse pour la sécurité de l’hôtel',
        'Prévention, traitement en temps réel et revue après incident.'
      ),
      board(
        'hotellerie',
        'board-6.webp',
        'Excellence opérationnelle : moins de maintenance, plus de productivité et de satisfaction client grâce à l’intégration des systèmes',
        'Excellence opérationnelle : moins de maintenance, plus de disponibilité pour les équipes.'
      ),
      board(
        'hotellerie',
        'board-7.webp',
        'Retour d’expérience officiel Fanvil : présentation du projet et des objectifs obtenus',
        'Retour d’expérience officiel Fanvil présenté dans la documentation de la solution.'
      ),
      board(
        'hotellerie',
        'board-8.webp',
        'Fonctions clés et valeur de la solution hôtelière Fanvil : téléphonie IP, diffusion et intercom, portiers et interphonie',
        'Fonctions clés et valeur de la solution : téléphonie IP, diffusion, intercom et portiers.'
      ),
    ],
    products: [
      'fanvil-v60p',
      'fanvil-v65',
      'fanvil-v66-pro',
      'zycoo-coovox-t100',
      'zycoo-coovox-t200',
      'dell-poweredge-t360',
    ],
    notes: [
      'Les planches présentées sont les visuels officiels de la page Hotel Solution de Fanvil (libellés d’origine en anglais) ; les produits associés ci-dessous sont ceux que nous déployons pour la téléphonie, l’accueil et l’informatique de l’hôtel.',
      'Prix et configuration sur devis selon le nombre de postes, de lignes et de sites.',
    ],
    source: 'https://fanvil.com/solution/Hotel.html',
    sourceLabel: 'fanvil.com — Hotel Solution',
  },
  {
    slug: 'education',
    name: 'Éducation & campus',
    shortName: 'Éducation',
    sector: 'Écoles, universités, centres de formation',
    eyebrow: 'Solution · Éducation',
    tagline: 'Téléphonie, interphonie, diffusion et contrôle d’accès pour un campus plus sûr.',
    intro:
      'La solution éducation Fanvil intègre la téléphonie, le contrôle d’accès vidéo, l’interphonie d’urgence, la diffusion publique, l’intercom sans fil, la conférence multipartite et la vidéosurveillance. Elle aide les établissements à réduire leurs investissements, à simplifier les opérations quotidiennes et à améliorer la collaboration.',
    image: '/media/solutions/education/hero.jpg',
    imageAlt: 'Illustration officielle Fanvil de la solution éducation : téléphonie, interphonie, diffusion et contrôle d’accès',
    imageCredit: FANVIL_VISUALS,
    value: [
      {
        title: 'Créer un environnement d’apprentissage sûr',
        text: 'Les intercoms et haut-parleurs IP intègrent détection sonore, alarmes de cri et reconnaissance de mots-clés pour renforcer la protection des élèves et du personnel.',
      },
      {
        title: 'Étendre les capacités du personnel',
        text: 'L’interphonie et la surveillance environnementale des bornes de diffusion améliorent la perception de l’environnement et permettent une réponse rapide par la voix.',
      },
      {
        title: 'Renforcer la connaissance de la situation',
        text: 'Intercoms et bornes de diffusion compatibles SIP et ONVIF s’intègrent aux systèmes de vidéosurveillance : le centre de contrôle dispose d’une vision complète des élèves et du personnel.',
      },
      {
        title: 'Réduire les investissements, améliorer la collaboration',
        text: 'Interphonie, diffusion, téléphonie et alarme vidéo réunies dans une seule solution ; en situation d’urgence, la collaboration est plus efficiente.',
      },
    ],
    topology: {
      src: '/media/solutions/education/topologie.jpg',
      alt: 'Schéma de topologie de la solution éducation Fanvil : centre de contrôle, réseau LAN, accueil, salles de classe, parking, portails et dortoirs, sécurité et espaces publics',
      caption:
        'Schéma de topologie officiel Fanvil : du centre de contrôle (A320i, intercom sans fil, passerelle W712) aux salles de classe, parkings, portails, sécurité et espaces publics.',
    },
    scenario: {
      src: '/media/solutions/education/scenario.jpg',
      alt: 'Scénario d’application de la solution éducation Fanvil',
      caption: 'Scénario d’application officiel Fanvil pour un campus.',
    },
    brochure: {
      href: 'https://www.fanvil.com/upload/files/20250108/1605200t2r.pdf',
      label: 'Brochure de la solution Fanvil (PDF)',
    },
    products: [
      'fanvil-i16v',
      'fanvil-pa2s',
      'fanvil-a212',
      'fanvil-a12',
      'fanvil-a233',
      'fanvil-i67',
      'fanvil-broadcast-intercom',
      'linkvil-w712',
    ],
    notes: [
      'Textes traduits et adaptés de la page Educational Solution officielle Fanvil ; les schémas et illustrations sont les visuels officiels Fanvil (libellés d’origine en anglais).',
      'Les fonctions disponibles dépendent des équipements, de la version logicielle et des systèmes raccordés (vidéosurveillance, IPBX tiers). Prix et configuration sur devis.',
    ],
    source: 'https://www.fanvil.com/solution/Educational.html',
    sourceLabel: 'fanvil.com — Educational Solution',
  },
  {
    slug: 'industrie',
    name: 'Industrie & logistique',
    shortName: 'Industrie',
    sector: 'Sites industriels, entrepôts, logistique',
    eyebrow: 'Solution · Industrie',
    tagline: 'Téléphonie IP, diffusion, interphonie et contrôle d’accès pour les sites industriels.',
    intro:
      'La solution industrielle Fanvil intègre la téléphonie IP, la diffusion, l’interphonie et le contrôle d’accès pour les sites industriels, entrepôts et centres logistiques. Elle décloisonne les systèmes fragmentés, fluidifie la communication entre les équipes terrain et les bureaux et simplifie l’exploitation.',
    image: '/media/solutions/industrie.jpg',
    imageAlt: 'Entrepôt logistique moderne avec rayonnages et postes de travail, photo d’illustration',
    imageCredit: `${PEXELS_NOTE} Planches de présentation : documentation officielle Fanvil (Industrial Solution).`,
    value: [],
    board: [
      board(
        'industrie',
        'board-1.webp',
        'Planche Fanvil sur le contexte industriel : systèmes fragmentés, maintenance complexe et environnements exigeants',
        'Contexte industriel : systèmes fragmentés, maintenance complexe, environnements exigeants.'
      ),
      board(
        'industrie',
        'board-2.webp',
        'Vue d’ensemble de la solution industrielle Fanvil : interphonie, téléphonie, portiers, diffusion, contrôle d’accès et vidéosurveillance sur un réseau unifié',
        'Vue d’ensemble : interphonie, téléphonie, portiers, diffusion, contrôle d’accès et vidéosurveillance sur un réseau unifié.'
      ),
      board(
        'industrie',
        'board-3.webp',
        'Schéma de topologie de la solution industrielle Fanvil : centre de contrôle, réseau local, accueil, salles de réunion et de production, quais, portails et entrepôts',
        'Schéma de topologie : du centre de contrôle aux bureaux, ateliers, quais, portails et entrepôts.'
      ),
      board(
        'industrie',
        'board-4.webp',
        'Valeur de la solution industrielle Fanvil : intégrée et efficace, sûre et fiable, évolutive',
        'Valeur de la solution : intégrée et efficace, sûre et fiable, évolutive.'
      ),
      board(
        'industrie',
        'board-5.webp',
        'Prévention, traitement en cours et revue après incident sur un site industriel',
        'Prévention, traitement en temps réel et revue après incident.'
      ),
      board(
        'industrie',
        'board-6.webp',
        'Étude de cas officielle Fanvil présentée dans la documentation de la solution industrielle',
        'Étude de cas officielle Fanvil présentée dans la documentation de la solution.'
      ),
      board(
        'industrie',
        'board-7.webp',
        'Produits d’application et résultats du projet dans la documentation Fanvil de la solution industrielle',
        'Produits d’application et résultats du projet (documentation officielle Fanvil).'
      ),
    ],
    products: [
      'fanvil-v61g',
      'fanvil-v66',
      'zycoo-coovox-t200',
      'zycoo-coovox-t600',
      'dell-poweredge-r660',
      'hpe-proliant-dl360-gen11',
    ],
    notes: [
      'Les planches présentées sont les visuels officiels de la page Industrial Solution de Fanvil (libellés d’origine en anglais) ; les produits associés ci-dessous sont ceux que nous déployons pour la téléphonie, les réseaux et les serveurs du site.',
      'Prix et configuration sur devis, selon le nombre de postes, de sites et les modules retenus.',
    ],
    source: 'https://fanvil.com/solution/IndustrialSolution.html',
    sourceLabel: 'fanvil.com — Industrial Solution',
  },
];
