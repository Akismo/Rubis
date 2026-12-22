import type { ShopProduct, SpecRow } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Dell PowerEdge — serveurs rack et tour                                    */
/*  Sources : fiches techniques et guides techniques officiels Dell.          */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/dell/';
const SOURCE = 'https://www.dell.com/fr-fr/shop/scc/sc/servers';
const SOURCE_LABEL = 'dell.com — Serveurs PowerEdge';
const DS = 'https://i.dell.com/sites/csdocuments/Product_Docs/en/';
const DT = 'https://www.delltechnologies.com/asset/en-us/products/servers/technical-support/';

const DELL_SECURITY: SpecRow[] = [
  {
    label: 'Sécurité matérielle',
    value:
      'TPM 2.0 FIPS, Secure Boot, firmware signé cryptographiquement, Silicon Root of Trust, vérification sécurisée des composants, effacement sécurisé, chiffrement au repos via disques SED',
  },
  {
    label: 'Verrouillage système',
    value: 'System Lockdown (nécessite iDRAC9 Enterprise ou Datacenter)',
  },
];

const dellMgmt = (bezel: string): SpecRow[] => [
  {
    label: 'Administration',
    value: 'iDRAC9, iDRAC Direct, API RESTful Redfish, OpenManage Enterprise, OpenManage Mobile',
  },
  ...DELL_SECURITY,
  { label: 'Bezel', value: bezel },
  {
    label: 'Systèmes d’exploitation',
    value:
      'Windows Server (avec Hyper-V), Ubuntu Server LTS, Red Hat Enterprise Linux, SUSE Linux Enterprise Server, VMware ESXi',
  },
];

