import type { Collection } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Collections boutique — gammes constructeurs                               */
/*  Toutes les valeurs proviennent des fiches techniques officielles.         */
/* -------------------------------------------------------------------------- */

const FANVIL = '/media/produits/fanvil/';
const ZYCOO = '/media/produits/zycoo/';
const DELL = '/media/produits/dell/';
const HPE = '/media/produits/hpe/';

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
  {
    slug: 'dell-poweredge',
    brandId: 'dell',
    brand: 'Dell',
    name: 'Dell PowerEdge',
    shortName: 'PowerEdge',
    category: 'Serveur',
    eyebrow: 'Collection · Serveurs',
    tagline: 'Du serveur de site au 2U bi-socket : une gamme PowerEdge pour chaque échelle.',
    intro:
      'Cinq serveurs Dell PowerEdge sélectionnés pour les PME, les sites distants et les datacenters : le R260 courte profondeur, le R360 en 1U, les R660 et R760 bi-socket, et le tour T360.',
    description:
      'Toute la gamme intègre la gestion iDRAC9 avec API Redfish, le chiffrement et la sécurité matérielle Dell (TPM 2.0, Secure Boot, Silicon Root of Trust) et le support des processeurs Intel Xeon de dernière génération avec mémoire DDR5.',
    heroImage: `${DELL}poweredge-r660-1.webp`,
    heroImageAlt: 'Dell PowerEdge R660 en vue trois quarts, serveur rack 1U bi-socket',
    stage: 'pearl',
    stats: [
      { value: '5', label: 'modèles : 4 rack 1U / 2U et 1 tour' },
      { value: '128 Go → 8 To', label: 'de mémoire DDR5 selon le modèle' },
      { value: '6 → 24', label: 'baies 2,5" maximum selon le modèle' },
      { value: 'iDRAC9', label: 'gestion intégrée sur toute la gamme' },
    ],
    pillars: [
      {
        title: 'Du site au datacenter',
        text: 'R260 courte profondeur et T360 en tour pour les sites et agences ; R360 en 1U ; R660 et R760 en rack pour la virtualisation, les bases de données et le stockage dense.',
      },
      {
        title: 'DDR5 et PCIe Gen5',
        text: '4 slots DDR5 sur les modèles mono-socket, 32 slots jusqu’à 8 To sur les R660 et R760 ; PCIe Gen5 sur les R660, R760 et T360.',
      },
      {
        title: 'Stockage et résilience',
        text: 'Baies 2,5" et 3,5", EDSFF E3.S Gen5 NVMe sur R660 et R760, contrôleurs PERC, amorçage redondant BOSS-N1 et alimentations redondantes.',
      },
      {
        title: 'Sécurité et gestion',
        text: 'iDRAC9, API RESTful Redfish, OpenManage Enterprise ; TPM 2.0, Secure Boot, Silicon Root of Trust et System Lockdown.',
      },
    ],
    compare: {
      columns: [
        { slug: 'dell-poweredge-r260', label: 'R260' },
        { slug: 'dell-poweredge-r360', label: 'R360' },
        { slug: 'dell-poweredge-r660', label: 'R660' },
        { slug: 'dell-poweredge-r760', label: 'R760' },
        { slug: 'dell-poweredge-t360', label: 'T360' },
      ],
      rows: [
        {
          label: 'Positionnement',
          values: {
            'dell-poweredge-r260': 'Rack 1U courte profondeur',
            'dell-poweredge-r360': 'Rack 1U',
            'dell-poweredge-r660': 'Rack 1U · 2 sockets',
            'dell-poweredge-r760': 'Rack 2U · 2 sockets',
            'dell-poweredge-t360': 'Tour 4,5U',
          },
        },
        {
          label: 'Processeurs',
          values: {
            'dell-poweredge-r260': '1 × Xeon 6300 / E-2400 / Pentium',
            'dell-poweredge-r360': '1 × Xeon 6300 / E-2400 / Pentium',
            'dell-poweredge-r660': '2 × Xeon Scalable 4e / 5e gén. (64 cœurs max)',
            'dell-poweredge-r760': '2 × Xeon Scalable 4e / 5e gén. (64 cœurs max)',
            'dell-poweredge-t360': '1 × Xeon 6300 (12 cœurs) / E-2400 / Pentium',
          },
        },
        {
          label: 'Mémoire max.',
          values: {
            'dell-poweredge-r260': '128 Go DDR5 · 4 slots',
            'dell-poweredge-r360': '128 Go DDR5 · 4 slots',
            'dell-poweredge-r660': '8 To DDR5 · 32 slots',
            'dell-poweredge-r760': '8 To DDR5 · 32 slots',
            'dell-poweredge-t360': '128 Go DDR5 · 4 slots',
          },
        },
        {
          label: 'Baies max.',
          values: {
            'dell-poweredge-r260': '6 × 2,5" ou 2 × 3,5"',
            'dell-poweredge-r360': '8 × 2,5" ou 4 × 3,5"',
            'dell-poweredge-r660': '10 × 2,5" ou 16 E3.S Gen5',
            'dell-poweredge-r760': '24 × 2,5" ou 12 × 3,5"',
            'dell-poweredge-t360': '8 × 3,5" ou 8 × 2,5"',
          },
        },
        {
          label: 'Capacité brute max.',
          values: {
            'dell-poweredge-r260': '46,08 To (2,5") · 32 To (3,5")',
            'dell-poweredge-r360': 'Selon configuration',
            'dell-poweredge-r660': '153,6 To (2,5") · 204,8 To (E3.S)',
            'dell-poweredge-r760': '368,64 To (2,5") · 240 To (3,5")',
            'dell-poweredge-t360': '128 To (3,5") · 61,44 To (2,5")',
          },
        },
        {
          label: 'PCIe',
          values: {
            'dell-poweredge-r260': 'Jusqu’à 2 × Gen4',
            'dell-poweredge-r360': '2 × Gen4',
            'dell-poweredge-r660': 'Jusqu’à 3 slots (2 × Gen5) · OCP 3.0',
            'dell-poweredge-r760': 'Jusqu’à 4 × Gen5 + 8 × Gen4',
            'dell-poweredge-t360': '1 × Gen5 + 3 × Gen4',
          },
        },
        {
          label: 'Réseau intégré',
          values: {
            'dell-poweredge-r260': '2 × 1 GbE LOM',
            'dell-poweredge-r360': '2 × 1 GbE LOM',
            'dell-poweredge-r660': 'OCP 3.0 (LOM 2 × 1 GbE en option)',
            'dell-poweredge-r760': 'OCP 3.0 / PCIe selon configuration',
            'dell-poweredge-t360': '2 × 1 GbE LOM',
          },
        },
        {
          label: 'GPU',
          values: {
            'dell-poweredge-r260': '—',
            'dell-poweredge-r360': '—',
            'dell-poweredge-r660': 'Jusqu’à 3 × 75 W simple largeur',
            'dell-poweredge-r760': '2 × 350 W double largeur ou 6 × 75 W',
            'dell-poweredge-t360': '1 × 60 W simple largeur',
          },
        },
        {
          label: 'Alimentation',
          values: {
            'dell-poweredge-r260': '450 W Pt câblée ou 700 W Ti',
            'dell-poweredge-r360': '2 blocs redondants CA / CC',
            'dell-poweredge-r660': 'Jusqu’à 2 × 1800 W Ti redondants',
            'dell-poweredge-r760': '2 blocs redondants CA / CC',
            'dell-poweredge-t360': '450 W câblée ou 600 / 700 W redondants',
          },
        },
        {
          label: 'Refroidissement',
          values: {
            'dell-poweredge-r260': 'Air',
            'dell-poweredge-r360': 'Air',
            'dell-poweredge-r660': 'Air ou liquide direct (option)',
            'dell-poweredge-r760': 'Air ou liquide direct (option)',
            'dell-poweredge-t360': 'Air',
          },
        },
        {
          label: 'Gestion',
          values: {
            'dell-poweredge-r260': 'iDRAC9',
            'dell-poweredge-r360': 'iDRAC9',
            'dell-poweredge-r660': 'iDRAC9',
            'dell-poweredge-r760': 'iDRAC9',
            'dell-poweredge-t360': 'iDRAC9',
          },
        },
        {
          label: 'Encombrement',
          values: {
            'dell-poweredge-r260': '42,8 × 482 × 461,14 mm (1U)',
            'dell-poweredge-r360': '1U rack',
            'dell-poweredge-r660': '42,8 × 482 × 809,04 mm (1U)',
            'dell-poweredge-r760': '2U rack',
            'dell-poweredge-t360': '382,5 × 175 × 579,72 mm (tour)',
          },
        },
      ],
    },
    notes: [
      'Caractéristiques issues des fiches techniques et guides techniques officiels Dell ; la configuration (processeur, mémoire, disques, alimentation, carte réseau) est définie à la commande. Confirmez le détail lors de votre demande de devis.',
      'Les capacités maximales de stockage et de mémoire dépendent des options choisies et ne sont pas cumulables entre configurations. Le refroidissement liquide direct (R660, R760) nécessite une infrastructure dédiée.',
      'Visuels : rendus produit officiels Dell Technologies.',
    ],
    source: 'https://www.dell.com/fr-fr/shop/scc/sc/servers',
    sourceLabel: 'dell.com — Serveurs PowerEdge',
  },
  {
    slug: 'hpe-proliant',
    brandId: 'hpe',
    brand: 'HPE',
    name: 'HPE ProLiant Gen11',
    shortName: 'ProLiant Gen11',
    category: 'Serveur',
    eyebrow: 'Collection · Serveurs',
    tagline: 'Cinq serveurs ProLiant Gen11, du 1U compact au 2U bi-socket, pour les PME comme pour le datacenter.',
    intro:
      'La gamme HPE ProLiant Gen11 réunit le DL20 compact, le DL320 pour l’edge et les GPU, les DL360 et DL380 bi-socket, et la tour ML30 pour les sites sans baie.',
    description:
      'Toute la gamme partage HPE iLO 6 avec Intelligent Provisioning, le Silicon Root of Trust et le TPM 2.0 intégré, ainsi que le support des processeurs Intel Xeon Scalable 4e et 5e génération ou Xeon 6300 / E-2400 selon les modèles.',
    heroImage: `${HPE}proliant-dl380-2.webp`,
    heroImageAlt: 'HPE ProLiant DL380 Gen11 en vue trois quarts, serveur rack 2U bi-socket',
    stage: 'slate',
    stats: [
      { value: '5', label: 'modèles : 4 rack et 1 tour' },
      { value: '128 Go → 8 To', label: 'de mémoire DDR5 selon le modèle' },
      { value: '1U → 2U', label: 'en rack, ou tour 4U' },
      { value: 'iLO 6', label: 'gestion intégrée sur toute la gamme' },
    ],
    pillars: [
      {
        title: 'Gen11, du site au datacenter',
        text: 'DL20 et ML30 pour les sites et les PME ; DL320 pour l’edge computing et les GPU ; DL360 et DL380 pour les charges denses et critiques.',
      },
      {
        title: 'Xeon Scalable et DDR5',
        text: 'Xeon 6300 / E-2400 sur DL20 et ML30 ; Xeon Scalable 4e et 5e génération jusqu’à 64 cœurs et 8 To de DDR5 sur DL360 et DL380.',
      },
      {
        title: 'Stockage et E/S',
        text: 'Baies SFF, LFF ou EDSFF E3.S, contrôleurs HPE MR / SR, amorçage NS204i-u, slots PCIe Gen5 et OCP 3.0 selon les modèles.',
      },
      {
        title: 'iLO 6 et sécurité',
        text: 'HPE iLO 6, Intelligent Provisioning, OneView Standard et Compute Ops Management ; TPM 2.0, Secure Boot et Silicon Root of Trust.',
      },
    ],
    compare: {
      columns: [
        { slug: 'hpe-proliant-dl20-gen11', label: 'DL20' },
        { slug: 'hpe-proliant-dl320-gen11', label: 'DL320' },
        { slug: 'hpe-proliant-dl360-gen11', label: 'DL360' },
        { slug: 'hpe-proliant-dl380-gen11', label: 'DL380' },
        { slug: 'hpe-proliant-ml30-gen11', label: 'ML30' },
      ],
      rows: [
        {
          label: 'Positionnement',
          values: {
            'hpe-proliant-dl20-gen11': 'Rack 1U compact · 1 socket',
            'hpe-proliant-dl320-gen11': 'Rack 1U · 1 socket · edge & GPU',
            'hpe-proliant-dl360-gen11': 'Rack 1U · 2 sockets',
            'hpe-proliant-dl380-gen11': 'Rack 2U · 2 sockets',
            'hpe-proliant-ml30-gen11': 'Tour 4U · 1 socket',
          },
        },
        {
          label: 'Processeurs',
          values: {
            'hpe-proliant-dl20-gen11': '1 × Xeon 6300 / E-2400 / Pentium',
            'hpe-proliant-dl320-gen11': '1 × Xeon Scalable 4e / 5e gén. (60 cœurs max)',
            'hpe-proliant-dl360-gen11': '2 × Xeon Scalable 4e / 5e gén. (64 cœurs max)',
            'hpe-proliant-dl380-gen11': '2 × Xeon Scalable 4e / 5e gén. (64 cœurs max)',
            'hpe-proliant-ml30-gen11': '1 × Xeon 6300 (12 cœurs) / E-2400 / Pentium',
          },
        },
        {
          label: 'Mémoire max.',
          values: {
            'hpe-proliant-dl20-gen11': '128 Go DDR5 · 4 slots',
            'hpe-proliant-dl320-gen11': 'Jusqu’à 2 To DDR5',
            'hpe-proliant-dl360-gen11': '8 To DDR5 · 32 slots',
            'hpe-proliant-dl380-gen11': '8 To DDR5 · 32 slots',
            'hpe-proliant-ml30-gen11': '128 Go DDR5 · 4 slots',
          },
        },
        {
          label: 'Baies max.',
          values: {
            'hpe-proliant-dl20-gen11': '4+2 SFF ou 2 LFF',
            'hpe-proliant-dl320-gen11': '8+2 SFF, 4 / 12 LFF ou GPU Dense',
            'hpe-proliant-dl360-gen11': '8+2 SFF, 4 LFF ou 20 EDSFF',
            'hpe-proliant-dl380-gen11': '24 SFF, 12 LFF ou 36 EDSFF',
            'hpe-proliant-ml30-gen11': '4 LFF ou 8 SFF',
          },
        },
        {
          label: 'PCIe Gen5',
          values: {
            'hpe-proliant-dl20-gen11': '1 slot x16',
            'hpe-proliant-dl320-gen11': '2 slots x16 FHHL',
            'hpe-proliant-dl360-gen11': 'Jusqu’à 3 slots x16',
            'hpe-proliant-dl380-gen11': 'Jusqu’à 8 slots',
            'hpe-proliant-ml30-gen11': '1 slot x16',
          },
        },
        {
          label: 'OCP 3.0',
          values: {
            'hpe-proliant-dl20-gen11': '1 slot',
            'hpe-proliant-dl320-gen11': '1 slot',
            'hpe-proliant-dl360-gen11': '2 slots',
            'hpe-proliant-dl380-gen11': '2 slots',
            'hpe-proliant-ml30-gen11': '—',
          },
        },
        {
          label: 'Réseau intégré',
          values: {
            'hpe-proliant-dl20-gen11': '4 × 1 GbE (BCM5719)',
            'hpe-proliant-dl320-gen11': '2 × 1 GbE (BCM5720)',
            'hpe-proliant-dl360-gen11': 'Aucun (OCP ou PCIe requis)',
            'hpe-proliant-dl380-gen11': 'Aucun (OCP ou PCIe requis)',
            'hpe-proliant-ml30-gen11': '4 × 1 GbE (BCM5719)',
          },
        },
        {
          label: 'GPU',
          values: {
            'hpe-proliant-dl20-gen11': '1 × RTX A400 (option)',
            'hpe-proliant-dl320-gen11': 'Jusqu’à 4 simple ou 2 double largeur',
            'hpe-proliant-dl360-gen11': 'Jusqu’à 3 × NVIDIA L4',
            'hpe-proliant-dl380-gen11': 'Jusqu’à 8 simple ou 3 double largeur',
            'hpe-proliant-ml30-gen11': '1 × RTX A400 (option)',
          },
        },
        {
          label: 'Alimentation',
          values: {
            'hpe-proliant-dl20-gen11': 'Flex Slot 290 à 1000 W',
            'hpe-proliant-dl320-gen11': '2 blocs hot-plug 1+1',
            'hpe-proliant-dl360-gen11': 'Flex Slot 500 à 1800 W',
            'hpe-proliant-dl380-gen11': 'Flex Slot 800 / 1000 / 1600 W redondants',
            'hpe-proliant-ml30-gen11': 'ATX 350 W ou Flex Slot 500 à 1000 W',
          },
        },
        {
          label: 'Refroidissement',
          values: {
            'hpe-proliant-dl20-gen11': '3 ventilateurs non redondants',
            'hpe-proliant-dl320-gen11': '7 ventilateurs hot-plug N+1',
            'hpe-proliant-dl360-gen11': 'Air, boucle fermée ou liquide direct',
            'hpe-proliant-dl380-gen11': 'Ventilateurs hot-plug redondants',
            'hpe-proliant-ml30-gen11': '1 ventilateur non redondant',
          },
        },
        {
          label: 'Gestion',
          values: {
            'hpe-proliant-dl20-gen11': 'HPE iLO 6',
            'hpe-proliant-dl320-gen11': 'HPE iLO 6',
            'hpe-proliant-dl360-gen11': 'HPE iLO 6',
            'hpe-proliant-dl380-gen11': 'HPE iLO 6',
            'hpe-proliant-ml30-gen11': 'HPE iLO 6',
          },
        },
        {
          label: 'Encombrement',
          values: {
            'hpe-proliant-dl20-gen11': '4,32 × 43,46 × 37,84 cm (SFF)',
            'hpe-proliant-dl320-gen11': '435 × 606 × 43 mm (L × P × H)',
            'hpe-proliant-dl360-gen11': '4,29 × 43,46 × 75,31 cm (H × L × P)',
            'hpe-proliant-dl380-gen11': '8,75 × 44,8 × 72,7 cm (H × L × P)',
            'hpe-proliant-ml30-gen11': '36,83 × 17,53 × 47,50 cm (H × L × P)',
          },
        },
      ],
    },
    notes: [
      'Caractéristiques issues des QuickSpecs et fiches produit officielles HPE ; la configuration (processeur, mémoire, disques, alimentation, carte réseau, licences iLO / OneView) est définie à la commande. Confirmez le détail lors de votre demande de devis.',
      'Les capacités maximales dépendent des options et châssis retenus. Les GPU et le refroidissement liquide ne sont disponibles que sur certaines configurations.',
      'Visuels : rendus produit officiels Hewlett Packard Enterprise.',
    ],
    source: 'https://www.hpe.com/us/en/products/compute/proliant/',
    sourceLabel: 'hpe.com — HPE ProLiant',
  },
  {
    slug: 'fanvil-medical',
    brandId: 'fanvil',
    brand: 'Fanvil',
    name: 'Fanvil Medical Solution',
    shortName: 'Medical Solution',
    category: 'Solution métier',
    eyebrow: 'Collection · Santé',
    tagline: 'Appel infirmière, interphonie de soins et signalisation de chambre.',
    intro:
      'Huit équipements Fanvil pour équiper les maisons de retraite, cliniques et résidences assistées : console infirmière, intercoms de chevet, poste à gros boutons, voyants et affichages de couloir, boutons d’urgence sans fil et filaires.',
    description:
      'L’ensemble s’appuie sur le protocole IP/SIP et le firmware santé de la console A320i : les appels du chevet et de la salle de bain remontent au poste infirmier, sont signalés par le voyant CL-01 et l’affichage CMD-01, et peuvent déclencher annonces et paging.',
    heroImage: `${FANVIL}fanvil-a320i-1.webp`,
    heroImageAlt: 'Console infirmière Fanvil A320i avec combiné et micro col-de-cygne',
    stage: 'slate',
    stats: [
      { value: '8', label: 'équipements : console, intercoms, voyants et boutons' },
      { value: '100', label: 'appareils max. en mode autonome avec l’A320i' },
      { value: '10', label: 'boutons sans fil max. par intercom et par poste X305' },
      { value: 'IP44 → IP65', label: 'de protection selon les boutons d’urgence' },
    ],
    pillars: [
      {
        title: 'Un poste infirmier central',
        text: 'La console A320i affiche les appels, permet l’audio/vidéo avec le chevet ou le portier et déclenche annonces et paging.',
      },
      {
        title: 'Des chambres équipées',
        text: 'Intercom SIP Y501/Y501-Y au chevet, boutons sans fil KT10/KT20 ou d’urgence KT30/KT31, poste X305 à gros boutons pour les seniors.',
      },
      {
        title: 'Une signalisation lisible',
        text: 'Voyant tricolore CL-01 à la porte et affichage LED double face CMD-01 en couloir, jusqu’à 30 messages priorisés.',
      },
      {
        title: 'Un écosystème ouvert',
        text: 'Protocole IP/SIP, intégration des enceintes IP, portiers et affichages ; déploiement autonome ou rattaché au PBX de l’établissement.',
      },
    ],
    compare: {
      columns: [
        { slug: 'fanvil-a320i', label: 'A320i' },
        { slug: 'fanvil-y501', label: 'Y501 / Y501-Y' },
        { slug: 'fanvil-x305', label: 'X305' },
        { slug: 'fanvil-cl01', label: 'CL-01' },
        { slug: 'fanvil-cmd01', label: 'CMD-01' },
        { slug: 'fanvil-kt10-kt20', label: 'KT10 / KT20' },
        { slug: 'fanvil-kt30', label: 'KT30' },
        { slug: 'fanvil-kt31', label: 'KT31' },
      ],
      rows: [
        {
          label: 'Type',
          values: {
            'fanvil-a320i': 'Console infirmière',
            'fanvil-y501': 'Intercom de chevet',
            'fanvil-x305': 'Poste IP gros boutons',
            'fanvil-cl01': 'Voyant de couloir',
            'fanvil-cmd01': 'Affichage LED de couloir',
            'fanvil-kt10-kt20': 'Boutons sans fil',
            'fanvil-kt30': 'Bouton d’urgence sans fil',
            'fanvil-kt31': 'Bouton d’urgence filaire',
          },
        },
        {
          label: 'Usage',
          values: {
            'fanvil-a320i': 'Poste de soins',
            'fanvil-y501': 'Chambre',
            'fanvil-x305': 'Chambre · accueil seniors',
            'fanvil-cl01': 'Entrée de chambre',
            'fanvil-cmd01': 'Couloir',
            'fanvil-kt10-kt20': 'Chambre',
            'fanvil-kt30': 'Salle de bain',
            'fanvil-kt31': 'Salle de bain',
          },
        },
        {
          label: 'Liaison',
          values: {
            'fanvil-a320i': 'IP / SIP',
            'fanvil-y501': 'SIP (Wi-Fi sur Y501W-Y)',
            'fanvil-x305': 'SIP · PoE · Wi-Fi',
            'fanvil-cl01': 'RS485',
            'fanvil-cmd01': 'RJ45 (via A320i)',
            'fanvil-kt10-kt20': '433 MHz',
            'fanvil-kt30': '433 MHz',
            'fanvil-kt31': 'Filaire',
          },
        },
        {
          label: 'Alimentation',
          values: {
            'fanvil-a320i': '—',
            'fanvil-y501': '—',
            'fanvil-x305': 'PoE',
            'fanvil-cl01': '12 V DC',
            'fanvil-cmd01': '110–220 V AC',
            'fanvil-kt10-kt20': 'Sans pile (énergie cinétique)',
            'fanvil-kt30': '—',
            'fanvil-kt31': '—',
          },
        },
        {
          label: 'Protection',
          values: {
            'fanvil-a320i': '—',
            'fanvil-y501': 'IP54',
            'fanvil-x305': '—',
            'fanvil-cl01': '—',
            'fanvil-cmd01': '—',
            'fanvil-kt10-kt20': '—',
            'fanvil-kt30': 'IP65',
            'fanvil-kt31': 'IP44',
          },
        },
        {
          label: 'Points clés',
          values: {
            'fanvil-a320i': 'Caméra + micro col-de-cygne',
            'fanvil-y501': '2 comptes SIP · audio HD',
            'fanvil-x305': 'Écran 3,5" · bouton HELP',
            'fanvil-cl01': '3 couleurs LED',
            'fanvil-cmd01': '128 × 32 · double face',
            'fanvil-kt10-kt20': 'Sans pile · 6 à 25 m',
            'fanvil-kt30': 'Tirette · 433 MHz',
            'fanvil-kt31': 'Tirette 2 m',
          },
        },
      ],
    },
    notes: [
      'Caractéristiques issues des pages produit et de la page solution officielles Fanvil ; la compatibilité entre équipements (console, intercoms, boutons, voyants) dépend du firmware et de la configuration retenus.',
      'L’A320i prend en charge jusqu’à 100 appareils en mode autonome ; les intercoms Y501/Y501-Y et le poste X305 acceptent jusqu’à 10 boutons sans fil KT10.',
      'Visuels et schémas : documentation officielle Fanvil (Medical Solution).',
    ],
    source: 'https://fanvil.com/solution/MedicalSolution.html',
    sourceLabel: 'fanvil.com — Medical Solution',
  },
  {
    slug: 'fanvil-education',
    brandId: 'fanvil',
    brand: 'Fanvil',
    name: 'Fanvil Educational Solution',
    shortName: 'Educational Solution',
    category: 'Solution métier',
    eyebrow: 'Collection · Éducation',
    tagline: 'Interphonie, diffusion, contrôle d’accès et sécurité pour les campus.',
    intro:
      'Huit équipements et systèmes Fanvil pour les établissements scolaires : intercom vidéo de parking, passerelle de paging, enceintes et cornet IP, intercom audio, portier à reconnaissance faciale, plateforme de diffusion et passerelle RoIP.',
    description:
      'La solution éducation Fanvil réunit téléphonie, interphonie, diffusion publique, intercom sans fil et contrôle d’accès sur une même infrastructure IP, avec intégration possible aux systèmes de vidéosurveillance et aux IPBX tiers.',
    heroImage: `${FANVIL}fanvil-i67-1.webp`,
    heroImageAlt: 'Portier à reconnaissance faciale Fanvil i67 avec écran tactile 7 pouces',
    stage: 'pearl',
    stats: [
      { value: '8', label: 'produits : intercoms, enceintes, portier, plateforme' },
      { value: 'IP66', label: 'pour le cornet A233 en extérieur' },
      { value: '400–470 MHz', label: 'de fréquences radio reliées au SIP via W712' },
      { value: 'Sans serveur', label: 'déploiement de la plateforme Broadcast & Intercom' },
    ],
    pillars: [
      {
        title: 'Sécuriser les accès',
        text: 'Portier i67 à reconnaissance faciale pour les portails et dortoirs, intercom vidéo i16V aux entrées de parking.',
      },
      {
        title: 'Diffuser et alerter',
        text: 'Enceinte murale A212 en classe, cornet A233 en extérieur, intercom A12 dans les couloirs et passerelle de paging PA2S.',
      },
      {
        title: 'Relier les radios de sécurité',
        text: 'La passerelle LINKVIL W712 connecte les radios analogiques et DMR II au réseau SIP pour les équipes de terrain.',
      },
      {
        title: 'Unifier les systèmes',
        text: 'La plateforme Broadcast & Intercom réunit intercom vidéo, diffusion, enregistrement et vidéosurveillance, sans serveur et avec provisioning automatique.',
      },
    ],
    compare: {
      columns: [
        { slug: 'fanvil-i16v', label: 'i16V' },
        { slug: 'fanvil-pa2s', label: 'PA2S' },
        { slug: 'fanvil-a212', label: 'A212' },
        { slug: 'fanvil-a12', label: 'A12' },
        { slug: 'fanvil-a233', label: 'A233' },
        { slug: 'fanvil-i67', label: 'i67' },
        { slug: 'fanvil-broadcast-intercom', label: 'Broadcast' },
        { slug: 'linkvil-w712', label: 'W712' },
      ],
      rows: [
        {
          label: 'Type',
          values: {
            'fanvil-i16v': 'Intercom vidéo SIP',
            'fanvil-pa2s': 'Passerelle de paging',
            'fanvil-a212': 'Enceinte murale IP',
            'fanvil-a12': 'Intercom audio IP',
            'fanvil-a233': 'Cornet IP',
            'fanvil-i67': 'Portier reconnaissance faciale',
            'fanvil-broadcast-intercom': 'Plateforme diffusion & intercom',
            'linkvil-w712': 'Passerelle RoIP',
          },
        },
        {
          label: 'Usage',
          values: {
            'fanvil-i16v': 'Parking · entrée',
            'fanvil-pa2s': 'Diffusion multi-zones',
            'fanvil-a212': 'Salles de classe',
            'fanvil-a12': 'Couloirs · espaces publics',
            'fanvil-a233': 'Extérieur · cour',
            'fanvil-i67': 'Portails · dortoirs',
            'fanvil-broadcast-intercom': 'Cœur du système',
            'linkvil-w712': 'Liaison radios de sécurité',
          },
        },
        {
          label: 'Liaison',
          values: {
            'fanvil-i16v': 'SIP',
            'fanvil-pa2s': 'IP / RTP / RTSP · SIP',
            'fanvil-a212': 'IP',
            'fanvil-a12': 'IP',
            'fanvil-a233': 'IP',
            'fanvil-i67': 'IP',
            'fanvil-broadcast-intercom': 'IP · SIP hotspot',
            'linkvil-w712': 'SIP · radio UHF 400–470 MHz',
          },
        },
        {
          label: 'Protection',
          values: {
            'fanvil-i16v': '—',
            'fanvil-pa2s': '—',
            'fanvil-a212': '—',
            'fanvil-a12': '—',
            'fanvil-a233': 'IP66',
            'fanvil-i67': '—',
            'fanvil-broadcast-intercom': '—',
            'linkvil-w712': '—',
          },
        },
        {
          label: 'Points clés',
          values: {
            'fanvil-i16v': 'Vidéo bidirectionnelle',
            'fanvil-pa2s': 'Diffusion, intercom, sécurité',
            'fanvil-a212': 'Autonome ou intégrée',
            'fanvil-a12': 'HP 10 W · double micro',
            'fanvil-a233': 'Étanche IP66',
            'fanvil-i67': 'Écran 7" · anti-usurpation',
            'fanvil-broadcast-intercom': 'Sans serveur · enregistrement',
            'linkvil-w712': 'G.722 · Opus · VAD',
          },
        },
      ],
    },
    notes: [
      'Caractéristiques issues des pages produit et de la page solution officielles Fanvil ; les fonctions disponibles dépendent des équipements, de la version logicielle et des systèmes raccordés.',
      'La compatibilité radio du W712 dépend des modèles de radios (Motorola, Hytera et autres marques majeures) et des fréquences autorisées.',
      'Visuels et schémas : documentation officielle Fanvil (Educational Solution).',
    ],
    source: 'https://www.fanvil.com/solution/Educational.html',
    sourceLabel: 'fanvil.com — Educational Solution',
  },
];
