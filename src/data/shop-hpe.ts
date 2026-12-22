import type { ShopProduct, SpecRow } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  HPE ProLiant Gen11 — serveurs rack et tour                                */
/*  Sources : QuickSpecs et fiches produit officielles HPE.                   */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/hpe/';
const SOURCE = 'https://www.hpe.com/us/en/products/compute/proliant/';
const SOURCE_LABEL = 'hpe.com — HPE ProLiant Gen11';
const QS = 'https://support.hpe.com/hpesc/public/api/document/';

const HPE_MGMT: SpecRow[] = [
  {
    label: 'Administration',
    value:
      'HPE iLO 6 Standard avec Intelligent Provisioning (intégré), HPE OneView Standard, HPE Compute Ops Management ; iLO Advanced et OneView Advanced en option',
  },
  {
    label: 'Sécurité',
    value:
      'TPM 2.0 intégré actif par défaut, Secure Boot UEFI et Secure Start, Silicon Root of Trust immuable, détection d’intrusion châssis ; Intel SGX selon processeur',
  },
];

const HPE_WARRANTY: SpecRow = {
  label: 'Garantie standard HPE',
  value: '3 ans pièces, main-d’œuvre et intervention sur site le jour ouvré suivant (selon conditions HPE)',
};

const HPE_NETWORK_OPTION = 'Cartes 1 GbE, 10 GbE et 10/25 GbE en option (PCIe ou OCP 3.0 selon modèle)';

