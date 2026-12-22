import type { ShopSolution } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Solutions par secteur — architectures types autour des produits boutique  */
/*  Aucune référence client ni chiffre inventé : descriptions d'architecture. */
/* -------------------------------------------------------------------------- */

const PEXELS_NOTE =
  'Photo d’illustration (Pexels) — ne représente pas un chantier réalisé par Rubis Entreprises IRT.';

export const SHOP_SOLUTIONS: ShopSolution[] = [
  {
    slug: 'sante',
    name: 'Santé & établissements de soins',
    shortName: 'Santé',
    sector: 'Cliniques, hôpitaux, cabinets',
    eyebrow: 'Solution · Santé',
    tagline: 'Une téléphonie fiable pour l’accueil, les soins et les urgences.',
    intro:
      "Relier l’accueil, les services de soins, l’administration et les sites annexes sur un même système de communication : postes IP Fanvil, autocommutateur Zycoo CooVox et serveurs Dell PowerEdge ou HPE ProLiant.",
    image: '/media/solutions/sante.jpg',
    imageAlt: 'Équipe soignante à l’accueil d’un établissement de santé, photo d’illustration',
    imageCredit: PEXELS_NOTE,
    value: [
      {
        title: 'Accueil et standard joignables',
        text: 'Réception, renvois et files d’attente pour orienter les appels vers le bon service sans transferts manuels.',
      },
      {
        title: 'Communication interne instantanée',
        text: 'Postes IP, intercoms SIP et paging pour joindre un service, un bureau ou une salle en quelques secondes.',
      },
      {
        title: 'Traçabilité des appels',
        text: 'Enregistrement local des conversations (selon configuration Zycoo, ~400 h sur T100 ou ~30 000 h sur T200/T600) et journal des appels.',
      },
      {
        title: 'Évolutif avec l’établissement',
        text: 'De 100 à 600 extensions selon le PBX ; ajout de postes, de sites ou de passerelles pour les lignes et postes analogiques existants.',
      },
    ],
    architectureIntro:
      'Architecture type : les postes convergent vers le PBX Zycoo, qui gère les appels internes, l’enregistrement et les accès opérateurs, tandis que les serveurs hébergent les applications de l’établissement.',
    tiers: [
      {
        tier: '01',
        title: 'Postes & terminaux',
        items: [
          {
            name: 'Fanvil V61G',
            detail: 'Postes IP d’accueil et de bureau : voix HD, Gigabit, PoE, 6 voies de conférence.',
            product: 'fanvil-v61g',
          },
          {
            name: 'Fanvil V65',
            detail: 'Standard et postes dirigeants : écran 4,3", 20 lignes SIP, jusqu’à 45 touches DSS.',
            product: 'fanvil-v65',
          },
          {
            name: 'Postes analogiques existants',
            detail: 'Conservés via les modules FXS-200 (T100 / T100-A4) ou une passerelle FXS compatible.',
          },
        ],
      },
      {
        tier: '02',
        title: 'Réseau local',
        items: [
          {
            name: 'Câblage cuivre Cat6 / Cat6A',
            detail: 'Brassage certifié EN 50173 et alimentation PoE des postes Fanvil (IEEE 802.3af).',
          },
          {
            name: 'Wi-Fi professionnel',
            detail: 'Couverture WPA2 / WPA3 avec gestion centralisée pour les zones administratives et de consultation.',
          },
        ],
      },
      {
        tier: '03',
        title: 'Cœur de services',
        items: [
          {
            name: 'Zycoo CooVox T200',
            detail: 'PBX IP : IVR, files d’attente, messagerie vocale, enregistrement local, Hot Standby.',
            product: 'zycoo-coovox-t200',
          },
          {
            name: 'Zycoo CooVox T600',
            detail: 'Jusqu’à 600 extensions et 150 appels simultanés pour les grands sites, avec modules FXO/FXS ou PRI.',
            product: 'zycoo-coovox-t600',
          },
          {
            name: 'Dell PowerEdge R360',
            detail: 'Serveur 1U pour les applications métier, la sauvegarde et la supervision.',
            product: 'dell-poweredge-r360',
          },
        ],
      },
      {
        tier: '04',
        title: 'Accès externe & continuité',
        items: [
          {
            name: 'Trunks SIP / IMS',
            detail: 'Raccordement aux opérateurs ; trunks illimités sur CooVox.',
          },
          {
            name: 'Lignes analogiques & PRI',
            detail: 'Modules FXO-200, modules FXO/FXS ou PRI E1/T1 selon le PBX retenu.',
          },
          {
            name: 'Accès distant',
            detail: 'CooTeam (desktop, mobile, web) et Remote Connect via un plan annuel CooVox Care.',
          },
        ],
      },
    ],
    products: [
      'fanvil-v61g',
      'fanvil-v65',
      'zycoo-coovox-t200',
      'zycoo-coovox-t600',
      'dell-poweredge-r360',
      'hpe-proliant-dl320-gen11',
    ],
    families: [
      'telephonie-ip-proprietaire',
      'cablage-structure-cuivre-rj45',
      'reseau-sans-fil-professionnel',
      'serveurs-fichiers-applications-sauvegarde',
    ],
    notes: [
      'Périmètre : téléphonie IP, réseau local et serveurs. Pour un système d’appel infirmière (console A320i, intercoms Y501, poste X305, voyants CL-01…), Fanvil propose une solution dédiée : parlons-en pour l’intégrer à votre projet.',
      'Les fonctions citées dépendent du modèle de PBX et des licences applicables (CooTeam Business, CooVox Care). Prix et configuration sur devis.',
    ],
    source: 'https://fanvil.com/solution/MedicalSolution.html',
    sourceLabel: 'fanvil.com — Medical Solution (appel infirmière)',
  },
  {
    slug: 'hotellerie',
    name: 'Hôtellerie & restauration',
    shortName: 'Hôtellerie',
    sector: 'Hôtels, résidences, restaurants',
    eyebrow: 'Solution · Hôtellerie',
    tagline: 'Accueil, réception et services : une téléphonie pensée pour l’expérience client.',
    intro:
      'Équiper la réception, les étages, la restauration et l’administration d’un système de communication unifié, de l’accueil téléphonique aux postes internes et aux annonces.',
    image: '/media/solutions/hotellerie.jpg',
    imageAlt: 'Hall et réception d’un hôtel, photo d’illustration',
    imageCredit: PEXELS_NOTE,
    value: [
      {
        title: 'Réception centralisée',
        text: 'Standard, renvois et files d’attente pour orienter les appels (réservations, réception, room service) vers le bon service.',
      },
      {
        title: 'Postes dans chaque service',
        text: 'Postes IP Fanvil pour les bureaux, la réception et les back-offices ; postes analogiques existants conservés via modules FXS.',
      },
      {
        title: 'Annonces et informations',
        text: 'Messages et annonces diffusés depuis les interfaces Zycoo (CooTeam, Operator Panel) ; information des clients via l’affichage dynamique.',
      },
      {
        title: 'Sécurité et continuité',
        text: 'Hot Standby du PBX (second CooVox appairé), alimentation PoE des postes et enregistrement local des appels.',
      },
    ],
    architectureIntro:
      'Architecture type : la réception et les services partagent le même PBX ; les appels externs arrivent par trunk SIP ou lignes analogiques, et l’enregistrement local reste sur le CooVox.',
    tiers: [
      {
        tier: '01',
        title: 'Postes & terminaux',
        items: [
          {
            name: 'Fanvil V60P',
            detail: 'Postes IP pour les services et back-offices : écran couleur 2,4", 4 lignes SIP, PoE.',
            product: 'fanvil-v60p',
          },
          {
            name: 'Fanvil V65',
            detail: 'Poste de réception : écran 4,3" inclinable, 20 lignes SIP, jusqu’à 45 touches DSS.',
            product: 'fanvil-v65',
          },
          {
            name: 'Fanvil V66 Pro',
            detail: 'Poste tactile 7" avec combiné Bluetooth BTH60 fourni.',
            product: 'fanvil-v66-pro',
          },
        ],
      },
      {
        tier: '02',
        title: 'Réseau local',
        items: [
          {
            name: 'Câblage cuivre PoE',
            detail: 'Cat6 / Cat6A certifié EN 50173 pour les postes et bornes Wi-Fi.',
          },
          {
            name: 'Wi-Fi professionnel',
            detail: 'Couverture WPA2 / WPA3 pour les espaces communs et les bureaux.',
          },
        ],
      },
      {
        tier: '03',
        title: 'Cœur de services',
        items: [
          {
            name: 'Zycoo CooVox T100',
            detail: 'PBX compact : 100 extensions, 50 appels simultanés, 2 ports analogiques (FXO ou FXS).',
            product: 'zycoo-coovox-t100',
          },
          {
            name: 'Zycoo CooVox T200',
            detail: '200 extensions et 80 appels simultanés, modules FXO/FXS et HDD 2 To pour l’enregistrement.',
            product: 'zycoo-coovox-t200',
          },
          {
            name: 'Dell PowerEdge T360',
            detail: 'Serveur tour pour le PMS, les applications de gestion et la sauvegarde.',
            product: 'dell-poweredge-t360',
          },
        ],
      },
      {
        tier: '04',
        title: 'Accès externe & usages',
        items: [
          {
            name: 'Trunks SIP',
            detail: 'Raccordement opérateur pour les appels entrants et sortants.',
          },
          {
            name: 'Lignes analogiques',
            detail: 'Modules FXO-200 (T100 / T100-A4) ou modules FXO/FXS sur T200 selon les lignes existantes.',
          },
          {
            name: 'Mobilité du personnel',
            detail: 'CooTeam sur mobile pour les équipes itinérantes ; Remote Connect via CooVox Care.',
          },
        ],
      },
    ],
    products: [
      'fanvil-v60p',
      'fanvil-v65',
      'fanvil-v66-pro',
      'zycoo-coovox-t100',
      'zycoo-coovox-t200',
      'dell-poweredge-t360',
    ],
    families: [
      'telephonie-ip-proprietaire',
      'affichage-dynamique',
      'reseau-sans-fil-professionnel',
      'audio-sonorisation-et-visioconference',
    ],
    notes: [
      'Périmètre : téléphonie IP, réseau local, affichage et informatique. Les fonctions de standard (réveil, musique d’attente, annonces) sont assurées par le PBX Zycoo selon configuration et licences.',
      'Aucun tarif n’est affiché : la configuration et le devis sont établis selon le nombre de postes, de lignes et de sites.',
    ],
  },
  {
    slug: 'education',
    name: 'Éducation & campus',
    shortName: 'Éducation',
    sector: 'Écoles, universités, centres de formation',
    eyebrow: 'Solution · Éducation',
    tagline: 'Relier les salles, l’administration et les campus sur un même réseau.',
    intro:
      'Un système de communication adapté aux établissements : standard et scolarité, postes pour l’administration, serveur de fichiers, réseau Wi-Fi maîtrisé et équipements pour les salles de réunion et amphis.',
    image: '/media/solutions/education.jpg',
    imageAlt: 'Étudiants dans un amphithéâtre universitaire, photo d’illustration',
    imageCredit: PEXELS_NOTE,
    value: [
      {
        title: 'Standard et scolarité joignables',
        text: 'Files d’attente et renvois pour l’accueil, la scolarité et la direction.',
      },
      {
        title: 'Postes pour l’administration et les salles',
        text: 'Postes IP Fanvil alimentés en PoE et provisionnés automatiquement (PnP) depuis le PBX.',
      },
      {
        title: 'Salles de réunion et amphis',
        text: 'Visioconférence, projection sans fil et sonorisation pour les réunions pédagogiques.',
      },
      {
        title: 'Réseau et Wi-Fi maîtrisés',
        text: 'Câblage certifié, Wi-Fi WPA2 / WPA3 et segmentation VLAN entre administration, pédagogie et invités.',
      },
    ],
    architectureIntro:
      'Architecture type : un PBX Zycoo pour la voix, un serveur local pour les fichiers et applications pédagogiques, et un réseau segmenté pour les postes, le Wi-Fi et les équipements de salle.',
    tiers: [
      {
        tier: '01',
        title: 'Postes & terminaux',
        items: [
          {
            name: 'Fanvil V61G',
            detail: 'Postes administratifs : écran couleur 2,4", 4 lignes SIP, Gigabit et PoE.',
            product: 'fanvil-v61g',
          },
          {
            name: 'Fanvil V64',
            detail: 'Scolarité et secrétariat : 12 lignes SIP, jusqu’à 21 touches DSS, Wi-Fi 2,4 / 5 GHz.',
            product: 'fanvil-v64',
          },
          {
            name: 'CooTeam',
            detail: 'Application desktop, mobile et web pour les enseignants et l’administration ; chat et réunions audio avec CooTeam Business.',
          },
        ],
      },
      {
        tier: '02',
        title: 'Réseau local',
        items: [
          {
            name: 'Câblage cuivre & fibre',
            detail: 'Cat6 / Cat6A et fibre optique pour relier les bâtiments, avec brassage et VLAN.',
          },
          {
            name: 'Wi-Fi professionnel',
            detail: 'Couverture WPA2 / WPA3 avec gestion centralisée et réseau invités séparé.',
          },
        ],
      },
      {
        tier: '03',
        title: 'Cœur de services',
        items: [
          {
            name: 'Zycoo CooVox T100-A4',
            detail: '100 extensions et 4 ports analogiques pour les lignes et postes existants.',
            product: 'zycoo-coovox-t100-a4',
          },
          {
            name: 'Zycoo CooVox T200',
            detail: '200 extensions, 80 appels simultanés, modules analogiques et enregistrement local.',
            product: 'zycoo-coovox-t200',
          },
          {
            name: 'HPE ProLiant ML30 Gen11',
            detail: 'Serveur tour pour les fichiers pédagogiques, applications et sauvegarde.',
            product: 'hpe-proliant-ml30-gen11',
          },
        ],
      },
      {
        tier: '04',
        title: 'Accès externe & usages',
        items: [
          {
            name: 'Trunks SIP',
            detail: 'Lignes opérateur pour l’établissement ; jusqu’à 2 PRI sur le T600 pour les grands sites.',
          },
          {
            name: 'Salles de réunion & amphis',
            detail: 'Projection sans fil, visioconférence et sonorisation (gammes audiovisuelles Rubis).',
          },
          {
            name: 'Accès distant',
            detail: 'CooTeam et Remote Connect via CooVox Care pour les enseignants et l’administration.',
          },
        ],
      },
    ],
    products: [
      'fanvil-v61g',
      'fanvil-v64',
      'zycoo-coovox-t100-a4',
      'zycoo-coovox-t200',
      'hpe-proliant-ml30-gen11',
    ],
    families: [
      'telephonie-ip-proprietaire',
      'cablage-structure-cuivre-rj45',
      'reseau-sans-fil-professionnel',
      'projection-sans-fil',
      'audio-sonorisation-et-visioconference',
    ],
    notes: [
      'Périmètre : téléphonie IP, réseau, serveur et équipements audiovisuels. Les licences CooTeam Business et CooVox Care sont optionnelles.',
      'Configuration et devis établis selon le nombre de postes, de salles et de sites.',
    ],
  },
  {
    slug: 'industrie',
    name: 'Industrie & logistique',
    shortName: 'Industrie',
    sector: 'Sites industriels, entrepôts, logistique',
    eyebrow: 'Solution · Industrie',
    tagline: 'Une communication robuste entre bureaux, ateliers et sites logistiques.',
    intro:
      'Relier les bureaux, les ateliers, les quais et les sites distants : postes IP, paging, intercoms, Wi-Fi et serveurs, avec une architecture pensée pour les contraintes du terrain.',
    image: '/media/solutions/industrie.jpg',
    imageAlt: 'Entrepôt logistique moderne avec rayonnages et postes de travail, photo d’illustration',
    imageCredit: PEXELS_NOTE,
    value: [
      {
        title: 'Bureaux et ateliers reliés',
        text: 'Postes IP Fanvil et intercoms SIP pour joindre un atelier, un quai ou un bureau depuis n’importe quel poste.',
      },
      {
        title: 'Annonces et paging',
        text: 'Groupes de paging Zycoo (jusqu’à 200 participants sur T200 et T600) vers des enceintes SIP compatibles.',
      },
      {
        title: 'Sites distants interconnectés',
        text: 'Liaison hertzienne point-à-point ou fibre, et téléphonie IP entre sites via le PBX.',
      },
      {
        title: 'Continuité de service',
        text: 'Hot Standby du PBX, serveurs Dell ou HPE avec alimentations redondantes et sauvegarde.',
      },
    ],
    architectureIntro:
      'Architecture type : chaque site dispose de son réseau local et de ses postes ; le PBX centralisé gère les appels entre sites, le paging et les accès opérateurs, tandis que les serveurs hébergent ERP, supervision et sauvegarde.',
    tiers: [
      {
        tier: '01',
        title: 'Postes & terminaux',
        items: [
          {
            name: 'Fanvil V61G',
            detail: 'Postes bureau et atelier : Gigabit, PoE, 4 lignes SIP, 6 voies de conférence.',
            product: 'fanvil-v61g',
          },
          {
            name: 'Fanvil V66',
            detail: 'Poste superviseur : écran tactile 7", Wi-Fi 6, Bluetooth 5.4, 116 touches DSS virtuelles.',
            product: 'fanvil-v66',
          },
          {
            name: 'Enceintes SIP & intercoms compatibles',
            detail: 'Diffusion d’annonces et intercom via les groupes de paging du PBX.',
          },
        ],
      },
      {
        tier: '02',
        title: 'Réseau local & liaisons',
        items: [
          {
            name: 'Câblage cuivre & fibre',
            detail: 'Cat6 / Cat6A en atelier et bureaux, fibre optique pour les liaisons inter-bâtiments.',
          },
          {
            name: 'Faisceaux hertziens point-à-point',
            detail: 'Liaison privée entre deux sites lorsque le câblage n’est pas possible.',
          },
          {
            name: 'Wi-Fi professionnel',
            detail: 'Couverture WPA2 / WPA3 pour les zones de stockage et les bureaux.',
          },
        ],
      },
      {
        tier: '03',
        title: 'Cœur de services',
        items: [
          {
            name: 'Zycoo CooVox T200',
            detail: '200 extensions, 80 appels simultanés, jusqu’à 8 ports analogiques FXO / FXS.',
            product: 'zycoo-coovox-t200',
          },
          {
            name: 'Zycoo CooVox T600',
            detail: '600 extensions, 150 appels simultanés, modules analogiques ou PRI E1/T1.',
            product: 'zycoo-coovox-t600',
          },
          {
            name: 'Dell PowerEdge R660',
            detail: 'Serveur rack 1U bi-socket pour ERP, supervision et virtualisation.',
            product: 'dell-poweredge-r660',
          },
        ],
      },
      {
        tier: '04',
        title: 'Accès & continuité',
        items: [
          {
            name: 'Trunks SIP & PRI E1/T1',
            detail: 'Jusqu’à 2 PRI sur T600 ; lignes analogiques via modules FXO.',
          },
          {
            name: 'Hot Standby',
            detail: 'Bascule sur un second PBX identique (même modèle, même version logicielle) en cas de défaillance.',
          },
          {
            name: 'Accès distant',
            detail: 'CooTeam et Remote Connect (CooVox Care) pour les responsables de site.',
          },
        ],
      },
    ],
    products: [
      'fanvil-v61g',
      'fanvil-v66',
      'zycoo-coovox-t200',
      'zycoo-coovox-t600',
      'dell-poweredge-r660',
      'hpe-proliant-dl360-gen11',
    ],
    families: [
      'faisceaux-hertziens-point-a-point',
      'cablage-structure-cuivre-rj45',
      'fibre-optique-et-backbone',
      'telephonie-ip-proprietaire',
      'serveurs-fichiers-applications-sauvegarde',
    ],
    notes: [
      'Périmètre : téléphonie IP, réseaux et serveurs. Les passerelles et enceintes SIP compatibles sont choisies selon les zones à couvrir.',
      'Prix et configuration sur devis, selon le nombre de postes, de sites et les modules retenus.',
    ],
  },
];
