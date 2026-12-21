import type { ShopProduct, SpecRow } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  ZYCOO CooVox T-Series — autocommutateurs IP (IP PBX)                      */
/*  Source : fiches techniques officielles ZYCOO V5 et page CooVox.           */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/zycoo/';
const SOURCE = 'https://www.zycoo.com/coovox/';
const SOURCE_LABEL = 'zycoo.com — CooVox T-Series';
const DS = 'https://downloads.zycoo.com/datasheet/';

const CAPACITY_ROWS: SpecRow[] = [
  { label: 'Trunks SIP / IMS', value: 'Illimités' },
  { label: 'Niveaux d’IVR', value: 'Illimités' },
  { label: 'Files d’attente', value: 'Illimitées' },
  { label: 'Carnet d’adresses', value: 'Illimité' },
  { label: 'Routages entrants / sortants', value: 'Illimités' },
  { label: 'Journal des appels (CDR)', value: "Jusqu'à 500 000 entrées" },
];

const TELEPHONY_FEATURES =
  'File d’attente, IVR multi-niveaux, DISA, conditions horaires, ring group, Caller ID, Smart DID, paging et intercom, renvoi d’appel, supervision d’appel, liste noire, extension multi-appareils, transfert, appel vidéo, messagerie vocale, musique d’attente, prise d’appel, conférence à trois, réveil, sonnerie distinctive, mise en attente (parking), conférence, code PIN, enregistrement automatique, appel en attente, Follow Me, Ne pas déranger, enregistrement en un clic, numérotation abrégée, rappel, commutation d’appel, extensions Web (WebRTC)';

const MANAGEMENT_ROWS: SpecRow[] = [
  {
    label: 'Administration',
    value:
      'Interface web (chinois simplifié, chinois traditionnel, anglais, russe, espagnol) ; messages système en chinois, anglais, espagnol et français',
  },
  {
    label: 'Provisioning',
    value:
      'Découverte et configuration automatiques des téléphones IP compatibles via PnP ou code d’enregistrement rapide (Quick Register Code) ; provisionnement des passerelles G-Series',
  },
  {
    label: 'Intégrations',
    value:
      'API ouverte, annuaire LDAP automatique (téléphones H81 et H83), interconnexion CRM / PMS selon les systèmes ; CooTeam (desktop, mobile, web) avec QR code d’extension',
  },
  {
    label: 'Accès distant',
    value:
      'Remote Connect (CooTeam et téléphones SIP compatibles hors site, accès administrateur) avec un plan annuel CooVox Care ; SBC pour protéger les connexions SIP distantes',
  },
  {
    label: 'Sécurité',
    value:
      'Pare-feu iptables, politiques Geo-IP, détection et blocage automatiques des intrusions, listes blanches / noires, restriction des enregistrements d’extension par IP, sauvegarde et restauration',
  },
  {
    label: 'Rôles & permissions',
    value:
      'Administrateurs, opérateurs (extensions, fax, journaux et enregistrements autorisés), utilisateurs d’extension (WebRTC, enregistrements, messagerie), facturation, Operator Panel (transferts, paging, musique)',
  },
];

const PROTOCOL_ROWS: SpecRow[] = [
  { label: 'Signalisation', value: 'SIP (RFC 3261), IAX2' },
  { label: 'DTMF', value: 'RFC 4733, SIP INFO, in-band' },
  { label: 'Transport & sécurité', value: 'UDP, TCP, TLS, SRTP' },
  {
    label: 'Protocoles réseau',
    value: 'IPv4, IPv6, VLAN, DHCP, PPPoE, DDNS, NTP, SNTP, TFTP, SSH, HTTPS, LDAP',
  },
  { label: 'Codecs audio', value: 'Opus, G.722, G.711 (A-law / µ-law), G.729, G.726, GSM, Speex, AMR, AMR-WB' },
  { label: 'Codecs vidéo', value: 'VP8, H.264, H.263+, H.263, H.261' },
];

const NETWORK_ROWS: SpecRow[] = [
  { label: 'WAN', value: 'IP statique, DHCP ou PPPoE' },
  { label: 'VPN', value: 'PPTP et OpenVPN ; routage statique ; serveur DHCP' },
  { label: 'VLAN & NAT', value: 'VLAN sur les interfaces WAN et LAN ; IP virtuelle ; proxy SIP pour la traversée NAT' },
];

