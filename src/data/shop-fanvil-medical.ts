import type { ShopProduct } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Fanvil Medical Solution — appel infirmière & interphonie de soins         */
/*  Sources : pages produit et page solution officielles Fanvil.              */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/fanvil/';
const SOURCE = 'https://fanvil.com/solution/MedicalSolution.html';
const SOURCE_LABEL = 'fanvil.com — Medical Solution';

export const FANVIL_MEDICAL_PRODUCTS: ShopProduct[] = [
  {
    slug: 'fanvil-a320i',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'A320i',
    name: 'Fanvil A320i',
    positioning: 'Console infirmière · IP / SIP',
    tagline: 'La console de poste infirmier pour les appels de soins et l’interphonie.',
    summary:
      "Console infirmière IP/SIP pensée pour les maisons de retraite, cliniques et résidences assistées : caméra orientable et micro col-de-cygne pour des échanges audio/vidéo bidirectionnels avec l’intercom de chevet ou le portier, et fonction de diffusion intégrée pour les annonces d’urgence, le paging de zone ou d’un appareil.",
    stage: 'slate',
    images: [
      { src: `${BASE}fanvil-a320i-1.webp`, alt: 'Console infirmière Fanvil A320i avec combiné et micro col-de-cygne', label: 'Face avant' },
      { src: `${BASE}fanvil-a320i-2.webp`, alt: 'Console infirmière Fanvil A320i sous un autre angle', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Console infirmière' },
      { label: 'Protocole', value: 'IP / SIP' },
      { label: 'Audio / vidéo', value: 'Bidirectionnel' },
      { label: 'Autonomie', value: 'Jusqu’à 100 appareils' },
    ],
    badges: ['Console infirmière', 'Caméra orientable', 'Micro col-de-cygne', 'Firmware santé dédié'],
    highlights: [
      {
        title: 'Audio/vidéo avec le chevet ou le portier',
        text: 'La caméra orientable et le micro col-de-cygne permettent une communication audio et vidéo bidirectionnelle avec l’intercom de chevet ou le portier.',
      },
      {
        title: 'Diffusion et paging intégrés',
        text: 'Annonces d’urgence, paging de zone ou diffusion vers un appareil unique depuis la console.',
      },
      {
        title: 'Jusqu’à 100 appareils en autonome',
        text: 'Le firmware santé dédié prend en charge jusqu’à 100 appareils en mode autonome et intègre la série Y501, les enceintes IP et les portiers.',
      },
    ],
    specs: [
      {
        title: 'Fonctions principales',
        rows: [
          { label: 'Usage', value: 'Maisons de retraite, cliniques, résidences assistées, appels de soins et d’urgence' },
          { label: 'Communication', value: 'Audio/vidéo bidirectionnel avec intercom de chevet ou portier' },
          { label: 'Diffusion', value: 'Annonces d’urgence, paging de zone ou paging d’un appareil' },
          { label: 'Mode autonome', value: 'Jusqu’à 100 appareils pris en charge' },
        ],
      },
      {
        title: 'Écosystème',
        rows: [
          { label: 'Compatibilité', value: 'Série Y501/Y501-Y, enceintes IP, portiers et affichage de couloir CMD-01' },
          { label: 'Protocole', value: 'IP et SIP' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/nu/20250108/9394.html',
    datasheetLabel: 'Page produit officielle Fanvil A320i',
    source: 'https://www.fanvil.com/products/p5/nu/20250108/9394.html',
    sourceLabel: 'fanvil.com — A320i Nurse Console Phone',
  },
  {
    slug: 'fanvil-y501',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'Y501 / Y501-Y',
    name: 'Fanvil Y501 / Y501-Y',
    positioning: 'Intercom santé SIP · chambre',
    tagline: 'L’intercom SIP de chevet pour les appels d’urgence, la sécurité et la diffusion.',
    summary:
      "Intercom SIP de la série Y501/Y501-Y, conçu pour les chambres, les maisons de retraite et les soins à domicile : communication d’urgence, protection, diffusion, audio HD, 2 comptes SIP, touches DSS détachables et étanchéité IP54. La version Y501W-Y / Y501W-Y-E ajoute un Wi-Fi 2,4 et 5 GHz intégré.",
    stage: 'slate',
    images: [
      { src: `${BASE}fanvil-y501-1.webp`, alt: 'Intercom santé Fanvil Y501/Y501-Y et son combiné de chevet', label: 'Intercom & combiné' },
      { src: `${BASE}fanvil-y501-2.webp`, alt: 'Intercom santé Fanvil Y501/Y501-Y en vue trois quarts', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Intercom de chevet' },
      { label: 'Lignes SIP', value: '2 comptes' },
      { label: 'Protection', value: 'IP54' },
      { label: 'Boutons', value: 'Jusqu’à 10 sans fil' },
    ],
    badges: ['Audio HD', '2 comptes SIP', 'IP54', 'Wi-Fi 2,4 / 5 GHz (Y501W-Y)'],
    highlights: [
      {
        title: 'Appels d’urgence et types d’appels multiples',
        text: 'L’intercom de chevet se connecte à la console infirmière et prend en charge plusieurs types d’appels.',
      },
      {
        title: 'Boutons sans fil et déclencheur filaire',
        text: 'Compatible avec jusqu’à 10 boutons sans fil et un bouton d’urgence filaire pour les chambres et salles de bain.',
      },
      {
        title: 'Voyant de couloir et diffusion',
        text: 'S’intègre aux voyants de couloir CL-01 et assure la diffusion ainsi que la protection des résidents.',
      },
      {
        title: 'Deux modes d’installation',
        text: 'Montage encastré dans un boîtier standard 86 ou montage mural, selon la configuration de la chambre.',
      },
    ],
    specs: [
      {
        title: 'Fonctions principales',
        rows: [
          { label: 'Usage', value: 'Chambres, maisons de retraite, soins à domicile, interphonie et appels d’urgence' },
          { label: 'Comptes SIP', value: '2' },
          { label: 'Audio', value: 'Audio HD ; diffusion et interphonie' },
          { label: 'Touches', value: 'Touches DSS détachables' },
          { label: 'Boutons associés', value: 'Jusqu’à 10 boutons sans fil + 1 bouton d’urgence filaire' },
        ],
      },
      {
        title: 'Installation & environnement',
        rows: [
          { label: 'Protection', value: 'IP54 (anti-poussière et anti-éclaboussures)' },
          { label: 'Wi-Fi', value: '2,4 GHz et 5 GHz intégré sur Y501W-Y / Y501W-Y-E' },
          { label: 'Montage', value: 'Encastrement boîtier standard 86 ou montage mural' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/sip%20duijiang2/20230928/8575.html',
    datasheetLabel: 'Page produit officielle Fanvil Y501/Y501-Y',
    source: 'https://www.fanvil.com/products/p5/sip%20duijiang2/20230928/8575.html',
    sourceLabel: 'fanvil.com — Y501-Y Series SIP Healthcare Intercom',
  },
  {
    slug: 'fanvil-x305',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'X305',
    name: 'Fanvil X305',
    positioning: 'Poste IP gros boutons · 3,5"',
    tagline: 'Le poste IP à gros boutons pensé pour les seniors et les soins.',
    summary:
      "Poste IP à gros boutons pour maisons de retraite et hôpitaux : écran couleur 3,5 pouces, 2 lignes SIP, alimentation PoE, Wi-Fi 2,4 et 5 GHz intégré et prise en charge des boutons d’urgence sans fil 433 MHz. Il propose 4 touches personnalisables, un bouton HELP et des touches en braille.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-x305-1.webp`, alt: 'Poste IP Fanvil X305 à gros boutons et écran couleur 3,5 pouces', label: 'Face avant' },
      { src: `${BASE}fanvil-x305-2.webp`, alt: 'Poste IP Fanvil X305 en vue trois quarts', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Écran', value: '3,5" couleur' },
      { label: 'Lignes SIP', value: '2' },
      { label: 'Alimentation', value: 'PoE' },
      { label: 'Sans fil', value: 'Wi-Fi 2,4 / 5 GHz' },
    ],
    badges: ['Gros boutons', 'Écran 3,5"', 'Bouton HELP', 'Touches braille'],
    highlights: [
      {
        title: 'Gros boutons et bouton HELP',
        text: '4 touches personnalisables pour les contacts fréquents, un bouton HELP dédié et des touches en braille pour l’accessibilité.',
      },
      {
        title: 'Boutons d’urgence sans fil 433 MHz',
        text: 'Prend en charge jusqu’à 10 boutons sans fil KT10 associés au poste.',
      },
      {
        title: 'Écran couleur et connectivité',
        text: 'Écran couleur 3,5 pouces, 2 lignes SIP, PoE et Wi-Fi bi-bande 2,4 / 5 GHz intégré.',
      },
    ],
    specs: [
      {
        title: 'Fonctions principales',
        rows: [
          { label: 'Usage', value: 'Maisons de retraite, hôpitaux, chambres et accueil des seniors' },
          { label: 'Écran', value: '3,5 pouces couleur' },
          { label: 'Lignes SIP', value: '2' },
          { label: 'Touches', value: '4 touches personnalisables, bouton HELP, touches en braille' },
          { label: 'Boutons sans fil', value: 'Jusqu’à 10 boutons KT10 (433 MHz)' },
        ],
      },
      {
        title: 'Connectivité & alimentation',
        rows: [
          { label: 'Alimentation', value: 'PoE' },
          { label: 'Wi-Fi', value: '2,4 GHz et 5 GHz intégré' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p1/x/20231122/8663.html',
    datasheetLabel: 'Page produit officielle Fanvil X305',
    source: 'https://www.fanvil.com/products/p1/x/20231122/8663.html',
    sourceLabel: 'fanvil.com — X305 Big Button IP Phone',
  },
  {
    slug: 'fanvil-cl01',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'CL-01',
    name: 'Fanvil CL-01',
    positioning: 'Voyant de couloir · RS485',
    tagline: 'Le voyant de porte de chambre qui signale les appels par couleur.',
    summary:
      "Voyant de couloir médical tricolore Fanvil CL-01 : installé à l’entrée des chambres, il communique en RS485 avec les intercoms Y501/Y501-Y et affiche trois couleurs (rouge, vert, bleu) pour indiquer les niveaux d’appel et faciliter le travail des équipes soignantes.",
    stage: 'slate',
    images: [
      { src: `${BASE}fanvil-cl01-1.webp`, alt: 'Voyant de couloir Fanvil CL-01 blanc posé sur son support', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-cl01-2.webp`, alt: 'Voyant de couloir Fanvil CL-01 sous un autre angle', label: 'Vue de détail' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Voyant de couloir' },
      { label: 'Couleurs', value: 'Rouge · vert · bleu' },
      { label: 'Liaison', value: 'RS485' },
      { label: 'Dimensions', value: '78 × 86 × 46 mm' },
    ],
    badges: ['3 couleurs LED', 'RS485', 'Compatible Y501', 'Boîtier 86 ou mural'],
    highlights: [
      {
        title: 'Signalisation par couleur',
        text: 'Trois couleurs — rouge, vert et bleu — pour indiquer précisément les niveaux d’appel à l’entrée de la chambre.',
      },
      {
        title: 'Piloté par l’intercom Y501',
        text: 'Communique en RS485 avec les intercoms Y501/Y501-Y et se raccorde par connecteur 4 points (pas 2,0 mm).',
      },
      {
        title: 'Installation simple',
        text: 'Montage sur boîtier standard 86 ou mural ; alimentation 12 V DC.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Modèle', value: 'CL-01' },
          { label: 'Compatibilité', value: 'Intercoms Y501/Y501-Y' },
          { label: 'Couleurs LED', value: 'Rouge, vert, bleu' },
          { label: 'Alimentation', value: '12 V DC' },
          { label: 'Communication', value: 'RS485' },
          { label: 'Connexion', value: '4 broches, pas 2,0 mm' },
          { label: 'Dimensions', value: '78 × 86 × 46 mm' },
          { label: 'Matériau / coloris', value: 'ABS, blanc' },
          { label: 'Installation', value: 'Boîtier type 86 ou mural' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/peijian/20240516/8840.html',
    datasheetLabel: 'Page produit officielle Fanvil CL-01',
    source: 'https://www.fanvil.com/products/peijian/20240516/8840.html',
    sourceLabel: 'fanvil.com — CL-01 Corridor Light',
  },
  {
    slug: 'fanvil-cmd01',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'CMD-01',
    name: 'Fanvil CMD-01',
    positioning: 'Affichage de couloir LED · double face',
    tagline: 'L’affichage LED double face pour les appels de chambre en couloir.',
    summary:
      "Affichage LED double face pour couloirs de maisons de retraite, résidences assistées et cliniques : il se connecte à la console maître A320i par le réseau local et affiche les informations en temps réel, en texte rouge, vert ou jaune, avec jusqu’à 30 messages priorisés.",
    stage: 'slate',
    images: [
      { src: `${BASE}fanvil-cmd01-1.webp`, alt: 'Affichage de couloir LED Fanvil CMD-01 affichant Room101-2', label: 'Affichage LED' },
      { src: `${BASE}fanvil-cmd01-2.webp`, alt: 'Affichage de couloir Fanvil CMD-01 sous un autre angle', label: 'Vue de détail' },
    ],
    keySpecs: [
      { label: 'Affichage', value: 'LED 128 × 32 points' },
      { label: 'Couleurs', value: 'Rouge · vert · jaune' },
      { label: 'Liaison', value: 'Réseau local (RJ45)' },
      { label: 'Format', value: '668 × 113 × 212 mm' },
    ],
    badges: ['Double face', '128 × 32 points', '3 couleurs', 'Suspension plafond'],
    highlights: [
      {
        title: 'Informations en temps réel',
        text: 'Se connecte à la console maître A320i via le réseau local pour des mises à jour d’affichage immédiates.',
      },
      {
        title: 'Jusqu’à 30 messages priorisés',
        text: 'Affiche les appels en texte rouge, vert ou jaune, avec défilement, support multilingue et texte personnalisable.',
      },
      {
        title: 'Conçu pour les couloirs',
        text: 'Boîtier en alliage d’aluminium, suspension au plafond, utilisation à l’intérieur de -20 °C à 50 °C.',
      },
    ],
    specs: [
      {
        title: 'Affichage & réseau',
        rows: [
          { label: 'Type', value: 'Affichage LED à matrice de points, double face' },
          { label: 'Résolution', value: '128 × 32 points' },
          { label: 'Couleurs', value: 'Texte rouge, vert et jaune' },
          { label: 'Mode', value: 'Défilement ; jusqu’à 30 messages priorisés' },
          { label: 'Interface réseau', value: 'Port Ethernet RJ45' },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Alimentation', value: '110–220 V AC' },
          { label: 'Matériau', value: 'Alliage d’aluminium' },
          { label: 'Dimensions', value: '668 × 113 × 212 mm' },
          { label: 'Température', value: '-20 °C à 50 °C' },
          { label: 'Installation', value: 'Suspension au plafond, usage intérieur' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/peijian/20250108/9409.html',
    datasheetLabel: 'Page produit officielle Fanvil CMD-01',
    source: 'https://www.fanvil.com/products/peijian/20250108/9409.html',
    sourceLabel: 'fanvil.com — CMD-01 Corridor Display',
  },
  {
    slug: 'fanvil-kt10-kt20',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'KT10 / KT20',
    name: 'Fanvil KT10 / KT20',
    positioning: 'Boutons sans fil · sans pile',
    tagline: 'Les boutons sans fil à récupération d’énergie, sans pile à remplacer.',
    summary:
      "Boutons sans fil à rappel (rebound) KT10 et KT20 : ils utilisent une technologie brevetée de récupération d’énergie cinétique, sans pile, pour une taille très compacte. Ils s’associent aux intercoms Y501/Y501-Y et au poste X305 pour le contrôle des équipements et les appels d’assistance.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-kt10-kt20-1.webp`, alt: 'Bouton sans fil Fanvil KT10/KT20 rond et blanc', label: 'Bouton sans fil' },
      { src: `${BASE}fanvil-kt10-kt20-2.webp`, alt: 'Bouton sans fil Fanvil KT10/KT20 sous un autre angle', label: 'Vue de détail' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Bouton d’assistance' },
      { label: 'Énergie', value: 'Cinétique, sans pile' },
      { label: 'Portée', value: '6 à 25 m en intérieur' },
      { label: 'Appairage', value: 'Y501 · X305' },
    ],
    badges: ['Sans pile', 'Énergie cinétique', 'Ultra compact', 'Jusqu’à 10 par poste'],
    highlights: [
      {
        title: 'Sans pile, sans entretien',
        text: 'Technologie brevetée de récupération d’énergie cinétique : le bouton fonctionne sans batterie et reste très compact.',
      },
      {
        title: 'Portée intérieure 6 à 25 m',
        text: 'La portée dépend de l’environnement (obstacles, interférences) ; un bouton se pose près du lit ou dans la chambre.',
      },
      {
        title: 'Appairage avec Y501 et X305',
        text: 'S’associe aux intercoms Y501/Y501-Y et au poste X305 ; jusqu’à 10 boutons sans fil par intercom et par poste.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Bouton sans fil à rappel (rebound), récupération d’énergie cinétique' },
          { label: 'Alimentation', value: 'Sans pile' },
          { label: 'Portée', value: '6 à 25 m en intérieur selon l’environnement' },
          { label: 'Compatibilité', value: 'Fanvil Y501/Y501-Y et X305' },
          { label: 'Nombre par hôte', value: 'Jusqu’à 10 boutons sans fil' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/peijian/20231018/8607.html',
    datasheetLabel: 'Page produit officielle Fanvil KT10 / KT20',
    source: 'https://www.fanvil.com/products/peijian/20231018/8607.html',
    sourceLabel: 'fanvil.com — KT10 & KT20 Wireless Buttons',
  },
  {
    slug: 'fanvil-kt30',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'KT30',
    name: 'Fanvil KT30',
    positioning: 'Bouton d’urgence sans fil · IP65',
    tagline: 'Le bouton d’urgence sans fil pour les salles de bain.',
    summary:
      "Bouton d’urgence sans fil Fanvil KT30, prévu pour un montage mural dans les salles de bain : il utilise la fréquence 433 MHz pour une transmission fiable et permet de tirer la sonnette d’urgence en cas de besoin. Certification IP65 contre l’eau et la poussière.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-kt30-1.webp`, alt: 'Bouton d’urgence sans fil Fanvil KT30 avec tirette rouge', label: 'Bouton & tirette' },
      { src: `${BASE}fanvil-kt30-2.webp`, alt: 'Bouton d’urgence Fanvil KT30 sous un autre angle', label: 'Vue de détail' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Bouton d’urgence' },
      { label: 'Fréquence', value: '433 MHz' },
      { label: 'Protection', value: 'IP65' },
      { label: 'Montage', value: 'Mural · salle de bain' },
    ],
    badges: ['Sans fil 433 MHz', 'IP65', 'Tirette d’urgence', 'Usage salle de bain'],
    highlights: [
      {
        title: 'Étanche et anti-poussière',
        text: 'Indice de protection IP65 : adapté aux environnements humides comme les salles de bain.',
      },
      {
        title: 'Tirette d’urgence en salle de bain',
        text: 'Bouton à tirette pour déclencher un appel d’urgence depuis le mur.',
      },
      {
        title: 'Fréquence 433 MHz',
        text: 'Transmission sans fil 433 MHz vers l’intercom santé ou le poste X305 compatible.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Bouton d’urgence sans fil à tirette, montage mural' },
          { label: 'Fréquence', value: '433 MHz' },
          { label: 'Protection', value: 'IP65' },
          { label: 'Usage', value: 'Salles de bain et pièces humides' },
          { label: 'Compatibilité', value: 'Intercom santé Fanvil et poste X305' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/peijian/20231228/8672.html',
    datasheetLabel: 'Page produit officielle Fanvil KT30',
    source: 'https://www.fanvil.com/products/peijian/20231228/8672.html',
    sourceLabel: 'fanvil.com — KT30 Wireless Button',
  },
  {
    slug: 'fanvil-kt31',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-medical',
    category: 'Solution métier',
    model: 'KT31',
    name: 'Fanvil KT31',
    positioning: 'Bouton d’urgence filaire · IP44',
    tagline: 'Le bouton d’urgence filaire à tirette de 2 mètres.',
    summary:
      "Bouton d’urgence filaire Fanvil KT31, à montage mural dans les salles de bain : tirette de 2 mètres, indice de protection IP44 et raccordement filaire vers l’intercom santé ou le poste X305 compatible.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-kt31-1.webp`, alt: 'Bouton d’urgence filaire Fanvil KT31 avec tirette rouge', label: 'Bouton & tirette' },
      { src: `${BASE}fanvil-kt31-2.webp`, alt: 'Bouton d’urgence filaire Fanvil KT31 sous un autre angle', label: 'Vue de détail' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Bouton d’urgence' },
      { label: 'Liaison', value: 'Filaire' },
      { label: 'Tirette', value: '2 mètres' },
      { label: 'Protection', value: 'IP44' },
    ],
    badges: ['Filaire', 'Tirette 2 m', 'IP44', 'Montage mural'],
    highlights: [
      {
        title: 'Tirette de 2 mètres',
        text: 'Un câble de 2 mètres permet d’atteindre le bouton d’urgence facilement, même en position basse.',
      },
      {
        title: 'Protection IP44',
        text: 'Conçu pour les pièces humides comme les salles de bain.',
      },
      {
        title: 'Liaison filaire',
        text: 'Raccordement filaire vers l’intercom santé ou le poste X305 compatible.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Bouton d’urgence filaire mural à tirette' },
          { label: 'Longueur de tirette', value: '2 m' },
          { label: 'Protection', value: 'IP44' },
          { label: 'Usage', value: 'Salles de bain et pièces humides' },
          { label: 'Compatibilité', value: 'Intercom santé Fanvil et poste X305' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/peijian/20240904/9096.html',
    datasheetLabel: 'Page produit officielle Fanvil KT31',
    source: 'https://www.fanvil.com/products/peijian/20240904/9096.html',
    sourceLabel: 'fanvil.com — KT31 Emergency Button',
  },
];

export { SOURCE as FANVIL_MEDICAL_SOURCE, SOURCE_LABEL as FANVIL_MEDICAL_SOURCE_LABEL };
