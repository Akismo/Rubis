import type { ShopProduct } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Fanvil Educational Solution — interphonie, diffusion et sécurité campus   */
/*  Sources : pages produit et page solution officielles Fanvil.              */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/fanvil/';
const SOL = 'https://www.fanvil.com/solution/Educational.html';

export const FANVIL_EDUCATION_PRODUCTS: ShopProduct[] = [
  {
    slug: 'fanvil-i16v',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'i16V',
    name: 'Fanvil i16V',
    positioning: 'Intercom vidéo SIP · parking',
    tagline: 'Le terminal d’intercom vidéo pour les entrées et sorties de parking.',
    summary:
      "Terminal d’intercom vidéo SIP installé aux entrées et sorties de parking : il permet de voir et d’entendre la personne qui demande de l’aide, et s’intègre au système de communication du site (PBX IP, poste de contrôle, autres intercoms).",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-i16v-1.webp`, alt: 'Terminal d’intercom vidéo SIP Fanvil i16V', label: 'Face avant' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Intercom vidéo' },
      { label: 'Protocole', value: 'SIP' },
      { label: 'Usage', value: 'Parking · entrée' },
      { label: 'Appel', value: 'Audio / vidéo' },
    ],
    badges: ['Intercom vidéo SIP', 'Parking & entrées', 'Appel d’assistance'],
    highlights: [
      {
        title: 'Voir et entendre l’appelant',
        text: 'Aux barrières d’entrée et de sortie de parking, l’intercom permet de voir et d’entendre la personne qui demande de l’aide.',
      },
      {
        title: 'Intégré au système du site',
        text: 'Se raccorde au réseau SIP de l’établissement et remonte les appels vers le poste de contrôle ou l’intercom de sécurité.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Terminal d’intercom vidéo' },
          { label: 'Protocole', value: 'SIP' },
          { label: 'Usage', value: 'Entrée et sortie de parking, zones d’accueil extérieures' },
          { label: 'Fonction', value: 'Appel d’assistance avec audio et vidéo bidirectionnels' },
        ],
      },
    ],
    datasheet: SOL,
    datasheetLabel: 'Page solution officielle Fanvil — Educational Solution',
    source: SOL,
    sourceLabel: 'fanvil.com — Educational Solution',
  },
  {
    slug: 'fanvil-pa2s',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'PA2S',
    name: 'Fanvil PA2S',
    positioning: 'Passerelle de paging SIP',
    tagline: 'La passerelle SIP qui relie haut-parleurs, intercoms et systèmes de diffusion.',
    summary:
      "Passerelle de paging SIP Fanvil PA2S : elle utilise les protocoles standards IP/RTP/RTSP pour le transport média et réunit en un seul boîtier les fonctions de diffusion, d’enregistrement, d’intercom et de sécurité. Le raccordement d’appareils externes permet l’intercom audio/vidéo, la diffusion et les déclenchements de sécurité.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-pa2s-1.webp`, alt: 'Passerelle de paging SIP Fanvil PA2S, face avant avec connecteurs', label: 'Face avant' },
      { src: `${BASE}fanvil-pa2s-2.webp`, alt: 'Passerelle Fanvil PA2S sous un autre angle', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Passerelle de paging SIP' },
      { label: 'Média', value: 'IP / RTP / RTSP' },
      { label: 'Fonctions', value: 'Diffusion · intercom' },
      { label: 'Format', value: 'Compact · intégration' },
    ],
    badges: ['Passerelle SIP', 'Diffusion & intercom', 'Enregistrement', 'Format compact'],
    highlights: [
      {
        title: 'Diffusion, intercom et sécurité',
        text: 'Réunit diffusion, enregistrement, intercom et sécurité dans une seule interface, avec raccordement d’appareils externes.',
      },
      {
        title: 'Protocoles standards',
        text: 'Transport média en IP/RTP/RTSP pour s’intégrer aux architectures de sonorisation et d’interphonie existantes.',
      },
      {
        title: 'Compacte pour l’intégration',
        text: 'Son format réduit la destine aux applications intégrées et aux déploiements sur mesure.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Passerelle de paging SIP' },
          { label: 'Protocoles média', value: 'IP / RTP / RTSP' },
          { label: 'Fonctions', value: 'Diffusion, enregistrement, intercom, sécurité' },
          { label: 'Intégration', value: 'Raccordement d’appareils externes (audio, vidéo, déclencheurs)' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/wulianwangwangguan_1/20210921/5035.html',
    datasheetLabel: 'Page produit officielle Fanvil PA2S',
    source: 'https://www.fanvil.com/products/p5/wulianwangwangguan_1/20210921/5035.html',
    sourceLabel: 'fanvil.com — PA2S SIP Paging Gateway',
  },
  {
    slug: 'fanvil-a212',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'A212',
    name: 'Fanvil A212',
    positioning: 'Enceinte murale IP',
    tagline: 'L’enceinte murale IP pour la diffusion quotidienne et les annonces d’urgence.',
    summary:
      "Enceinte murale IP professionnelle Fanvil A212 : elle fonctionne de manière autonome comme système audio ou s’intègre à des systèmes externes (communication unifiée, vidéosurveillance, diffusion et intercom Fanvil, contrôle d’accès, affichage numérique, alarme incendie) pour une configuration et une exploitation unifiées.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-a212-1.webp`, alt: 'Enceinte murale IP Fanvil A212 noire et blanche', label: 'Enceinte' },
      { src: `${BASE}fanvil-a212-2.webp`, alt: 'Enceinte murale IP Fanvil A212 grise', label: 'Coloris clair' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Enceinte murale IP' },
      { label: 'Mode', value: 'Autonome ou intégré' },
      { label: 'Usage', value: 'Salles de classe · espaces communs' },
      { label: 'Systèmes', value: 'UC · vidéo · alarme' },
    ],
    badges: ['Enceinte IP', 'Diffusion & annonces', 'Intégration multi-systèmes'],
    highlights: [
      {
        title: 'Diffusion en classe et dans les espaces communs',
        text: 'Diffuse les informations de travail quotidiennes ou les notifications d’urgence vers les enseignants et les élèves.',
      },
      {
        title: 'Autonome ou intégrée',
        text: 'Fonctionne seule comme système audio ou avec les systèmes de communication unifiée, vidéosurveillance, contrôle d’accès, affichage numérique et alarme incendie.',
      },
      {
        title: 'Exploitation unifiée',
        text: 'Configuration et pilotage unifiés avec les systèmes tiers raccordés.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Terminal audio IP professionnel, enceinte murale' },
          { label: 'Fonctionnement', value: 'Autonome ou intégré à des systèmes externes' },
          { label: 'Intégrations', value: 'Communication unifiée, vidéosurveillance, diffusion et intercom Fanvil, contrôle d’accès, affichage numérique, alarme incendie' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/sip%20speaker/20240829/9079.html',
    datasheetLabel: 'Page produit officielle Fanvil A212',
    source: 'https://www.fanvil.com/products/p5/sip%20speaker/20240829/9079.html',
    sourceLabel: 'fanvil.com — A212 Wall-mounted Speaker',
  },
  {
    slug: 'fanvil-a12',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'A12',
    name: 'Fanvil A12',
    positioning: 'Intercom audio IP · inox',
    tagline: 'L’intercom audio robuste pour les couloirs et les espaces publics.',
    summary:
      "Intercom audio IP Fanvil A12 : haut-parleur 10 W intégré et chambre de résonance « turbo », double microphone avec réduction de bruit et algorithmes d’amélioration de la voix pour une capture claire même en environnement bruyant. Panneau en acier inoxydable et structure en alliage d’aluminium résistante à la corrosion.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-a12-1.webp`, alt: 'Intercom audio IP Fanvil A12 à façade inox avec bouton d’appel', label: 'Face avant' },
      { src: `${BASE}fanvil-a12-2.webp`, alt: 'Intercom audio Fanvil A12 sous un autre angle', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Intercom audio IP' },
      { label: 'Haut-parleur', value: '10 W intégré' },
      { label: 'Micros', value: 'Double micro · réduction de bruit' },
      { label: 'Structure', value: 'Inox + alliage aluminium' },
    ],
    badges: ['Diffusion & intercom', 'HP 10 W', 'Double micro', 'Anti-corrosion'],
    highlights: [
      {
        title: 'Diffusion et intercom dans les espaces publics',
        text: 'Combine diffusion et intercom pour les informations quotidiennes ou l’assistance d’urgence dans les couloirs et espaces communs.',
      },
      {
        title: 'Audio clair en milieu bruyant',
        text: 'Haut-parleur 10 W, chambre turbo, double microphone à réduction de bruit et amélioration de la voix.',
      },
      {
        title: 'Conçu pour les environnements exigeants',
        text: 'Façade en acier inoxydable et alliage d’aluminium pour une bonne résistance à la corrosion.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Intercom audio IP avec diffusion intégrée' },
          { label: 'Haut-parleur', value: '10 W intégré, chambre de résonance turbo' },
          { label: 'Microphones', value: 'Double microphone, réduction de bruit et amélioration de la voix' },
          { label: 'Matériaux', value: 'Panneau acier inoxydable, structure alliage d’aluminium' },
          { label: 'Usage', value: 'Couloirs, espaces publics, environnements bruyants' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/sip%20duijiang2/20240924/9114.html',
    datasheetLabel: 'Page produit officielle Fanvil A12',
    source: 'https://www.fanvil.com/products/p5/sip%20duijiang2/20240924/9114.html',
    sourceLabel: 'fanvil.com — A12 Audio Intercom',
  },
  {
    slug: 'fanvil-a233',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'A233',
    name: 'Fanvil A233',
    positioning: 'Haut-parleur cornet IP · IP66',
    tagline: 'Le haut-parleur cornet IP étanche pour les espaces extérieurs.',
    summary:
      "Haut-parleur cornet IP professionnel Fanvil A233 : il fonctionne en autonomie ou s’intègre aux systèmes de communication unifiée, vidéosurveillance, diffusion et intercom Fanvil, contrôle d’accès, affichage numérique et alarme incendie. Sa certification IP66 assure une protection contre l’eau et la poussière pour les environnements extérieurs.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-a233-1.webp`, alt: 'Haut-parleur cornet IP Fanvil A233 blanc', label: 'Cornet' },
      { src: `${BASE}fanvil-a233-2.webp`, alt: 'Haut-parleur cornet Fanvil A233 sous un autre angle', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Haut-parleur cornet IP' },
      { label: 'Protection', value: 'IP66' },
      { label: 'Usage', value: 'Extérieur · cour · parking' },
      { label: 'Mode', value: 'Autonome ou intégré' },
    ],
    badges: ['IP66', 'Extérieur', 'Diffusion & annonces', 'Intégration multi-systèmes'],
    highlights: [
      {
        title: 'Prévu pour l’extérieur',
        text: 'Certification IP66 contre l’eau et la poussière : adapté aux cours, terrains de jeux et zones extérieures.',
      },
      {
        title: 'Annonces et diffusion',
        text: 'Diffuse les informations quotidiennes ou les notifications d’urgence vers les espaces extérieurs.',
      },
      {
        title: 'Autonome ou intégré',
        text: 'Fonctionne seul comme système audio ou avec les systèmes de communication unifiée, vidéosurveillance, contrôle d’accès, affichage et alarme incendie.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Terminal audio IP professionnel, haut-parleur cornet' },
          { label: 'Protection', value: 'IP66 (étanche à l’eau et à la poussière)' },
          { label: 'Fonctionnement', value: 'Autonome ou intégré à des systèmes externes' },
          { label: 'Usage', value: 'Extérieurs : cours, terrains, parkings' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/sip%20speaker/20241126/9236.html',
    datasheetLabel: 'Page produit officielle Fanvil A233',
    source: 'https://www.fanvil.com/products/p5/sip%20speaker/20241126/9236.html',
    sourceLabel: 'fanvil.com — A233 Horn Speaker',
  },
  {
    slug: 'fanvil-i67',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'i67',
    name: 'Fanvil i67',
    positioning: 'Portier à reconnaissance faciale · 7"',
    tagline: 'Le portier à reconnaissance faciale pour les portails et les dortoirs.',
    summary:
      "Portier à reconnaissance faciale Fanvil i67 : écran tactile IPS 7 pouces, reconnaissance faciale haute précision avec détection de vivacité (anti-usurpation par photo, vidéo ou masque), communication audio et vidéo avec les postes IP, stations intérieures ou une application mobile, et multiples modes d’ouverture.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-i67-1.webp`, alt: 'Portier à reconnaissance faciale Fanvil i67 avec écran tactile 7 pouces', label: 'Face avant' },
      { src: `${BASE}fanvil-i67-2.webp`, alt: 'Portier Fanvil i67 sous un autre angle', label: 'Vue trois quarts' },
    ],
    keySpecs: [
      { label: 'Écran', value: 'Tactile IPS 7"' },
      { label: 'Accès', value: 'Reconnaissance faciale' },
      { label: 'Sécurité', value: 'Détection de vivacité' },
      { label: 'Échanges', value: 'Audio / vidéo · appli mobile' },
    ],
    badges: ['Écran 7" IPS', 'Reconnaissance faciale', 'Anti-usurpation', 'Multiples ouvertures'],
    highlights: [
      {
        title: 'Reconnaissance faciale sécurisée',
        text: 'Technologie de reconnaissance faciale haute précision avec détection de vivacité contre les images, vidéos et masques.',
      },
      {
        title: 'Audio/vidéo vers postes et mobile',
        text: 'Communication audio et vidéo avec les postes IP, les stations intérieures ou via une application mobile.',
      },
      {
        title: 'Portails, dortoirs et bâtiments',
        text: 'Multiples méthodes d’ouverture pour les campus, résidences et bâtiments de bureaux.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Portier à reconnaissance faciale' },
          { label: 'Écran', value: 'Tactile IPS 7 pouces' },
          { label: 'Reconnaissance', value: 'Reconnaissance faciale haute précision, détection de vivacité (images, vidéos, masques)' },
          { label: 'Communication', value: 'Audio/vidéo avec postes IP, stations intérieures ou application mobile' },
          { label: 'Ouverture', value: 'Multiples modes d’ouverture' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/p5/i6%20series%20high-end%20video%20door%20phone/20240423/8772.html',
    datasheetLabel: 'Page produit officielle Fanvil i67',
    source: 'https://www.fanvil.com/products/p5/i6%20series%20high-end%20video%20door%20phone/20240423/8772.html',
    sourceLabel: 'fanvil.com — i67 Face Recognition Door Phone',
  },
  {
    slug: 'fanvil-broadcast-intercom',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'Broadcast & Intercom',
    name: 'Fanvil Broadcast & Intercom',
    positioning: 'Système de diffusion & intercom IP',
    tagline: 'La plateforme de diffusion, d’intercom et de vidéo pour les campus.',
    summary:
      "Système de diffusion et d’intercom Fanvil : communication IP avec technologie SIP hotspot, il réunit intercom vidéo, communication interne, diffusion publique, communication multipartite, enregistrement en temps réel et vidéosurveillance. Il se connecte aux IPBX tiers, se déploie sans serveur et provisionne automatiquement les terminaux.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-broadcast-intercom-1.webp`, alt: 'Interface du système de diffusion et d’intercom Fanvil', label: 'Interface' },
      { src: `${BASE}fanvil-broadcast-intercom-2.webp`, alt: 'Système de diffusion et d’intercom Fanvil, second écran', label: 'Applications' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Plateforme diffusion & intercom' },
      { label: 'Techno', value: 'IP + SIP hotspot' },
      { label: 'Déploiement', value: 'Sans serveur' },
      { label: 'Fonctions', value: 'Intercom · diffusion · vidéo' },
    ],
    badges: ['Sans serveur', 'SIP hotspot', 'Enregistrement', 'IPBX tiers'],
    highlights: [
      {
        title: 'Intercom, diffusion et vidéo réunis',
        text: 'Intercom vidéo, communication interne, diffusion publique, communication multipartite, enregistrement en temps réel et vidéosurveillance.',
      },
      {
        title: 'Interopérable avec les IPBX tiers',
        text: 'Se connecte aux systèmes IPBX tiers pour améliorer la communication entre systèmes.',
      },
      {
        title: 'Déploiement simple',
        text: 'Déploiement sans serveur et provisionnement automatique des terminaux pour réduire les coûts et la maintenance.',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Système de diffusion et d’intercom IP avec SIP hotspot' },
          { label: 'Fonctions', value: 'Intercom vidéo, communication interne, diffusion publique, communication multipartite, enregistrement en temps réel, vidéosurveillance' },
          { label: 'Interopérabilité', value: 'Connexion aux IPBX tiers' },
          { label: 'Déploiement', value: 'Sans serveur, provisionnement automatique des terminaux' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/products/fdms/20240715/8952.html',
    datasheetLabel: 'Page produit officielle Fanvil — Broadcast and Intercom System',
    source: 'https://www.fanvil.com/products/fdms/20240715/8952.html',
    sourceLabel: 'fanvil.com — Broadcast and Intercom System',
  },
  {
    slug: 'linkvil-w712',
    brand: 'LINKVIL',
    brandId: 'fanvil',
    collection: 'fanvil-education',
    category: 'Solution métier',
    model: 'W712',
    name: 'LINKVIL W712',
    positioning: 'Passerelle RoIP · radios 400–470 MHz',
    tagline: 'La passerelle qui relie les radios analogiques et DMR au réseau SIP.',
    summary:
      "Passerelle RoIP LINKVIL W712 : elle intègre des modules radio UHF 400–470 MHz pour connecter les radios analogiques et DMR II, et communique en SIP avec les équipements de communication du site. Elle prend en charge les codecs large bande G.722 et Opus, la détection d’activité vocale, l’enregistrement des appels et les radios Motorola ou Hytera.",
    stage: 'pearl',
    images: [
      { src: `${BASE}linkvil-w712-1.webp`, alt: 'Passerelle RoIP LINKVIL W712', label: 'Passerelle W712' },
    ],
    keySpecs: [
      { label: 'Rôle', value: 'Passerelle RoIP' },
      { label: 'Radio', value: 'UHF 400–470 MHz' },
      { label: 'Protocole', value: 'SIP' },
      { label: 'Codecs', value: 'G.722 · Opus' },
    ],
    badges: ['Passerelle RoIP', 'Radios analogiques / DMR II', 'SIP', 'Enregistrement'],
    highlights: [
      {
        title: 'Relier les radios au SIP',
        text: 'Modules radio 400–470 MHz pour connecter les radios analogiques et DMR II aux équipements SIP.',
      },
      {
        title: 'Audio HD et enregistrement',
        text: 'Codecs G.722 et Opus, détection d’activité vocale (VAD) et enregistrement des appels.',
      },
      {
        title: 'Compatible avec les grandes marques',
        text: 'Fonctionne avec les radios de marques majeures telles que Motorola et Hytera (selon modèles compatibles).',
      },
    ],
    specs: [
      {
        title: 'Caractéristiques',
        rows: [
          { label: 'Type', value: 'Passerelle RoIP (Radio over IP)' },
          { label: 'Modules radio', value: 'UHF 400–470 MHz, radios analogiques et DMR II' },
          { label: 'Protocole', value: 'SIP' },
          { label: 'Audio', value: 'G.722, Opus, détection d’activité vocale (VAD), audio HD' },
          { label: 'Stockage', value: 'Port USB 2.0 et emplacement carte TF (données, mise à jour hors ligne)' },
          { label: 'Fonctions', value: 'Enregistrement des appels, historique des appels SIP et radio' },
          { label: 'Compatibilité radios', value: 'Motorola, Hytera et autres marques majeures (selon modèles)' },
        ],
      },
    ],
    datasheet: 'https://www.fanvil.com/solution/Educational.html',
    datasheetLabel: 'Page solution officielle Fanvil — Educational Solution',
    source: 'https://fanvil.com/linkvil/info/id/188.html',
    sourceLabel: 'fanvil.com — LINKVIL W712 RoIP Gateway',
  },
];