const TELEPHONY_ROWS: SpecRow[] = [
  { label: 'Fonctions téléphonie', value: TELEPHONY_FEATURES },
  { label: 'Application web', value: 'CooTeam (desktop, mobile, web) ; Operator Panel pour l’accueil et les annonces' },
];

const CORE_ROWS: SpecRow[] = [
  { label: 'Processeur', value: 'ARM quadricœur' },
  { label: 'Mémoire', value: '1 GB DDR3' },
  { label: 'Stockage système', value: 'Carte SD industrielle 8 GB' },
  { label: 'Stockage USB', value: '1 port USB (exFAT, NTFS, EXT3, EXT4) — extension jusqu’à 1 To' },
  { label: 'Réseau', value: 'WAN 10/100/1000 Mbps ; LAN 10/100 Mbps' },
  { label: 'Console & reset', value: '1 port console 115 200 bps ; bouton Reset' },
  { label: 'Alimentation', value: '12 V DC, 1 A' },
  { label: 'Dimensions', value: '170 × 115 × 30 mm' },
  { label: 'Poids', value: '0,6 kg' },
];

const analogSpecs = (analog: string, extra: string): SpecRow[] => [
  { label: 'Ports analogiques', value: analog },
  { label: 'Extensions', value: "Jusqu'à 100" },
  { label: 'Appels simultanés', value: "Jusqu'à 50" },
  { label: 'Conférence', value: '30 participants recommandés, 50 maximum' },
  { label: 'Groupe de paging', value: '30 participants recommandés' },
  { label: 'Enregistrement local', value: 'Environ 400 heures (selon format et stockage disponible)' },
  { label: 'Passerelles externes', value: extra },
];

