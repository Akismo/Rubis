import type { Collection } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Collections boutique — gammes constructeurs                               */
/*  Toutes les valeurs proviennent des fiches techniques officielles.         */
/* -------------------------------------------------------------------------- */

const FANVIL = '/media/produits/fanvil/';
const ZYCOO = '/media/produits/zycoo/';

export const SHOP_COLLECTIONS: Collection[] = [
  {
    slug: 'fanvil-v-series',
    brandId: 'fanvil',
    brand: 'Fanvil',
    name: 'Fanvil V Series',
    shortName: 'V Series',
    category: 'Téléphone IP',
    eyebrow: 'Collection · Téléphones IP',
    tagline: 'Du poste d’entrée de gamme au standard tactile, une gamme pour chaque usage.',
    intro:
      'Six téléphones IP de la gamme V Series de Fanvil, du V60P au V66 Pro : des postes à écran couleur, voix HD et alimentation PoE, jusqu’aux modèles tactiles 7 pouces avec Wi-Fi 6 et combiné Bluetooth.',
    description:
      'Chaque modèle partage les fondamentaux de la gamme — voix HD avec G.722 et Opus, alimentation PoE IEEE 802.3af, provisioning automatique et compatibilité EHS — et se différencie par son écran, son nombre de lignes, ses touches DSS et sa connectivité sans fil.',
    heroImage: `${FANVIL}fanvil-v65-2.webp`,
    heroImageAlt: 'Fanvil V65 incliné sur son socle, écran couleur 4,3 pouces allumé',
    stage: 'pearl',
    stats: [
      { value: '6', label: 'modèles, du V60P au V66 Pro' },
      { value: '2,4 → 7"', label: 'écrans couleur, tactiles sur V66 et V66 Pro' },
      { value: '4 → 20', label: 'lignes SIP selon le modèle' },
      { value: '116', label: 'touches DSS virtuelles sur V66 / V66 Pro' },
    ],
    pillars: [
      {
        title: 'Une gamme, quatre niveaux',
        text: 'V60P pour l’entrée de gamme, V61G et V64 en Prime Business, V65 pour les dirigeants avec réception vidéo, V66 et V66 Pro avec écran tactile 7 pouces et Wi-Fi 6.',
      },
      {
        title: 'Voix HD sur toute la gamme',
        text: 'Codecs large bande G.722 et Opus, annulation d’écho pleine duplex, réduction de bruit, PLC, jitter buffer adaptatif et supervision de la qualité vocale (VQM).',
      },
      {
        title: 'PoE, Gigabit et sans-fil',
        text: 'PoE IEEE 802.3af et double port RJ45 sur tous les modèles ; Gigabit dès le V61G, Wi-Fi bi-bande sur V64/V65, Wi-Fi 6 et Bluetooth 5.4 sur V66/V66 Pro.',
      },
      {
        title: 'Pensés pour l’écosystème',
        text: 'Provisioning FTP/TFTP/HTTP/HTTPS, DHCP option 66, PnP et TR-069 ; casques EHS Poly et Jabra ; jusqu’à 4 modules d’extension EM60 sur V65, V66 et V66 Pro.',
      },
    ],
    compare: {
      columns: [
        { slug: 'fanvil-v60p', label: 'V60P' },
        { slug: 'fanvil-v61g', label: 'V61G' },
        { slug: 'fanvil-v64', label: 'V64' },
        { slug: 'fanvil-v65', label: 'V65' },
        { slug: 'fanvil-v66', label: 'V66' },
        { slug: 'fanvil-v66-pro', label: 'V66 Pro' },
      ],
      rows: [
        {
          label: 'Positionnement',
          values: {
            'fanvil-v60p': 'Entrée de gamme',
            'fanvil-v61g': 'Prime Business',
            'fanvil-v64': 'Prime Business',
            'fanvil-v65': 'Prime Business · Dirigeants',
            'fanvil-v66': 'Prime Business · Tactile',
            'fanvil-v66-pro': 'Prime Business · Combiné sans fil',
          },
        },
        {
          label: 'Écran',
          values: {
            'fanvil-v60p': '2,4" · 320 × 240',
            'fanvil-v61g': '2,4" · 320 × 240',
            'fanvil-v64': '3,5" · 480 × 320',
            'fanvil-v65': '4,3" · 480 × 272, inclinable 0–40°',
            'fanvil-v66': '7" tactile IPS · 1024 × 600, inclinable 0–40°',
            'fanvil-v66-pro': '7" tactile IPS · 1024 × 600, inclinable 0–40°',
          },
        },
        {
          label: 'Lignes SIP',
          values: { 'fanvil-v60p': '4', 'fanvil-v61g': '4', 'fanvil-v64': '12', 'fanvil-v65': '20', 'fanvil-v66': '20', 'fanvil-v66-pro': '20' },
        },
        {
          label: 'Conférence audio',
          values: { 'fanvil-v60p': '3 voies', 'fanvil-v61g': '6 voies', 'fanvil-v64': '6 voies', 'fanvil-v65': '6 voies', 'fanvil-v66': '6 voies', 'fanvil-v66-pro': '6 voies' },
        },
        {
          label: 'Vidéo H.264',
          values: {
            'fanvil-v60p': '—',
            'fanvil-v61g': '—',
            'fanvil-v64': '—',
            'fanvil-v65': 'Réception jusqu’à 1080p',
            'fanvil-v66': 'Réception jusqu’à 1080p',
            'fanvil-v66-pro': 'Réception jusqu’à 1080p',
          },
        },
        {
          label: 'Réseau filaire',
          values: {
            'fanvil-v60p': '2 × 10/100 Mbps',
            'fanvil-v61g': '2 × Gigabit',
            'fanvil-v64': '2 × Gigabit',
            'fanvil-v65': '2 × Gigabit',
            'fanvil-v66': '2 × Gigabit',
            'fanvil-v66-pro': '2 × Gigabit',
          },
        },
        {
          label: 'Wi-Fi intégré',
          values: {
            'fanvil-v60p': '—',
            'fanvil-v61g': '—',
            'fanvil-v64': '2,4 GHz b/g/n + 5 GHz a/n/ac',
            'fanvil-v65': '2,4 GHz b/g/n + 5 GHz a/n/ac',
            'fanvil-v66': 'Wi-Fi 6 bi-bande (ax)',
            'fanvil-v66-pro': 'Wi-Fi 6 bi-bande (ax)',
          },
        },
        {
          label: 'Bluetooth',
          values: {
            'fanvil-v60p': '—',
            'fanvil-v61g': '—',
            'fanvil-v64': '4.2 (casque, appairage mobile)',
            'fanvil-v65': '4.2 (casque, appairage mobile)',
            'fanvil-v66': 'BLE 5.4',
            'fanvil-v66-pro': 'BLE 5.4',
          },
        },
        {
          label: 'Port USB',
          values: {
            'fanvil-v60p': '—',
            'fanvil-v61g': '—',
            'fanvil-v64': '1 × USB 2.0 type A',
            'fanvil-v65': '1 × USB 2.0 type A',
            'fanvil-v66': '1 × USB 2.0 type A',
            'fanvil-v66-pro': '1 × USB 2.0 type A',
          },
        },
        {
          label: 'Touches DSS',
          values: {
            'fanvil-v60p': "Jusqu'à 6",
            'fanvil-v61g': "Jusqu'à 12",
            'fanvil-v64': "Jusqu'à 21",
            'fanvil-v65': "Jusqu'à 45",
            'fanvil-v66': '116 virtuelles (29 × 4)',
            'fanvil-v66-pro': '116 virtuelles (29 × 4)',
          },
        },
        {
          label: 'Modules EM60',
          values: {
            'fanvil-v60p': '—',
            'fanvil-v61g': '—',
            'fanvil-v64': '—',
            'fanvil-v65': "Jusqu'à 4",
            'fanvil-v66': "Jusqu'à 4",
            'fanvil-v66-pro': "Jusqu'à 4",
          },
        },
        {
          label: 'Combiné',
          values: {
            'fanvil-v60p': 'Filaire RJ9',
            'fanvil-v61g': 'Filaire RJ9',
            'fanvil-v64': 'Filaire RJ9',
            'fanvil-v65': 'Filaire RJ9',
            'fanvil-v66': 'Filaire RJ9',
            'fanvil-v66-pro': 'Bluetooth BTH60 fourni (13 h de conversation)',
          },
        },
        {
          label: 'Carnet local',
          values: { 'fanvil-v60p': '1 000', 'fanvil-v61g': '1 000', 'fanvil-v64': '1 000', 'fanvil-v65': '2 000', 'fanvil-v66': '2 000', 'fanvil-v66-pro': '2 000' },
        },
        {
          label: 'Consommation PoE',
          values: {
            'fanvil-v60p': '1,07–2,52 W',
            'fanvil-v61g': '1,90–4,60 W',
            'fanvil-v64': '1,59–7,29 W',
            'fanvil-v65': '2,09–8,25 W',
            'fanvil-v66': '3,2–10,1 W',
            'fanvil-v66-pro': '3,2–10,3 W',
          },
        },
        {
          label: 'Dimensions',
          values: {
            'fanvil-v60p': '173 × 184,96 × 169,9 mm (socle 40°)',
            'fanvil-v61g': '191,8 × 164,5 × 174,2 mm (socle 40°)',
            'fanvil-v64': '204 × 202 × 31 mm (sans socle)',
            'fanvil-v65': '228 × 222 × 37,4 mm',
            'fanvil-v66': '245,4 × 252,5 × 63 mm',
            'fanvil-v66-pro': '245,4 × 252,5 × 63 mm',
          },
        },
      ],
    },
    notes: [
      'Caractéristiques issues des fiches techniques officielles Fanvil (PDF) ; elles peuvent évoluer selon la version firmware. Confirmez la configuration exacte (alimentation, modules, accessoires) lors de votre demande de devis.',
      'Les surfaces antibactériennes (inhibition de plus de 99,5 % de la croissance bactérienne) sont annoncées par Fanvil sur les V65, V66 et V66 Pro.',
      'Visuels : rendus produit officiels Fanvil.',
    ],
    source: 'https://fanvil.com/products/p1/v%20series%20ip%20phone/index.html',
    sourceLabel: 'fanvil.com — V Series IP Phone',
  },
  {
    slug: 'zycoo-coovox-t-series',
    brandId: 'zycoo',
    brand: 'Zycoo',
    name: 'Zycoo CooVox T-Series',
    shortName: 'CooVox T-Series',
    category: 'IP PBX',
    eyebrow: 'Collection · Autocommutateurs IP',
    tagline: 'Un PBX IP à votre échelle : de 100 à 600 extensions, en boîtier compact ou rack.',
    intro:
      'Cinq autocommutateurs IP ZYCOO pour équiper un siège, un site ou un réseau multi-sites : le T100 en boîtier compact, le T200 en rack avec modules analogiques, et le T600 en rack avec emplacements analogiques ou PRI E1/T1.',
    description:
      'Toute la gamme partage le même socle logiciel : IVR multi-niveaux, files d’attente, ring groups, messagerie vocale, enregistrement local, conférence audio, paging et intercom SIP, Hot Standby, provisioning PnP et applications CooTeam / Operator Panel.',
    heroImage: `${ZYCOO}coovox-t-series.webp`,
    heroImageAlt: 'Trois autocommutateurs Zycoo CooVox T-Series empilés : T600 et T200 en rack, T100 compact au sommet',
    stage: 'slate',
    stats: [
      { value: '5', label: 'modèles : T100, T100-S, T100-A4, T200, T600' },
      { value: '100 → 600', label: 'extensions selon le modèle' },
      { value: '50 → 150', label: 'appels simultanés' },
      { value: '30 000 h', label: 'd’enregistrement local sur T200 et T600' },
    ],
    pillars: [
      {
        title: 'Choisir par capacité',
        text: '100 extensions pour le T100, le T100-S et le T100-A4 ; 200 extensions et 80 appels simultanés pour le T200 ; 600 extensions et 150 appels pour le T600.',
      },
      {
        title: 'Interfaces flexibles',
        text: 'FXS pour les téléphones analogiques, FXO pour les lignes PSTN, PRI pour les trunks numériques E1/T1 : la connectivité s’adapte au modèle et aux modules retenus.',
      },
      {
        title: 'Téléphonie complète',
        text: 'IVR multi-niveaux, files d’attente, ring groups, messagerie vocale, enregistrement local, conférence audio, supervision (écoute, whisper, barge-in) et paging SIP.',
      },
      {
        title: 'Applications & intégrations',
        text: 'CooTeam sur desktop, mobile et web, Operator Panel pour l’accueil, Remote Connect via CooVox Care, API ouverte, annuaire LDAP et interconnexion CRM / PMS.',
      },
    ],
    compare: {
      columns: [
        { slug: 'zycoo-coovox-t100', label: 'T100' },
        { slug: 'zycoo-coovox-t100-s', label: 'T100-S' },
        { slug: 'zycoo-coovox-t100-a4', label: 'T100-A4' },
        { slug: 'zycoo-coovox-t200', label: 'T200' },
        { slug: 'zycoo-coovox-t600', label: 'T600' },
      ],
      rows: [
        {
          label: 'Extensions max.',
          values: { 'zycoo-coovox-t100': '100', 'zycoo-coovox-t100-s': '100', 'zycoo-coovox-t100-a4': '100', 'zycoo-coovox-t200': '200', 'zycoo-coovox-t600': '600' },
        },
        {
          label: 'Appels simultanés max.',
          values: { 'zycoo-coovox-t100': '50', 'zycoo-coovox-t100-s': '50', 'zycoo-coovox-t100-a4': '50', 'zycoo-coovox-t200': '80', 'zycoo-coovox-t600': '150' },
        },
        {
          label: 'Ports FXS internes max.',
          values: { 'zycoo-coovox-t100': '2', 'zycoo-coovox-t100-s': '0', 'zycoo-coovox-t100-a4': '4', 'zycoo-coovox-t200': '8', 'zycoo-coovox-t600': '8' },
        },
        {
          label: 'Ports FXO internes max.',
          values: { 'zycoo-coovox-t100': '2', 'zycoo-coovox-t100-s': '0', 'zycoo-coovox-t100-a4': '4', 'zycoo-coovox-t200': '8', 'zycoo-coovox-t600': '8' },
        },
        {
          label: 'Ports PRI internes max.',
          values: { 'zycoo-coovox-t100': '0', 'zycoo-coovox-t100-s': '0', 'zycoo-coovox-t100-a4': '0', 'zycoo-coovox-t200': '0', 'zycoo-coovox-t600': '2' },
        },
        {
          label: 'Interfaces & extension',
          values: {
            'zycoo-coovox-t100': '2 ports analogiques (1 module embarqué)',
            'zycoo-coovox-t100-s': 'Aucun port analogique interne',
            'zycoo-coovox-t100-a4': '4 ports analogiques (2 modules embarqués)',
            'zycoo-coovox-t200': '2 slots : FXO / FXS / mixtes',
            'zycoo-coovox-t600': '2 slots partagés : FXO / FXS / mixtes / PRI',
          },
        },
        {
          label: 'Processeur & mémoire',
          values: {
            'zycoo-coovox-t100': 'ARM quadricœur · 1 GB DDR3',
            'zycoo-coovox-t100-s': 'ARM quadricœur · 1 GB DDR3',
            'zycoo-coovox-t100-a4': 'ARM quadricœur · 1 GB DDR3',
            'zycoo-coovox-t200': 'ARM quadricœur · 1 GB DDR3',
            'zycoo-coovox-t600': 'Intel double cœur 2,41 GHz · 4 GB DDR3L',
          },
        },
        {
          label: 'Stockage interne',
          values: {
            'zycoo-coovox-t100': 'Carte SD industrielle 8 GB',
            'zycoo-coovox-t100-s': 'Carte SD industrielle 8 GB',
            'zycoo-coovox-t100-a4': 'Carte SD industrielle 8 GB',
            'zycoo-coovox-t200': 'Carte SD 8 GB + HDD 2 To',
            'zycoo-coovox-t600': '16 GB eMMC + HDD 2 To',
          },
        },
        {
          label: 'Enregistrement local',
          values: { 'zycoo-coovox-t100': '~400 h', 'zycoo-coovox-t100-s': '~400 h', 'zycoo-coovox-t100-a4': '~400 h', 'zycoo-coovox-t200': '~30 000 h', 'zycoo-coovox-t600': '~30 000 h' },
        },
        {
          label: 'Conférence',
          values: {
            'zycoo-coovox-t100': '30 recommandés · 50 max',
            'zycoo-coovox-t100-s': '30 recommandés · 50 max',
            'zycoo-coovox-t100-a4': '30 recommandés · 50 max',
            'zycoo-coovox-t200': '60 recommandés · 80 max',
            'zycoo-coovox-t600': "Jusqu'à 150",
          },
        },
        {
          label: 'Groupe de paging',
          values: {
            'zycoo-coovox-t100': '30 recommandés',
            'zycoo-coovox-t100-s': '30 recommandés',
            'zycoo-coovox-t100-a4': '30 recommandés',
            'zycoo-coovox-t200': "Jusqu'à 200",
            'zycoo-coovox-t600': '200 recommandés',
          },
        },
        {
          label: 'Réseau',
          values: {
            'zycoo-coovox-t100': 'WAN Gigabit · LAN 100 Mbps',
            'zycoo-coovox-t100-s': 'WAN Gigabit · LAN 100 Mbps',
            'zycoo-coovox-t100-a4': 'WAN Gigabit · LAN 100 Mbps',
            'zycoo-coovox-t200': 'WAN Gigabit · LAN 100 Mbps',
            'zycoo-coovox-t600': 'WAN et LAN Gigabit',
          },
        },
        {
          label: 'Alimentation',
          values: {
            'zycoo-coovox-t100': '12 V DC, 1 A',
            'zycoo-coovox-t100-s': '12 V DC, 1 A',
            'zycoo-coovox-t100-a4': '12 V DC, 1 A',
            'zycoo-coovox-t200': '100–240 V AC, 1,5 A max.',
            'zycoo-coovox-t600': '100–240 V AC, 1,5 A max.',
          },
        },
        {
          label: 'Dimensions (L × P × H)',
          values: {
            'zycoo-coovox-t100': '170 × 115 × 30 mm · 0,6 kg',
            'zycoo-coovox-t100-s': '170 × 115 × 30 mm · 0,6 kg',
            'zycoo-coovox-t100-a4': '170 × 115 × 30 mm · 0,6 kg',
            'zycoo-coovox-t200': '440 × 170 × 44,5 mm · 2,2 kg',
            'zycoo-coovox-t600': '440 × 240 × 44,5 mm · 2,95 kg',
          },
        },
      ],
    },
    modules: {
      title: 'Modules & options',
      intro:
        'Le T200 accepte les modules 4FXO, 4FXS et 2FXOS ; le T600 partage ses deux emplacements entre modules analogiques et PRI E1/T1. Les modules FXO-200 et FXS-200 sont destinés au T100 et au T100-A4.',
      items: [
        {
          name: 'FXO-200',
          detail: '2 ports FXO · T100 et T100-A4',
          text: 'Connecte deux lignes téléphoniques analogiques PSTN à l’autocommutateur.',
          image: `${ZYCOO}module-fxo200.webp`,
        },
        {
          name: 'FXS-200',
          detail: '2 ports FXS · T100 et T100-A4',
          text: 'Raccorde deux téléphones analogiques existants ou un fax au PBX.',
          image: `${ZYCOO}module-fxs200.webp`,
        },
        {
          name: '1PRI',
          detail: '1 port E1/T1 PRI · T600',
          text: 'Relie une liaison numérique PRI sur le T600 ; en configuration mixte avec un module analogique, le PRI s’installe dans le slot 2.',
          image: `${ZYCOO}module-pri.webp`,
        },
      ],
    },
    apps: {
      title: 'Applications & accès distant',
      intro:
        'CooTeam et Operator Panel accompagnent le PBX au quotidien. Leur disponibilité dépend de la version logicielle et des licences applicables.',
      items: [
        {
          name: 'CooTeam',
          text: 'Passez et recevez vos appels professionnels depuis votre extension sur desktop, mobile ou web. Le chat, le partage de fichiers et les réunions audio nécessitent l’abonnement CooTeam Business ; la messagerie requiert Remote Connect.',
          image: `${ZYCOO}cooteam.webp`,
        },
        {
          name: 'Operator Panel',
          text: 'Supervisez l’état des appels, les transferts et le paging depuis une seule interface : accueil téléphonique, annonces en direct ou programmées et musique d’ambiance via les enceintes SIP compatibles.',
          image: `${ZYCOO}operator-panel.webp`,
        },
      ],
    },
    notes: [
      'Capacités FXO, FXS et PRI : chaque chiffre est un maximum distinct, non cumulable. Sur le T600, les modules analogiques et PRI partagent les deux emplacements ; en configuration mixte, le PRI se place dans le slot 2. Le T200 ne prend pas en charge de module PRI interne.',
      'Les durées d’enregistrement sont estimées et dépendent du format d’enregistrement et de l’espace de stockage disponible. Remote Connect nécessite un plan CooVox Care actif ; les fonctions Hot Standby supposent deux PBX de même modèle et de même version logicielle.',
      'Spécifications issues des fiches techniques officielles ZYCOO V5 (PDF). Visuels et captures : documents officiels ZYCOO.',
    ],
    source: 'https://www.zycoo.com/coovox/',
    sourceLabel: 'zycoo.com — CooVox T-Series',
  },
];