export const DELL_PRODUCTS: ShopProduct[] = [
  {
    slug: 'dell-poweredge-r260',
    brand: 'Dell',
    brandId: 'dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    model: 'PowerEdge R260',
    name: 'Dell PowerEdge R260',
    positioning: 'Rack 1U · courte profondeur · 1 socket',
    tagline: 'Le serveur rack 1U compact pour les sites et la périphérie.',
    summary:
      "Serveur rack 1U à faible profondeur (17 pouces) pensé pour les sites distants, agences et environnements de périphérie : un processeur Intel Xeon 6300 ou E-2400, 4 emplacements DDR5 UDIMM (128 Go max), jusqu'à 6 disques 2,5 pouces ou 2 disques 3,5 pouces, et la gestion iDRAC9.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}poweredge-r260-1.webp`,
        alt: 'Dell PowerEdge R260 en vue trois quarts, serveur rack 1U avec bezel',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}poweredge-r260-2.webp`,
        alt: 'Dell PowerEdge R260 de face, baies de disques et logo Dell',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 1 socket' },
      { label: 'Mémoire', value: '4 × DDR5 · 128 Go max' },
      { label: 'Stockage', value: '6 × 2,5" ou 2 × 3,5"' },
      { label: 'Gestion', value: 'iDRAC9' },
    ],
    badges: ['1U courte profondeur', 'Xeon 6300 / E-2400', '128 Go DDR5 max', 'iDRAC9', 'Jusqu’à 6 × 2,5"'],
    highlights: [
      {
        title: 'Format courte profondeur',
        text: 'Châssis 1U de 461,14 mm de profondeur sans bezel (496,8 mm avec), adapté aux baies et locaux techniques exigus.',
      },
      {
        title: 'Calcul Xeon 6300 / E-2400',
        text: 'Un processeur Intel Xeon 6300 ou Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium G7400 / G7400T, et 4 slots DDR5 ECC UDIMM jusqu’à 128 Go à 4400 MT/s.',
      },
      {
        title: 'Stockage et RAID',
        text: 'Jusqu’à 6 × 2,5" SAS/SATA (46,08 To max) ou 2 × 3,5" SAS/SATA (32 To max), contrôleurs PERC H355, PERC H755 ou HBA355i, amorçage BOSS-N1 en option.',
      },
      {
        title: 'Gestion et sécurité intégrées',
        text: 'iDRAC9, API RESTful Redfish, OpenManage Enterprise ; TPM 2.0, Secure Boot et Silicon Root of Trust.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon 6300 ou Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium G7400 / G7400T (2 cœurs)',
          },
          { label: 'Mémoire', value: '4 slots DDR5 ECC UDIMM, jusqu’à 128 Go, 4400 MT/s max' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies avant',
            value: 'Jusqu’à 6 × 2,5" SAS/SATA (46,08 To max) ou 2 × 3,5" SAS/SATA (32 To max) ; jusqu’à 4 × 2,5" + 2 × 2,5" NVMe en attaque directe',
          },
          { label: 'Contrôleurs', value: 'PERC H355, PERC H755, HBA355i (adaptateurs) ; RAID logiciel S160' },
          {
            label: 'Amorçage',
            value: 'BOSS-N1 (2 × M.2 NVMe en RAID matériel) ou USB 3.0 interne ; HBA355e externe en option',
          },
        ],
      },
      {
        title: 'Réseau & extension',
        rows: [
          { label: 'Réseau', value: '2 × 1 GbE LOM ; cartes optionnelles 4 × 1 GbE ou 2 / 4 × 10 GbE' },
          { label: 'PCIe', value: 'Jusqu’à 2 slots PCIe Gen4 (x8 et x16), demi-hauteur, demi-longueur' },
          {
            label: 'Ports',
            value:
              'Avant : iDRAC Direct (micro-AB USB), USB 2.0 — Arrière : iDRAC dédié, USB 2.0, USB 3.2 Gen1, VGA, série — Interne : USB 3.2 Gen1',
          },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value:
              '450 W Platinum 100–240 V CA (non redondante) ou 700 W Titanium 200–240 V CA / 240 V CC (non redondante)',
          },
          { label: 'Ventilateurs', value: 'Jusqu’à 6 ventilateurs câblés' },
          { label: 'Dimensions', value: '42,8 × 482,0 × 461,14 mm sans bezel (496,8 mm avec)' },
          { label: 'Poids', value: 'Jusqu’à 9,6 kg équipé (disques 2,5") ; 9,61 kg (disques 3,5")' },
        ],
      },
      { title: 'Gestion & sécurité', rows: dellMgmt('Bezel de sécurité ou filtre anti-poussière en option') },
    ],
    datasheet: `${DT}poweredge-r260-spec-sheet.pdf`,
    datasheetLabel: 'Fiche technique Dell PowerEdge R260 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'dell-poweredge-r360',
    brand: 'Dell',
    brandId: 'dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    model: 'PowerEdge R360',
    name: 'Dell PowerEdge R360',
    positioning: 'Rack 1U · 1 socket',
    tagline: 'Le 1U mono-socket polyvalent pour les applications métier.',
    summary:
      "Serveur rack 1U mono-socket pour les charges courantes : Intel Xeon 6300 ou E-2400, 4 slots DDR5 (128 Go max), jusqu'à 8 disques 2,5 pouces ou 4 disques 3,5 pouces, PCIe Gen4 et alimentation redondante.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}poweredge-r360-1.webp`,
        alt: 'Dell PowerEdge R360 de face, baies de disques 2,5 pouces et logo Dell',
        label: 'Face avant',
      },
      {
        src: `${BASE}poweredge-r360-2.webp`,
        alt: 'Dell PowerEdge R360 en vue trois quarts, sans bezel',
        label: 'Vue trois quarts',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 1 socket' },
      { label: 'Mémoire', value: '4 × DDR5 · 128 Go max' },
      { label: 'Stockage', value: '8 × 2,5" ou 4 × 3,5"' },
      { label: 'Alimentation', value: 'Redondante CA / CC' },
    ],
    badges: ['1U rack', 'Xeon 6300 / E-2400', '128 Go DDR5 max', 'Alimentation redondante', 'PCIe Gen4'],
    highlights: [
      {
        title: 'Polyvalence 1U',
        text: 'Un socket Intel Xeon 6300 / E-2400 ou Pentium et 4 slots DDR5 ECC UDIMM jusqu’à 128 Go (4400 MT/s) pour les applications métier courantes.',
      },
      {
        title: 'Stockage modulable',
        text: 'Jusqu’à 8 × 2,5" SAS/SATA, 4 × 3,5" SAS/SATA, ou 6 × 2,5" + 2 × 2,5" NVMe selon le fond de panier retenu.',
      },
      {
        title: 'Alimentation redondante',
        text: 'Deux blocs d’alimentation AC ou DC redondants pour la continuité de service.',
      },
      {
        title: 'Réseau et extension',
        text: '2 ports 1 GbE intégrés, jusqu’à 4 ports 1 GbE ou 2 / 4 ports 10 GbE en option, et 2 slots PCIe Gen4.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon 6300 ou Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium G7400 / G7400T (2 cœurs)',
          },
          { label: 'Mémoire', value: '4 slots DDR5 ECC UDIMM, jusqu’à 128 Go, 4400 MT/s max' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies avant',
            value: 'Jusqu’à 8 × 2,5" SAS/SATA, 4 × 3,5" SAS/SATA, ou 6 × 2,5" SAS/SATA + 2 × 2,5" NVMe',
          },
          { label: 'Contrôleurs', value: 'PERC H355, PERC H755, HBA355i (adaptateurs) ; RAID logiciel S160' },
          { label: 'Amorçage', value: 'BOSS-N1 (2 × M.2 NVMe en RAID matériel) ou USB en option' },
        ],
      },
      {
        title: 'Réseau & extension',
        rows: [
          { label: 'Réseau', value: '2 × 1 GbE LOM ; carte optionnelle 4 × 1 GbE ou 2 / 4 × 10 GbE' },
          { label: 'PCIe', value: '2 slots PCIe Gen4 (x8 et x16)' },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          { label: 'Alimentation', value: '2 blocs redondants CA ou CC' },
          { label: 'Format', value: '1U rack, 1 socket' },
          { label: 'Poids', value: 'Jusqu’à 11,64 kg équipé (2,5") ; 13,23 kg (3,5")' },
        ],
      },
      { title: 'Gestion & sécurité', rows: dellMgmt('Bezel de sécurité en option') },
    ],
    datasheet: `${DT}poweredge-r360-spec-sheet.pdf`,
    datasheetLabel: 'Fiche technique Dell PowerEdge R360 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'dell-poweredge-r660',
    brand: 'Dell',
    brandId: 'dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    model: 'PowerEdge R660',
    name: 'Dell PowerEdge R660',
    positioning: 'Rack 1U · 2 sockets',
    tagline: 'Le 1U bi-socket haute densité pour la virtualisation et les bases de données.',
    summary:
      "Serveur rack 1U bi-socket pour les charges exigeantes : jusqu'à 2 processeurs Intel Xeon Scalable 4e ou 5e génération (64 cœurs chacun), 32 slots DDR5 (8 To max), jusqu'à 16 disques EDSFF E3.S Gen5 NVMe ou 10 disques 2,5 pouces, et jusqu'à 3 slots PCIe dont 2 Gen5. Refroidissement à air ou liquide direct en option.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}poweredge-r660-1.webp`,
        alt: 'Dell PowerEdge R660 en vue trois quarts, serveur rack 1U',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}poweredge-r660-2.webp`,
        alt: 'Dell PowerEdge R660 de face, façade à 8 baies et logo Dell',
        label: 'Face avant',
      },
      {
        src: `${BASE}poweredge-r660-3.webp`,
        alt: 'Dell PowerEdge R660 en vue trois quarts avec baies de disques 2,5 pouces',
        label: 'Configuration disques',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '1U rack · 2 sockets' },
      { label: 'Mémoire', value: '32 × DDR5 · 8 To max' },
      { label: 'Stockage', value: 'Jusqu’à 10 × 2,5" ou 16 E3.S' },
      { label: 'PCIe', value: 'Jusqu’à 2 × Gen5 · OCP 3.0' },
    ],
    badges: ['1U bi-socket', '8 To DDR5 max', 'PCIe Gen5', 'Jusqu’à 16 E3.S NVMe', 'Air ou liquide direct'],
    highlights: [
      {
        title: 'Jusqu’à 128 cœurs par serveur',
        text: 'Deux processeurs Intel Xeon Scalable 4e génération (jusqu’à 56 cœurs) ou 5e génération (jusqu’à 64 cœurs), Intel Xeon Max et QuickAssist en option.',
      },
      {
        title: '8 To de mémoire DDR5',
        text: '32 slots DDR5 RDIMM (16 par processeur), jusqu’à 4800 MT/s en 4e génération ou 5600 MT/s en 5e génération, 8 To maximum.',
      },
      {
        title: 'Stockage dense et rapide',
        text: 'Jusqu’à 10 × 2,5" SAS/SATA/NVMe (153,6 To), 8 × 2,5", 14 ou 16 × EDSFF E3.S Gen5 NVMe, et jusqu’à 2 × 2,5" à l’arrière.',
      },
      {
        title: 'PCIe Gen5, OCP 3.0 et refroidissement',
        text: 'Jusqu’à 3 slots PCIe (dont 2 Gen5), 1 slot OCP 3.0, jusqu’à 3 GPU 75 W simple largeur ; refroidissement à air ou liquide direct (DLC) en option.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value:
              'Jusqu’à 2 × Intel Xeon Scalable 4e gen. (56 cœurs max) ou Xeon Max, ou 5e gen. (64 cœurs max) ; jusqu’à 350 W ; Intel QuickAssist en option',
          },
          {
            label: 'Mémoire',
            value:
              '32 slots DDR5 RDIMM (16 par processeur) ; 8 To max ; 4800 MT/s (4e gén.) ou 5600 MT/s (5e gén.) en 1 DIMM/canal, 4400 MT/s en 2 DIMM/canal',
          },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies avant',
            value:
              '8 ou 10 × 2,5" SAS/SATA/NVMe (153,6 To max) ; 14 ou 16 × EDSFF E3.S Gen5 NVMe (204,8 To max)',
          },
          { label: 'Baies arrière', value: 'Jusqu’à 2 × 2,5" SAS/SATA/NVMe (30,72 To max) ou 2 × E3.S Gen5' },
          {
            label: 'Contrôleurs',
            value:
              'PERC H965i, H755, H755N, H355, H965e ; HBA355i, HBA355e ; RAID logiciel S160 ; amorçage BOSS-N1 (2 × M.2 NVMe) ou USB',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          { label: 'PCIe', value: 'Jusqu’à 3 slots : 2 × Gen5 ou 3 × Gen4 ; 11 configurations de risers' },
          {
            label: 'Réseau',
            value:
              '1 × OCP NIC 3.0 (4 × 1 GbE, 2 / 4 × 10 GbE, 2 / 4 × 25 GbE ou 2 × 100 GbE selon carte) ; LOM 2 × 1 GbE en option',
          },
          { label: 'Accélérateurs', value: 'Jusqu’à 3 GPU 75 W simple largeur' },
          {
            label: 'Ports',
            value: 'Avant : USB 2.0, iDRAC Direct micro-AB, VGA — Arrière : iDRAC dédié, USB 2.0, USB 3.0, VGA, série en option',
          },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value:
              'Jusqu’à 2 blocs hot-plug redondants : 700 W / 1100 W / 1800 W Titanium, 800 W / 1400 W Platinum (100–240 V CA ou 240 V CC)',
          },
          {
            label: 'Refroidissement',
            value: 'Refroidissement à air ; refroidissement liquide direct (DLC) en option (nécessite rack, collecteurs et CDU)',
          },
          { label: 'Ventilateurs', value: 'Jusqu’à 4 modules double ventilateur hot-plug (Standard ou High Performance Gold)' },
          { label: 'Dimensions', value: '42,8 × 482 × 809,04 mm sans bezel (822,88 mm avec)' },
          { label: 'Poids', value: 'Jusqu’à 22,51 kg équipé ; 18,5 kg sans disques ni alimentation' },
        ],
      },
      { title: 'Gestion & sécurité', rows: dellMgmt('Bezel LCD ou bezel de sécurité en option') },
    ],
    datasheet: `${DS}poweredge-r660-spec-sheet.pdf`,
    datasheetLabel: 'Fiche technique Dell PowerEdge R660 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'dell-poweredge-r760',
    brand: 'Dell',
    brandId: 'dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    model: 'PowerEdge R760',
    name: 'Dell PowerEdge R760',
    positioning: 'Rack 2U · 2 sockets',
    tagline: 'Le 2U bi-socket pour les charges lourdes, l’IA et le stockage dense.',
    summary:
      "Serveur rack 2U bi-socket pour les charges d'entreprise : jusqu'à 2 processeurs Intel Xeon Scalable 4e ou 5e génération (64 cœurs), 32 slots DDR5 (8 To max), jusqu'à 24 disques 2,5 pouces (368,64 To) ou 12 disques 3,5 pouces, 16 baies EDSFF E3.S Gen5 NVMe et jusqu'à 4 slots PCIe Gen5.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}poweredge-r760-1.webp`,
        alt: 'Dell PowerEdge R760 en vue trois quarts, serveur rack 2U',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}poweredge-r760-2.webp`,
        alt: 'Dell PowerEdge R760 de face, façade à baies de disques et logo Dell',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: '2U rack · 2 sockets' },
      { label: 'Mémoire', value: '32 × DDR5 · 8 To max' },
      { label: 'Stockage', value: 'Jusqu’à 24 × 2,5" · 368,64 To' },
      { label: 'PCIe', value: 'Jusqu’à 4 × Gen5' },
    ],
    badges: ['2U bi-socket', '8 To DDR5 max', 'Jusqu’à 24 × 2,5"', '4 × PCIe Gen5', 'GPU double largeur'],
    highlights: [
      {
        title: 'Deux Xeon Scalable, jusqu’à 64 cœurs',
        text: '2 × Intel Xeon Scalable 4e génération (jusqu’à 56 cœurs) ou 5e génération (jusqu’à 64 cœurs), Xeon Max ; refroidissement liquide direct en option.',
      },
      {
        title: 'Mémoire et stockage',
        text: '32 slots DDR5 jusqu’à 8 To (4800 ou 5600 MT/s) ; jusqu’à 24 × 2,5" (368,64 To), 12 × 3,5" (240 To), 16 × E3.S Gen5 NVMe et baies arrière 2,5" ou E3.S.',
      },
      {
        title: 'Extension PCIe Gen5 et GPU',
        text: 'Jusqu’à 4 slots PCIe Gen5 (et 8 Gen4 selon configuration), jusqu’à 2 GPU double largeur 350 W ou 6 GPU simple largeur 75 W.',
      },
      {
        title: 'Gestion et sécurité',
        text: 'iDRAC9, API RESTful Redfish, OpenManage Enterprise ; TPM 2.0, Secure Boot, Silicon Root of Trust.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value:
              'Jusqu’à 2 × Intel Xeon Scalable 4e gen. (56 cœurs max) ou Xeon Max, ou 5e gen. (64 cœurs max) ; jusqu’à 350 W ; Intel QuickAssist en option',
          },
          {
            label: 'Mémoire',
            value:
              '32 slots DDR5 RDIMM ; 8 To max ; jusqu’à 4800 MT/s (4e gén.) ou 5600 MT/s (5e gén.) en 1 DIMM/canal',
          },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies avant',
            value:
              'Jusqu’à 12 × 3,5" SAS/SATA (240 To), 8 / 16 / 24 × 2,5" SAS/SATA/NVMe (368,64 To max), 16 × EDSFF E3.S Gen5 NVMe (122,88 To)',
          },
          { label: 'Baies arrière', value: 'Jusqu’à 2 × 2,5", 4 × 2,5" ou 4 × EDSFF E3.S Gen5 NVMe' },
          {
            label: 'Contrôleurs',
            value:
              'PERC H965i, H755, H755N, H355, H965e ; HBA355i, H355e, HBA465i ; RAID logiciel S160 ; amorçage BOSS-N1 (2 × M.2 NVMe) ou USB',
          },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          { label: 'PCIe', value: 'Jusqu’à 4 slots PCIe Gen5 et 8 slots PCIe Gen4 (selon configuration)' },
          { label: 'Accélérateurs', value: 'Jusqu’à 2 GPU double largeur 350 W ou 6 GPU simple largeur 75 W' },
          { label: 'Réseau', value: 'Cartes OCP 3.0 et PCIe : 1 / 10 / 25 / 100 GbE selon configuration' },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          { label: 'Alimentation', value: 'Deux blocs d’alimentation redondants CA ou CC (selon configuration)' },
          { label: 'Refroidissement', value: 'Refroidissement à air ; liquide direct (DLC) en option' },
          { label: 'Format', value: '2U rack, 2 sockets' },
        ],
      },
      { title: 'Gestion & sécurité', rows: dellMgmt('Bezel de sécurité en option') },
    ],
    datasheet: `${DT}poweredge-r760-spec-sheet.pdf`,
    datasheetLabel: 'Fiche technique Dell PowerEdge R760 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'dell-poweredge-t360',
    brand: 'Dell',
    brandId: 'dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    model: 'PowerEdge T360',
    name: 'Dell PowerEdge T360',
    positioning: 'Tour 4,5U · 1 socket',
    tagline: 'Le serveur tour pour les PME et les sites sans baie informatique.',
    summary:
      "Serveur tour 4,5U mono-socket pour les PME, agences et sites distants : Intel Xeon 6300 (jusqu'à 12 cœurs) ou E-2400, 4 slots DDR5 (128 Go max), jusqu'à 8 disques 3,5 pouces (128 To) ou 8 disques 2,5 pouces, alimentation redondante hot-swap en option et iDRAC9.",
    stage: 'pearl',
    images: [
      {
        src: `${BASE}poweredge-t360-1.webp`,
        alt: 'Dell PowerEdge T360 en vue trois quarts, serveur tour avec bezel',
        label: 'Vue trois quarts',
      },
      {
        src: `${BASE}poweredge-t360-2.webp`,
        alt: 'Dell PowerEdge T360 de face, baies de disques et logo Dell',
        label: 'Face avant',
      },
    ],
    keySpecs: [
      { label: 'Format', value: 'Tour 4,5U · 1 socket' },
      { label: 'Mémoire', value: '4 × DDR5 · 128 Go max' },
      { label: 'Stockage', value: '8 × 3,5" · 128 To max' },
      { label: 'Alimentation', value: 'Redondante hot-swap (option)' },
    ],
    badges: ['Tour 4,5U', 'Xeon 6300 / E-2400', '128 Go DDR5 max', 'Jusqu’à 8 × 3,5"', 'iDRAC9'],
    highlights: [
      {
        title: 'Format tour, sans baie',
        text: 'Châssis tour 4,5U de 382,5 mm de haut et 175 mm de large (579,72 mm de profondeur avec bezel) : à poser au bureau ou dans un local technique.',
      },
      {
        title: 'Calcul Xeon 6300 / E-2400',
        text: 'Un processeur Intel Xeon 6300 (jusqu’à 12 cœurs) ou Xeon E-2400 (8 cœurs) ou Pentium G7400, et 4 slots DDR5 ECC UDIMM jusqu’à 128 Go à 4400 MT/s.',
      },
      {
        title: 'Stockage et redondance',
        text: 'Jusqu’à 8 × 3,5" SAS/SATA (128 To) ou 8 × 2,5" ; PERC H355 / H755 ou HBA355i ; alimentation 450 W Platinum câblée ou 600 W Platinum / 700 W Titanium redondante hot-swap.',
      },
      {
        title: 'Extension et gestion',
        text: '4 slots PCIe (1 ×16 Gen5, 2 ×8 Gen4, 1 ×1 Gen4), 1 GPU 60 W simple largeur, 2 × 1 GbE et gestion iDRAC9.',
      },
    ],
    specs: [
      {
        title: 'Processeur & mémoire',
        rows: [
          {
            label: 'Processeur',
            value: '1 × Intel Xeon 6300 (jusqu’à 12 cœurs) ou Xeon E-2400 (jusqu’à 8 cœurs) ou Pentium G7400 / G7400T (2 cœurs)',
          },
          { label: 'Mémoire', value: '4 slots DDR5 ECC UDIMM, jusqu’à 128 Go, 4400 MT/s max' },
        ],
      },
      {
        title: 'Stockage & RAID',
        rows: [
          {
            label: 'Baies avant',
            value: 'Jusqu’à 4 × 3,5" SATA (64 To), 8 × 3,5" SAS/SATA (128 To) ou 8 × 2,5" SAS/SATA avec adaptateur (61,44 To)',
          },
          { label: 'Contrôleurs', value: 'PERC H355, PERC H755, HBA355i (adaptateurs) ; RAID logiciel S160 ; HBA355e externe' },
          { label: 'Amorçage', value: 'BOSS-N1 (2 × M.2 NVMe en RAID matériel) ou USB' },
        ],
      },
      {
        title: 'Extension & réseau',
        rows: [
          { label: 'PCIe', value: '4 slots : 1 ×8 Gen4 pleine hauteur, 1 ×16 Gen5, 1 ×1 Gen4, 1 ×8 Gen4' },
          { label: 'Réseau', value: '2 × 1 GbE LOM ; port iDRAC dédié' },
          { label: 'GPU', value: '1 GPU 60 W simple largeur en option' },
        ],
      },
      {
        title: 'Alimentation & châssis',
        rows: [
          {
            label: 'Alimentation',
            value:
              '450 W Platinum 100–240 V CA câblée ; 600 W Platinum (100–240 V CA / 240 V CC) ou 700 W Titanium (200–240 V CA / 240 V CC) hot-swap redondante en option',
          },
          { label: 'Ventilateurs', value: '1 ventilateur Standard + 1 ventilateur High Performance en option' },
          { label: 'Dimensions', value: '382,5 × 175 × 579,72 mm avec bezel (H × L × P)' },
        ],
      },
      { title: 'Gestion & sécurité', rows: dellMgmt('Bezel de sécurité ou filtre anti-poussière en option') },
    ],
    datasheet: `${DT}poweredge-t360-spec-sheet.pdf`,
    datasheetLabel: 'Fiche technique Dell PowerEdge T360 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
];