export const HPE_PRODUCTS: ShopProduct[] = [
  {
    slug: 'hpe-proliant-dl20-gen11',
    brand: 'HPE',
    brandId: 'hpe',
    collection: 'hpe-proliant',
    category: 'Serveur',
    model: 'ProLiant DL20 Gen11',
    name: 'HPE ProLiant DL20 Gen11',
    positioning: 'Rack 1U compact · 1 socket',
    tagline: 'Le serveur rack 1U compact pour les sites et les agences.',
    summary:
      "Serveur rack 1U mono-socket à profondeur réduite pour les sites distants, agences et points de vente : Intel Xeon 6300, Xeon E-2400 ou Pentium, 4 slots DDR5 UDIMM (128 Go max), jusqu'à 6 disques 2,5 pouces ou 2 disques 3,5 pouces, PCIe Gen5 et HPE iLO 6.",
    stage: 'slate',
    images: [
      {
        src: `${BASE}proliant-dl20-1.webp`,
        alt: 'HPE ProLiant DL20 Gen11 en vue trois quarts, serveur rack 1U compact',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}proliant-dl20-2.webp`,
        alt: 'HPE ProLiant DL20 Gen11 de face, baies de disques et logo HPE',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 1 socket' },
      { label: 'Mémoire', value: '4 × DDR5 · 128 Go max' },
      { label: 'Stockage', value: '4+2 SFF ou 2 LFF' },
      { label: 'Réseau', value: '4 × 1 GbE intégrés' },
    ],
    badges: ['1U compact', 'Xeon 6300 / E-2400', '128 Go DDR5 max', '4 × 1 GbE', 'iLO 6'],
    highlights: [
      {
        title: 'Profondeur réduite',
        text: 'Châssis 1U compact de 37,84 cm de profondeur (SFF) ou 38,22 cm (LFF), pensé pour les locaux techniques et sites distants.',
      },
      {
        title: 'Processeurs Xeon 6300 / E-2400',
        text: 'Un socket Intel Xeon 6300, Xeon E-2400 ou Pentium G7400 ; 4 slots DDR5 ECC UDIMM jusqu’à 128 Go à 4400 MT/s.',
      },
      {
        title: 'Stockage et réseau',
        text: '4 baies SFF hot-plug (extensibles à 6) ou 2 baies LFF ; 4 ports 1 GbE intégrés (BCM5719), 1 slot PCIe Gen5 et 1 slot OCP 3.0.',
      },
      {
        title: 'Gestion iLO 6 et sécurité',
        text: 'HPE iLO 6, Intelligent Provisioning, TPM 2.0 et Secure Boot ; alimentations Flex Slot de 290 W à 1000 W selon configuration.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon 6300, Xeon E-2400 ou Pentium G7400 (1 socket, chipset Intel C262)',
          },
          { label: 'Mémoire', value: '4 slots DDR5 ECC UDIMM (2 canaux × 2 DIMM), jusqu’à 128 Go, 4400 MT/s max' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies',
            value:
              '4 SFF hot-plug (jusqu’à 6 avec kit 2 SFF, jusqu’à 2 NVMe U.3) ou 2 LFF hot-plug / non hot-plug',
          },
          {
            label: 'Contrôleurs',
            value:
              'Intel VROC SATA (RAID 0/1/5/10), HPE MR408i-o, MR216i-o, MR216i-p, E208e-p en option',
          },
          {
            label: 'Amorçage',
            value: 'HPE NS204i-u (2 × 480 Go M.2 NVMe en RAID 1) ou M.2 2280 NVMe via kit d’activation, en option',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          { label: 'Réseau', value: '4 × 1 GbE intégrés (Broadcom BCM5719) ; OCP 3.0 et PCIe en option' },
          {
            label: 'PCIe',
            value: '1 slot PCIe 5.0 x16 (pleine hauteur, demi-longueur) ; 1 slot OCP 3.0 externe ; 1 slot OCP interne contrôleur',
          },
          { label: 'GPU', value: '1 GPU simple largeur (NVIDIA RTX A400 4 Go) en option' },
          {
            label: 'Ports',
            value: 'Jusqu’à 8 USB (2 avant, 4 arrière, 2 internes), VGA et DisplayPort ; série et port iLO dédié en option',
          },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value:
              'HPE Flex Slot : 290 W, 500 W, 800 W ou 1000 W selon configuration ; deuxième bloc redondant en option',
          },
          { label: 'Ventilateurs', value: '3 ventilateurs simple rotor, non hot-plug, non redondants' },
          { label: 'Dimensions', value: '4,32 × 43,46 × 37,84 cm (SFF) ; 38,22 cm de profondeur (LFF)' },
          { label: 'Poids', value: '9 à 12 kg selon configuration' },
        ],
      },
      { title: 'Gestion & sécurité', rows: [...HPE_MGMT, HPE_WARRANTY] },
    ],
    datasheet: `${QS}a50007009enw`,
    datasheetLabel: 'QuickSpecs HPE ProLiant DL20 Gen11 (PDF)',
    source: `${SOURCE}dl20-gen11.html`,
    sourceLabel: 'hpe.com — HPE ProLiant DL20 Gen11',
  },
  {
    slug: 'hpe-proliant-dl320-gen11',
    brand: 'HPE',
    brandId: 'hpe',
    collection: 'hpe-proliant',
    category: 'Serveur',
    model: 'ProLiant DL320 Gen11',
    name: 'HPE ProLiant DL320 Gen11',
    positioning: 'Rack 1U · 1 socket · edge & GPU',
    tagline: 'Le 1U mono-socket polyvalent pour l’edge computing et les GPU.',
    summary:
      "Serveur rack 1U mono-socket pour l'edge computing et les charges virtualisées : Intel Xeon Scalable 4e ou 5e génération jusqu'à 60 cœurs, jusqu'à 2 To de mémoire DDR5, jusqu'à 4 GPU simple largeur ou 2 double largeur, châssis 4 LFF, 8+2 SFF, 12 LFF ou GPU Dense.",
    stage: 'slate',
    images: [
      {
        src: `${BASE}proliant-dl320-1.webp`,
        alt: 'HPE ProLiant DL320 Gen11 en vue trois quarts, serveur rack 1U',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}proliant-dl320-2.webp`,
        alt: 'HPE ProLiant DL320 Gen11 de face, baies de disques et logo HPE',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 1 socket' },
      { label: 'Mémoire', value: 'DDR5 · jusqu’à 2 To' },
      { label: 'GPU', value: 'Jusqu’à 4 SW ou 2 DW' },
      { label: 'Réseau', value: '2 × 1 GbE intégrés' },
    ],
    badges: ['1U 1 socket', 'Xeon Scalable 4e / 5e gén.', 'Edge & GPU', 'Jusqu’à 2 To DDR5', 'iLO 6'],
    highlights: [
      {
        title: 'Conçu pour l’edge computing',
        text: 'Châssis modulaire 1U mono-socket pour les charges virtualisées, conteneurisées et l’IA déployées en périphérie.',
      },
      {
        title: 'Jusqu’à 60 cœurs et 2 To de mémoire',
        text: 'Intel Xeon Scalable 4e ou 5e génération jusqu’à 60 cœurs et 270 W ; mémoire DDR5 jusqu’à 2 To (5200 MT/s).',
      },
      {
        title: 'Jusqu’à 4 GPU',
        text: 'Jusqu’à 4 GPU simple largeur ou 2 GPU double largeur (châssis GPU Dense) pour l’inférence et le calcul accéléré.',
      },
      {
        title: 'Stockage et connectivité',
        text: 'Châssis 4 LFF, 8+2 SFF, 12 LFF ou GPU Dense ; 2 slots PCIe 5.0 x16 FHHL, 1 slot OCP 3.0 et 2 ports 1 GbE intégrés.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon Scalable 4e ou 5e génération, jusqu’à 60 cœurs, jusqu’à 270 W',
          },
          { label: 'Mémoire', value: 'HPE DDR5 Smart Memory, jusqu’à 2 To (5200 MT/s) selon configuration' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Châssis',
            value:
              '4 LFF (avec optique en option), 8+2 SFF SAS/SATA/NVMe, 12 LFF ou GPU Dense (option 8 EDSFF NVMe x4)',
          },
          {
            label: 'Contrôleurs',
            value: 'Intel VROC NVMe, HPE SmartRAID / MegaRAID ; NS204i-u (boot NVMe) en option',
          },
          {
            label: 'Baies SFF',
            value: '8+2 SFF trimode 24G U.3 (x1 ou x4 selon fond de panier)',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          { label: 'PCIe', value: '2 slots PCIe 5.0 x16 FHHL (risers primaire et secondaire)' },
          { label: 'OCP', value: '1 slot OCP 3.0 x16 PCIe 5.0' },
          { label: 'Réseau', value: '2 × 1 GbE intégrés (Broadcom BCM5720) ; OCP ou PCIe en option' },
          { label: 'GPU', value: 'Jusqu’à 4 GPU simple largeur ou 2 double largeur (châssis GPU Dense)' },
          {
            label: 'Ports',
            value: '2 × USB 3.2 Gen1 arrière, VGA, port iLO dédié, série en option, DisplayPort / USB avant en option',
          },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          { label: 'Alimentation', value: 'Jusqu’à 2 blocs hot-plug 1+1 redondants selon configuration' },
          { label: 'Ventilateurs', value: '7 ventilateurs hot-plug, N+1 redondants' },
          { label: 'Dimensions', value: '435 × 606 × 43 mm (L × P × H)' },
          { label: 'Format', value: '1U rack, 1 socket' },
        ],
      },
      { title: 'Gestion & sécurité', rows: [...HPE_MGMT, HPE_WARRANTY] },
    ],
    datasheet: `${QS}a50004315enw`,
    datasheetLabel: 'QuickSpecs HPE ProLiant DL320 Gen11 (PDF)',
    source: `${SOURCE}dl320-gen11.html`,
    sourceLabel: 'hpe.com — HPE ProLiant DL320 Gen11',
  },
  {
    slug: 'hpe-proliant-dl360-gen11',
    brand: 'HPE',
    brandId: 'hpe',
    collection: 'hpe-proliant',
    category: 'Serveur',
    model: 'ProLiant DL360 Gen11',
    name: 'HPE ProLiant DL360 Gen11',
    positioning: 'Rack 1U · 2 sockets',
    tagline: 'Le 1U bi-socket dense pour le calcul, la virtualisation et les conteneurs.',
    summary:
      "Serveur rack 1U bi-socket haute performance : Intel Xeon Scalable 4e ou 5e génération jusqu'à 64 cœurs, 32 slots DDR5 (8 To max), châssis 8+2 SFF, 4 LFF ou 20 EDSFF, jusqu'à 3 slots PCIe Gen5 et 2 slots OCP 3.0, et jusqu'à 3 GPU NVIDIA L4.",
    stage: 'slate',
    images: [
      {
        src: `${BASE}proliant-dl360-1.webp`,
        alt: 'HPE ProLiant DL360 Gen11 en vue trois quarts, serveur rack 1U bi-socket',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}proliant-dl360-2.webp`,
        alt: 'HPE ProLiant DL360 Gen11 de face, baies de disques et logo HPE',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 2 sockets' },
      { label: 'Mémoire', value: '32 × DDR5 · 8 To max' },
      { label: 'Stockage', value: '8+2 SFF · 4 LFF · 20 EDSFF' },
      { label: 'PCIe', value: '3 × Gen5 · 2 × OCP 3.0' },
    ],
    badges: ['1U bi-socket', 'Xeon Scalable 4e / 5e gén.', '8 To DDR5 max', 'Jusqu’à 3 GPU L4', 'iLO 6'],
    highlights: [
      {
        title: 'Deux sockets dans 1U',
        text: 'Jusqu’à 2 processeurs Intel Xeon Scalable 4e ou 5e génération (jusqu’à 64 cœurs, 385 W), 32 slots DDR5 (16 par socket), 8 To max.',
      },
      {
        title: 'Stockage dense',
        text: 'Châssis 8+2 SFF trimode (SAS/SATA/NVMe), 4 LFF ou 20 EDSFF E3.S NVMe ; contrôleurs HPE MR/SR ou VROC SATA intégré ; amorçage NS204i-u.',
      },
      {
        title: 'PCIe Gen5 et accélération',
        text: 'Jusqu’à 3 slots PCIe 5.0 et 2 slots OCP 3.0 (jusqu’à 200 GbE) ; jusqu’à 3 GPU NVIDIA L4 75 W ou 2 NVIDIA A2.',
      },
      {
        title: 'Refroidissement et gestion',
        text: 'Ventilateurs hot-plug, option liquide à boucle fermée ou direct ; HPE iLO 6 et garantie standard HPE 3 ans.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: 'Jusqu’à 2 × Intel Xeon Scalable 4e ou 5e génération, 8 à 64 cœurs, jusqu’à 385 W',
          },
          {
            label: 'Mémoire',
            value:
              '32 slots DDR5 Smart Memory (16 par socket), jusqu’à 8 To (4 To par socket avec 256 Go), jusqu’à 5600 MT/s (5e gén.)',
          },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Châssis',
            value: '8+2 SFF (SAS/SATA/NVMe U.3 trimode), 4 LFF LP SAS/SATA, ou 20 EDSFF E3.S 1T NVMe',
          },
          {
            label: 'Contrôleurs',
            value: 'HPE Smart Array Gen11 (MR / SR) en option, Intel VROC SATA intégré (RAID AHCI / hybride)',
          },
          {
            label: 'Amorçage',
            value: 'HPE NS204i-u (2 × M.2 NVMe en RAID 1) interne ou accessible à l’arrière, en option',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          {
            label: 'PCIe',
            value: 'Jusqu’à 3 slots PCIe 5.0 x16 : 2 standards + slot 3 avec un 2e processeur',
          },
          {
            label: 'OCP',
            value: '2 slots OCP 3.0 x16 PCIe 5.0 (le 2e requiert un 2e processeur) ; jusqu’à 200 GbE',
          },
          {
            label: 'Réseau',
            value: 'Carte OCP 3.0 ou PCIe 1 / 10 / 25 / 100 / 200 GbE selon configuration',
          },
          { label: 'GPU', value: 'Jusqu’à 3 GPU NVIDIA L4 75 W ou 2 NVIDIA A2' },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value: 'HPE Flex Slot hot-plug de 500 W à 1800 W selon configuration ; redondance 1+1 en option',
          },
          {
            label: 'Ventilateurs',
            value:
              '5 ventilateurs standard (+2 pour le 2e processeur), 7 High Performance selon TDP ; liquide à boucle fermée ou direct en option',
          },
          {
            label: 'Dimensions',
            value: '4,29 × 43,46 × 75,31 cm (8+2 SFF) ; 77,31 cm de profondeur (4 LFF / 20 EDSFF)',
          },
          { label: 'Poids', value: '14,56 kg min. (SFF) à 21,58 kg max. (LFF)' },
        ],
      },
      { title: 'Gestion & sécurité', rows: [...HPE_MGMT, HPE_WARRANTY] },
    ],
    datasheet: `${QS}a50004306enw`,
    datasheetLabel: 'QuickSpecs HPE ProLiant DL360 Gen11 (PDF)',
    source: `${SOURCE}dl360-gen11.html`,
    sourceLabel: 'hpe.com — HPE ProLiant DL360 Gen11',
  },
  {
    slug: 'hpe-proliant-dl380-gen11',
    brand: 'HPE',
    brandId: 'hpe',
    collection: 'hpe-proliant',
    category: 'Serveur',
    model: 'ProLiant DL380 Gen11',
    name: 'HPE ProLiant DL380 Gen11',
    positioning: 'Rack 2U · 2 sockets',
    tagline: 'Le 2U bi-socket de référence pour les charges critiques et le stockage.',
    summary:
      "Serveur rack 2U bi-socket pour les charges critiques et les environnements hybrides : Intel Xeon Scalable 4e ou 5e génération jusqu'à 64 cœurs, 32 slots DDR5 (8 To max), châssis 8SFF, 24SFF, 8/12 LFF ou 12 EDSFF, jusqu'à 36 baies EDSFF, 8 slots PCIe Gen5 et 2 slots OCP 3.0.",
    stage: 'slate',
    images: [
      {
        src: `${BASE}proliant-dl380-1.webp`,
        alt: 'HPE ProLiant DL380 Gen11 en vue trois quarts, serveur rack 2U bi-socket',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}proliant-dl380-2.webp`,
        alt: 'HPE ProLiant DL380 Gen11 de face, baies de disques et logo HPE',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '2U rack · 2 sockets' },
      { label: 'Mémoire', value: '32 × DDR5 · 8 To max' },
      { label: 'Stockage', value: '8 à 24 SFF · 12 LFF · EDSFF' },
      { label: 'PCIe', value: '8 × Gen5 · 2 × OCP 3.0' },
    ],
    badges: ['2U bi-socket', 'Xeon Scalable 4e / 5e gén.', '8 To DDR5 max', 'Jusqu’à 36 EDSFF', 'iLO 6'],
    highlights: [
      {
        title: 'Plateforme 2U scalable',
        text: 'Jusqu’à 2 × Intel Xeon Scalable 4e ou 5e génération (jusqu’à 64 cœurs), 32 slots DDR5, 8 To max, jusqu’à 5600 MT/s.',
      },
      {
        title: 'Cinq châssis au choix',
        text: '8SFF, 24SFF, 8LFF, 12LFF ou 12EDSFF ; jusqu’à 24 SFF avant + 6 SFF arrière, 16 LFF ou 36 EDSFF avec le mid-tray.',
      },
      {
        title: 'E/S et accélération',
        text: 'Jusqu’à 8 slots PCIe 5.0 et 2 slots OCP 3.0 ; jusqu’à 8 GPU simple largeur ou 3 GPU double largeur selon configuration.',
      },
      {
        title: 'Résilience et gestion',
        text: 'Alimentations Flex Slot 800 W, 1000 W ou 1600 W redondantes 1+1, ventilateurs hot-plug redondants et HPE iLO 6.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: 'Jusqu’à 2 × Intel Xeon Scalable 4e ou 5e génération, jusqu’à 64 cœurs, jusqu’à 350 W (385 W selon configuration)',
          },
          {
            label: 'Mémoire',
            value:
              '32 slots DDR5 Smart Memory (16 par processeur), jusqu’à 8 To (32 × 256 Go), 5600 MT/s (5e gén.) ou 4800 MT/s (4e gén.)',
          },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Châssis',
            value: '8SFF, 24SFF (jusqu’à 30 avec baies arrière), 8LFF, 12LFF (jusqu’à 16) ou 12EDSFF (jusqu’à 36)',
          },
          {
            label: 'Baies',
            value: 'Jusqu’à 24 × SFF U.3 trimode, 12 × LFF SAS/SATA ou jusqu’à 36 × E3.S NVMe (mid-tray + arrière)',
          },
          {
            label: 'Contrôleurs',
            value:
              'Intel VROC SATA intégré ; HPE MR216i-p/o, MR408i-o, MR416i-p/o, SR932i-p en option ; amorçage NS204i-u',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          {
            label: 'PCIe',
            value: 'Jusqu’à 8 slots PCIe 5.0 sur 3 risers (slot 8 en Gen4 sur le riser tertiaire par défaut)',
          },
          { label: 'OCP', value: '2 slots OCP 3.0 (jusqu’à 200 GbE selon carte)' },
          { label: 'GPU', value: 'Jusqu’à 8 GPU simple largeur ou 3 GPU double largeur selon configuration' },
          { label: 'Réseau', value: 'Cartes OCP 3.0 ou PCIe 1 / 10 / 25 / 100 / 200 GbE selon configuration' },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value: 'HPE Flex Slot hot-plug redondants 1+1 : 800 W, 1000 W ou 1600 W (Platinum / Titanium selon modèle)',
          },
          {
            label: 'Ventilateurs',
            value: '4 standard (8SFF / LFF), 6 hauts débits (24SFF), 6 standard (12EDSFF) — hot-plug redondants',
          },
          { label: 'Dimensions', value: '8,75 × 44,8 × 72,7 cm (SFF / EDSFF) ; 73,25 cm de profondeur (LFF)' },
          { label: 'Poids', value: '16 à 33 kg (SFF) ; 18 à 37 kg (LFF)' },
        ],
      },
      { title: 'Gestion & sécurité', rows: [...HPE_MGMT, HPE_WARRANTY] },
    ],
    datasheet: `${QS}a50004307enw`,
    datasheetLabel: 'QuickSpecs HPE ProLiant DL380 Gen11 (PDF)',
    source: `${SOURCE}dl380-gen11.html`,
    sourceLabel: 'hpe.com — HPE ProLiant DL380 Gen11',
  },
  {
    slug: 'hpe-proliant-ml30-gen11',
    brand: 'HPE',
    brandId: 'hpe',
    collection: 'hpe-proliant',
    category: 'Serveur',
    model: 'ProLiant ML30 Gen11',
    name: 'HPE ProLiant ML30 Gen11',
    positioning: 'Tour 4U · 1 socket',
    tagline: 'Le serveur tour accessible pour les PME et les bureaux distants.',
    summary:
      "Serveur tour 4U mono-socket pour les PME, points de vente et bureaux distants : Intel Xeon 6300 (jusqu'à 12 cœurs), Xeon E-2400 ou Pentium, 4 slots DDR5 (128 Go max), 4 baies LFF ou 8 baies SFF, 4 slots PCIe dont 1 Gen5 x16 et HPE iLO 6.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}proliant-ml30-1.webp`,
        alt: 'HPE ProLiant ML30 Gen11 en vue trois quarts, serveur tour',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}proliant-ml30-2.webp`,
        alt: 'HPE ProLiant ML30 Gen11 de face, baies de disques et logo HPE',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: 'Tour 4U · 1 socket' },
      { label: 'Mémoire', value: '4 × DDR5 · 128 Go max' },
      { label: 'Stockage', value: '4 LFF ou 8 SFF' },
      { label: 'PCIe', value: '1 × Gen5 x16 + 3 × Gen4' },
    ],
    badges: ['Tour 4U', 'Xeon 6300 / E-2400', '128 Go DDR5 max', '4 × 1 GbE intégrés', 'iLO 6'],
    highlights: [
      {
        title: 'Tour 4U compacte',
        text: '36,83 × 17,53 × 47,50 cm (H × L × P) pour 10,2 à 18,7 kg selon configuration : à installer au bureau ou dans un local technique.',
      },
      {
        title: 'Xeon 6300 / E-2400',
        text: 'Un socket Intel Xeon 6300 (jusqu’à 12 cœurs), Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium, et 4 slots DDR5 ECC UDIMM jusqu’à 128 Go.',
      },
      {
        title: 'Stockage et extension',
        text: '4 baies LFF non hot-plug, 4 LFF hot-plug ou 8 SFF hot-plug ; 4 slots PCIe (1 ×16 Gen5, 3 × Gen4) ; M.2 NVMe et LTO interne en option.',
      },
      {
        title: 'Réseau et gestion',
        text: '4 ports 1 GbE intégrés (BCM5719), HPE iLO 6, TPM 2.0 ; jusqu’à 2 alimentations Flex Slot redondantes (500 W / 800 W / 1000 W) ou ATX 350 W.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon 6300 (jusqu’à 12 cœurs), Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium ; jusqu’à 95 W',
          },
          { label: 'Mémoire', value: '4 slots DDR5 ECC UDIMM, jusqu’à 128 Go (4 × 32 Go), 4400 MT/s' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          { label: 'Baies', value: '4 LFF non hot-plug, 4 LFF hot-plug ou 8 SFF hot-plug (SAS / SATA)' },
          {
            label: 'Contrôleurs',
            value: 'Intel VROC SATA Hybrid RAID intégré ; HPE Smart Array en option ; 1 slot M.2 PCIe 3.0 x2 NVMe interne',
          },
          { label: 'Sauvegarde', value: 'Lecteur LTO interne en option ; lecteur optique SATA 9,5 mm en option' },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          {
            label: 'PCIe',
            value:
              '4 slots pleine hauteur : 1 × PCIe 5.0 x16 (processeur), 1 × PCIe 4.0 x4 en x8 (processeur), 2 × PCIe 4.0 x4 en x8 (PCH)',
          },
          { label: 'Réseau', value: '4 × 1 GbE intégrés (Broadcom BCM5719) ; cartes 1 / 10 / 25 GbE en option' },
          { label: 'GPU', value: '1 GPU NVIDIA RTX A400 4 Go en option' },
          {
            label: 'Ports',
            value:
              '7 × USB 3.2 Gen1 (1 avant, 4 arrière, 2 internes) + 2 × USB 3.2 Gen2 internes ; VGA, DisplayPort ; série et port iLO dédié en option',
          },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value:
              '1 × 350 W ATX ou jusqu’à 2 blocs Flex Slot redondants 500 W / 800 W / 1000 W selon configuration',
          },
          { label: 'Ventilateurs', value: '1 ventilateur système non redondant + module ventilateur PCIe selon configuration' },
          { label: 'Dimensions', value: '36,83 × 17,53 × 47,50 cm (H × L × P)' },
          { label: 'Poids', value: '10,2 kg min. ; 18,7 kg max.' },
        ],
      },
      { title: 'Gestion & sécurité', rows: [...HPE_MGMT, HPE_WARRANTY] },
    ],
    datasheet: `${QS}a50007008enw`,
    datasheetLabel: 'QuickSpecs HPE ProLiant ML30 Gen11 (PDF)',
    source: `${SOURCE}ml30-gen11.html`,
    sourceLabel: 'hpe.com — HPE ProLiant ML30 Gen11',
  },
];