export const ZYCOO_PRODUCTS: ShopProduct[] = [
  {
    slug: 'zycoo-coovox-t100',
    brand: 'Zycoo',
    brandId: 'zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    model: 'T100',
    name: 'Zycoo CooVox T100',
    positioning: 'Compact · 2 ports analogiques',
    tagline: 'Le PBX IP compact pour 100 extensions, avec 2 ports FXO ou FXS.',
    summary:
      "Autocommutateur IP compact pour les PME : jusqu'à 100 extensions et 50 appels simultanés, dans un boîtier de 170 mm. Un module analogique embarqué offre 2 ports FXO (lignes analogiques) ou 2 ports FXS (téléphones analogiques), au choix à la configuration.",
    stage: 'slate',
    images: [
      { src: `${BASE}coovox-t100-1.webp`, alt: 'Zycoo CooVox T100 de face, boîtier blanc à façade bleue', label: 'Face avant' },
      { src: `${BASE}coovox-t100-2.webp`, alt: 'Face arrière du CooVox T100 : port console, LAN, WAN, USB, 2 ports analogiques et alimentation', label: 'Face arrière' },
    ],
    keySpecs: [
      { label: 'Extensions', value: '100' },
      { label: 'Appels simultanés', value: '50' },
      { label: 'Ports analogiques', value: '2 (FXO ou FXS)' },
      { label: 'Stockage', value: '8 GB SD · ~400 h' },
    ],
    badges: ['100 extensions', '2 FXO ou 2 FXS', 'Hot Standby', 'Enregistrement local', 'CooTeam & Operator Panel'],
    highlights: [
      {
        title: 'Un module analogique au choix',
        text: 'Un emplacement embarqué, 2 ports analogiques : module FXO-200 pour deux lignes PSTN ou module FXS-200 pour deux téléphones analogiques, sélectionnés à la configuration.',
      },
      {
        title: 'Compact, silencieux, complet',
        text: '170 × 115 × 30 mm pour 0,6 kg : processeur ARM quadricœur, 1 GB DDR3, carte SD industrielle de 8 GB et port USB pour étendre le stockage jusqu’à 1 To.',
      },
      {
        title: 'Enregistrement local et Hot Standby',
        text: 'Environ 400 heures d’enregistrement local, jusqu’à 500 000 CDR, et bascule automatique sur un second T100 appairé en cas de défaillance.',
      },
      {
        title: 'Provisioning et applications',
        text: 'Provisioning PnP, CooTeam sur desktop/mobile/web avec QR code d’extension, Operator Panel pour l’accueil, API ouverte et Remote Connect via CooVox Care.',
      },
    ],
    specs: [
      { title: 'Capacité & interfaces', rows: analogSpecs('2 ports RJ11 : 2 FXO (lignes) ou 2 FXS (téléphones)', 'Passerelles G-Series compatibles FXO / FXS pour ajouter des ports analogiques') },
      { title: 'Téléphonie & applications', rows: [...TELEPHONY_ROWS, ...CAPACITY_ROWS] },
      { title: 'Système & connectivité', rows: [...CORE_ROWS, ...NETWORK_ROWS] },
      { title: 'Protocoles & codecs', rows: PROTOCOL_ROWS },
      { title: 'Administration & sécurité', rows: MANAGEMENT_ROWS },
    ],
    datasheet: `${DS}CooVox_T100_Datasheet.pdf`,
    datasheetLabel: 'Fiche technique ZYCOO CooVox T100 (PDF, V5)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'zycoo-coovox-t100-s',
    brand: 'Zycoo',
    brandId: 'zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    model: 'T100-S',
    name: 'Zycoo CooVox T100-S',
    positioning: 'Compact · 100 % SIP',
    tagline: 'Le même PBX 100 extensions, sans port analogique : tout en SIP.',
    summary:
      "Version SIP du CooVox T100 : jusqu'à 100 extensions et 50 appels simultanés, sans module analogique interne. Les téléphones IP et les trunks SIP sont connectés nativement ; pour des lignes PSTN ou des téléphones analogiques, une passerelle externe compatible est requise.",
    stage: 'slate',
    images: [
      { src: `${BASE}coovox-t100-s-1.webp`, alt: 'Zycoo CooVox T100-S de face, boîtier blanc à façade bleue', label: 'Face avant' },
      { src: `${BASE}coovox-t100-s-2.webp`, alt: 'Face arrière du CooVox T100-S : port console, LAN, WAN, USB et alimentation, sans port analogique', label: 'Face arrière' },
    ],
    keySpecs: [
      { label: 'Extensions', value: '100' },
      { label: 'Appels simultanés', value: '50' },
      { label: 'Ports analogiques', value: 'Aucun (SIP natif)' },
      { label: 'Stockage', value: '8 GB SD · ~400 h' },
    ],
    badges: ['100 extensions', 'Sans port analogique', 'Hot Standby', 'Enregistrement local', 'CooTeam & Operator Panel'],
    highlights: [
      {
        title: 'Natif SIP, sans analogique',
        text: 'Aucun port analogique interne ni emplacement téléphonie : connectez directement vos téléphones IP et vos trunks SIP. Pour l’analogique, ajoutez une passerelle compatible.',
      },
      {
        title: 'Même socle matériel que le T100',
        text: '170 × 115 × 30 mm, processeur ARM quadricœur, 1 GB DDR3, carte SD industrielle de 8 GB, port USB et double interface réseau WAN Gigabit / LAN Fast Ethernet.',
      },
      {
        title: 'Enregistrement local et Hot Standby',
        text: 'Environ 400 heures d’enregistrement local, jusqu’à 500 000 CDR, et reprise automatique assurée par un second T100-S appairé et synchronisé.',
      },
      {
        title: 'Provisioning et applications',
        text: 'PnP, code d’enregistrement rapide, CooTeam avec QR code, Operator Panel, API ouverte et Remote Connect via un plan CooVox Care.',
      },
    ],
    specs: [
      { title: 'Capacité & interfaces', rows: analogSpecs('Aucun port analogique interne ; accès PSTN via trunk SIP', 'Passerelle G-Series externe compatible pour téléphones analogiques (FXS) ou lignes PSTN (FXO)') },
      { title: 'Téléphonie & applications', rows: [...TELEPHONY_ROWS, ...CAPACITY_ROWS] },
      { title: 'Système & connectivité', rows: [...CORE_ROWS, ...NETWORK_ROWS] },
      { title: 'Protocoles & codecs', rows: PROTOCOL_ROWS },
      { title: 'Administration & sécurité', rows: MANAGEMENT_ROWS },
    ],
    datasheet: `${DS}CooVox_T100-S_Datasheet.pdf`,
    datasheetLabel: 'Fiche technique ZYCOO CooVox T100-S (PDF, V5)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'zycoo-coovox-t100-a4',
    brand: 'Zycoo',
    brandId: 'zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    model: 'T100-A4',
    name: 'Zycoo CooVox T100-A4',
    positioning: 'Compact · 4 ports analogiques',
    tagline: '100 extensions et 4 ports analogiques FXO, FXS ou mixtes.',
    summary:
      "Version 4 ports analogiques du CooVox T100 : deux modules embarqués de 2 ports, configurables en 4 FXO, 4 FXS ou 2 FXO + 2 FXS. Toujours jusqu'à 100 extensions et 50 appels simultanés, pour relier lignes PSTN et téléphones analogiques existants.",
    stage: 'slate',
    images: [
      { src: `${BASE}coovox-t100-a4-1.webp`, alt: 'Zycoo CooVox T100-A4 de face, boîtier blanc à façade bleue', label: 'Face avant' },
      { src: `${BASE}coovox-t100-a4-2.webp`, alt: 'Face arrière du CooVox T100-A4 avec ses 4 ports analogiques RJ11', label: 'Face arrière' },
    ],
    keySpecs: [
      { label: 'Extensions', value: '100' },
      { label: 'Appels simultanés', value: '50' },
      { label: 'Ports analogiques', value: '4 (FXO / FXS / mixtes)' },
      { label: 'Stockage', value: '8 GB SD · ~400 h' },
    ],
    badges: ['100 extensions', '4 FXO / 4 FXS / 2+2', 'Hot Standby', 'Enregistrement local', 'CooTeam & Operator Panel'],
    highlights: [
      {
        title: 'Quatre ports analogiques modulaires',
        text: 'Deux modules embarqués de 2 ports : 4 FXO pour quatre lignes PSTN, 4 FXS pour quatre téléphones analogiques, ou 2 FXO + 2 FXS en configuration mixte.',
      },
      {
        title: 'Le format compact du T100',
        text: '170 × 115 × 30 mm, processeur ARM quadricœur, 1 GB DDR3, carte SD industrielle de 8 GB et port USB pour étendre le stockage jusqu’à 1 To.',
      },
      {
        title: 'Enregistrement local et Hot Standby',
        text: 'Environ 400 heures d’enregistrement local, jusqu’à 500 000 CDR, et bascule automatique sur un second T100-A4 appairé en cas de défaillance.',
      },
      {
        title: 'Provisioning et applications',
        text: 'PnP, code d’enregistrement rapide, CooTeam avec QR code, Operator Panel, API ouverte et Remote Connect via un plan CooVox Care.',
      },
    ],
    specs: [
      { title: 'Capacité & interfaces', rows: analogSpecs('4 ports RJ11 : 4 FXO, 4 FXS ou 2 FXO + 2 FXS (modules embarqués)', 'Passerelles G-Series compatibles FXO / FXS pour ajouter des ports analogiques') },
      { title: 'Téléphonie & applications', rows: [...TELEPHONY_ROWS, ...CAPACITY_ROWS] },
      { title: 'Système & connectivité', rows: [...CORE_ROWS, ...NETWORK_ROWS] },
      { title: 'Protocoles & codecs', rows: PROTOCOL_ROWS },
      { title: 'Administration & sécurité', rows: MANAGEMENT_ROWS },
    ],
    datasheet: `${DS}CooVox_T100-A4_Datasheet.pdf`,
    datasheetLabel: 'Fiche technique ZYCOO CooVox T100-A4 (PDF, V5)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'zycoo-coovox-t200',
    brand: 'Zycoo',
    brandId: 'zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    model: 'T200',
    name: 'Zycoo CooVox T200',
    positioning: 'Boîtier rack · Modules analogiques',
    tagline: '200 extensions, 80 appels simultanés et 2 To pour les enregistrements.',
    summary:
      "PBX IP pour les organisations de taille intermédiaire : jusqu'à 200 extensions et 80 appels simultanés. Deux emplacements modulaires accueillent des modules FXO, FXS ou mixtes (jusqu'à 8 ports analogiques) et un disque dur de 2 To embarqué conserve environ 30 000 heures d'enregistrement.",
    stage: 'slate',
    images: [
      { src: `${BASE}coovox-t200-1.webp`, alt: 'Zycoo CooVox T200 de face, boîtier rack blanc à façade bleue', label: 'Face avant' },
      { src: `${BASE}coovox-t200-2.webp`, alt: 'Face arrière du CooVox T200 avec ses deux emplacements modulaires et ses ports réseau', label: 'Face arrière' },
    ],
    keySpecs: [
      { label: 'Extensions', value: '200' },
      { label: 'Appels simultanés', value: '80' },
      { label: 'Modules analogiques', value: '2 slots · 8 ports max' },
      { label: 'Stockage', value: '8 GB SD + HDD 2 To' },
    ],
    badges: ['200 extensions', "Jusqu'à 8 ports analogiques", 'HDD 2 To · ~30 000 h', 'Hot Standby', 'Sans module PRI interne'],
    highlights: [
      {
        title: 'Deux emplacements analogiques',
        text: 'Deux slots acceptent des modules 4 FXO, 4 FXS ou 2 FXOS (2 FXO + 2 FXS) : jusqu’à 8 ports analogiques, avec les combinaisons 8 FXO, 8 FXS, 4 + 4 ou 2 × 2FXOS.',
      },
      {
        title: '2 To pour les enregistrements',
        text: 'Carte SD de 8 GB pour le système et disque dur de surveillance de 2 To pour environ 30 000 heures d’enregistrement local ; port USB pour étendre jusqu’à 2 To.',
      },
      {
        title: 'Capacité et conférence',
        text: '200 extensions, 80 appels simultanés, conférences jusqu’à 80 participants (60 recommandés) et groupes de paging jusqu’à 200 participants.',
      },
      {
        title: 'Pas de PRI interne',
        text: 'Le T200 ne reçoit pas de module PRI interne : pour une liaison numérique E1/T1, il faut une passerelle PRI externe ou s’orienter vers le T600.',
      },
    ],
    specs: [
      {
        title: 'Capacité & interfaces',
        rows: [
          { label: 'Extensions', value: "Jusqu'à 200" },
          { label: 'Appels simultanés', value: "Jusqu'à 80" },
          { label: 'Conférence', value: '60 participants recommandés, 80 maximum' },
          { label: 'Groupe de paging', value: "Jusqu'à 200 participants" },
          {
            label: 'Emplacements',
            value: '2 slots pour modules optionnels FXO, FXS ou mixtes : 8 FXO, 8 FXS, 4 FXO + 4 FXS ou 2 × 2FXOS ; pas de module PRI interne',
          },
          { label: 'Enregistrement local', value: 'Environ 30 000 heures (selon format et stockage disponible)' },
          { label: 'Extension USB', value: "Jusqu'à 2 To" },
        ],
      },
      { title: 'Téléphonie & applications', rows: [...TELEPHONY_ROWS, ...CAPACITY_ROWS] },
      {
        title: 'Système & connectivité',
        rows: [
          { label: 'Processeur', value: 'ARM quadricœur' },
          { label: 'Mémoire', value: '1 GB DDR3' },
          { label: 'Stockage interne', value: 'Carte SD 8 GB + disque dur de surveillance 2 To' },
          { label: 'Stockage USB', value: '1 port USB (exFAT, NTFS, EXT3, EXT4)' },
          { label: 'Réseau', value: 'WAN 10/100/1000 Mbps ; LAN 10/100 Mbps' },
          { label: 'Console & reset', value: '1 port console 115 200 bps ; bouton Reset' },
          { label: 'Alimentation', value: '100–240 V AC, 50/60 Hz, 1,5 A max.' },
          { label: 'Dimensions', value: '440 × 170 × 44,5 mm' },
          { label: 'Poids', value: '2,2 kg' },
          ...NETWORK_ROWS,
        ],
      },
      { title: 'Protocoles & codecs', rows: PROTOCOL_ROWS },
      { title: 'Administration & sécurité', rows: MANAGEMENT_ROWS },
    ],
    datasheet: `${DS}CooVox_T200_Datasheet.pdf`,
    datasheetLabel: 'Fiche technique ZYCOO CooVox T200 (PDF, V5)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'zycoo-coovox-t600',
    brand: 'Zycoo',
    brandId: 'zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    model: 'T600',
    name: 'Zycoo CooVox T600',
    positioning: 'Boîtier rack · Analogique ou PRI',
    tagline: '600 extensions, 150 appels simultanés et 2 emplacements FXO, FXS ou PRI.',
    summary:
      "PBX IP pour les organisations de grande taille : jusqu'à 600 extensions et 150 appels simultanés. Deux emplacements partagés accueillent modules analogiques FXO/FXS ou modules PRI E1/T1 (jusqu'à 2 PRI), avec un processeur Intel double cœur, 4 GB de RAM, 16 GB eMMC et un disque dur de 2 To pour les enregistrements.",
    stage: 'slate',
    images: [
      { src: `${BASE}coovox-t600-1.webp`, alt: 'Zycoo CooVox T600 de face, boîtier rack blanc à façade bleue', label: 'Face avant' },
      { src: `${BASE}coovox-t600-2.webp`, alt: 'Face arrière du CooVox T600 avec ses deux emplacements d’extension et ses ports Gigabit', label: 'Face arrière' },
    ],
    keySpecs: [
      { label: 'Extensions', value: '600' },
      { label: 'Appels simultanés', value: '150' },
      { label: 'Emplacements', value: '2 · FXO / FXS / PRI' },
      { label: 'Stockage', value: '16 GB eMMC + HDD 2 To' },
    ],
    badges: ['600 extensions', "Jusqu'à 2 PRI ou 8 ports analogiques", 'Intel double cœur · 4 GB', 'HDD 2 To · ~30 000 h', 'Hot Standby'],
    highlights: [
      {
        title: 'Deux emplacements partagés, analogique ou PRI',
        text: 'Chaque slot reçoit un module FXO, FXS, mixte ou PRI E1/T1 : jusqu’à 2 PRI, 8 ports analogiques, ou une combinaison 4 FXO + 1 PRI. En configuration mixte, le module PRI se place dans le slot 2.',
      },
      {
        title: 'Plateforme renforcée',
        text: 'Processeur Intel double cœur 2,41 GHz, 4 GB DDR3L, 16 GB eMMC pour le système, disque dur de surveillance 2 To et un port USB 3.0 + un port USB 2.0.',
      },
      {
        title: 'Conférence jusqu’à 150 participants',
        text: '600 extensions, 150 appels simultanés, conférence jusqu’à 150 participants et groupe de paging de 200 participants recommandés.',
      },
      {
        title: 'Double Gigabit et Hot Standby',
        text: 'Ports WAN et LAN tous deux Gigabit, reprise automatique par un second T600 appairé, et enregistrement local d’environ 30 000 heures.',
      },
    ],
    specs: [
      {
        title: 'Capacité & interfaces',
        rows: [
          { label: 'Extensions', value: "Jusqu'à 600" },
          { label: 'Appels simultanés', value: "Jusqu'à 150" },
          { label: 'Conférence', value: "Jusqu'à 150 participants" },
          { label: 'Groupe de paging', value: '200 participants recommandés' },
          {
            label: 'Emplacements',
            value:
              '2 slots partagés FXO / FXS / mixte / PRI E1/T1 : 8 FXO, 8 FXS, 4 FXO + 4 FXS, 2 × 2FXOS, 2 PRI ou 4 FXO + 1 PRI (PRI dans le slot 2 en configuration mixte). Capacités analogique et PRI non cumulables.',
          },
          { label: 'Enregistrement local', value: 'Environ 30 000 heures (selon format et stockage disponible)' },
          { label: 'Extension USB', value: "Jusqu'à 2 To" },
        ],
      },
      { title: 'Téléphonie & applications', rows: [...TELEPHONY_ROWS, ...CAPACITY_ROWS] },
      {
        title: 'Système & connectivité',
        rows: [
          { label: 'Processeur', value: 'Intel double cœur 2,41 GHz' },
          { label: 'Mémoire', value: '4 GB DDR3L' },
          { label: 'Stockage interne', value: '16 GB eMMC + disque dur de surveillance 2 To' },
          { label: 'Stockage USB', value: '1 × USB 3.0 et 1 × USB 2.0 (exFAT, NTFS, EXT3, EXT4)' },
          { label: 'Réseau', value: 'WAN et LAN 10/100/1000 Mbps' },
          { label: 'Console & reset', value: '1 port console 115 200 bps ; bouton Reset' },
          { label: 'Alimentation', value: '100–240 V AC, 50/60 Hz, 1,5 A max.' },
          { label: 'Dimensions', value: '440 × 240 × 44,5 mm' },
          { label: 'Poids', value: '2,95 kg' },
          ...NETWORK_ROWS,
        ],
      },
      { title: 'Protocoles & codecs', rows: PROTOCOL_ROWS },
      { title: 'Administration & sécurité', rows: MANAGEMENT_ROWS },
    ],
    datasheet: `${DS}CooVox_T600_Datasheet.pdf`,
    datasheetLabel: 'Fiche technique ZYCOO CooVox T600 (PDF, V5)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
];
