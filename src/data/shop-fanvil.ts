import type { ShopProduct } from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Fanvil V Series — téléphones IP                                           */
/*  Source : fiches techniques officielles Fanvil (PDF) et page V Series.     */
/* -------------------------------------------------------------------------- */

const BASE = '/media/produits/fanvil/';
const SOURCE = 'https://fanvil.com/products/p1/v%20series%20ip%20phone/index.html';
const SOURCE_LABEL = 'fanvil.com — V Series IP Phone';
const DS = 'https://www.fanvil.com/upload/files/';

const AUDIO_DSP =
  'AEC pleine duplex, VAD, génération de bruit de confort (CNG), estimation du bruit de fond (BNE), réduction de bruit (NR), contrôle automatique de gain (AGC), masquage de perte de paquets (PLC), jitter buffer adaptatif dynamique';
const DTMF = 'In-band, out-of-band (RFC 2833 / SIP INFO)';
const EHS_LINE =
  'Casques sans fil Poly (via câble APD-80 EHS) et Jabra (via câble Fanvil EHS20) ; sonnerie dans le casque';
const CALL_FUNCTIONS =
  'Garde / reprise, transfert (accompagné ou non), renvoi (toujours / occupé / sans réponse), Ne pas déranger, intercom, hotline, hot desking, réponse automatique, multicasting, plan de numérotation, appel direct IP sans proxy SIP, serveurs SIP primaire et de secours';
const PROVISIONING_BASE = 'Automatique via FTP / TFTP / HTTP / HTTPS, DHCP option 66 ou SIP PnP';
const PROVISIONING_TR069 = `${PROVISIONING_BASE} ; TR-069`;
const COMMON_PHOTO_NOTE = 'Visuels : rendus produit officiels Fanvil.';

export const FANVIL_PRODUCTS: ShopProduct[] = [
  {
    slug: 'fanvil-v60p',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V60P',
    name: 'Fanvil V60P',
    positioning: 'Entrée de gamme',
    tagline: 'Le poste IP essentiel : couleur, voix HD et PoE.',
    summary:
      "Téléphone IP d'entrée de gamme hautes performances : écran couleur 2,4 pouces (320 × 240), 4 lignes SIP, conférence audio 3 voies, voix HD avec Opus, double port Ethernet 10/100 Mbps et alimentation PoE. Un poste sobre, compatible avec les casques sans fil EHS.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v60p-1.webp`, alt: 'Fanvil V60P de face, combiné posé sur son socle', label: 'Face avant' },
      { src: `${BASE}fanvil-v60p-2.webp`, alt: 'Fanvil V60P en vue trois quarts', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v60p-3.webp`, alt: 'Fanvil V60P incliné sur son socle, vu de biais', label: 'Vue de biais' },
      { src: `${BASE}fanvil-v60p-4.webp`, alt: 'Fanvil V60P vu de dos avec son socle de bureau', label: 'Dos & socle' },
      { src: `${BASE}fanvil-v60p-5.webp`, alt: 'Fanvil V60P vu de profil sur son socle', label: 'Profil' },
    ],
    keySpecs: [
      { label: 'Écran', value: '2,4" couleur · 320 × 240' },
      { label: 'Lignes SIP', value: '4' },
      { label: 'Conférence audio', value: '3 voies' },
      { label: 'Réseau', value: '2× 10/100 Mbps · PoE' },
    ],
    badges: ['Écran 2,4" couleur', 'HD Voice · Opus', 'PoE 802.3af', "Jusqu'à 6 touches DSS", 'EHS compatible'],
    highlights: [
      {
        title: 'Écran couleur 2,4 pouces',
        text: "Affichage 320 × 240 pixels et jusqu'à 6 touches DSS programmables, configurables en ligne, BLF ou numéro abrégé.",
      },
      {
        title: 'Voix HD, Opus inclus',
        text: 'Combiné et haut-parleur HD, échantillonnage large bande 16 kHz, codecs G.722 et Opus, annulation d’écho pleine duplex.',
      },
      {
        title: 'PoE et double port 10/100',
        text: "Alimentation par Ethernet IEEE 802.3af ou adaptateur DC 5 V/1 A ; deux ports RJ45 pontés pour raccorder un PC sur le même câble.",
      },
      {
        title: 'Casques sans fil EHS',
        text: 'Compatible casques sans fil Poly (câble APD-80 EHS) et Jabra (câble Fanvil EHS20), avec sonnerie dans le casque.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '2,4 pouces (320 × 240), couleur' },
          { label: 'Lignes SIP', value: '4' },
          { label: 'Conférence audio', value: '3 voies' },
          {
            label: 'Clavier',
            value:
              '27 touches : 3 touches DSS avec témoin LED, 3 touches de fonction (mute, casque, bis), 4 touches logicielles, 2 touches de navigation, 12 touches numériques, 2 touches de volume, 1 touche mains-libres',
          },
          {
            label: 'Touches DSS',
            value: "Jusqu'à 6, programmables en ligne / BLF / numéro abrégé",
          },
          { label: 'Installation', value: 'Socle de bureau fourni ; montage mural en option' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD et haut-parleur HD ; échantillonnage ADC/DAC 16 kHz ; combiné HAC' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 5 V/1 A (100–240 V~, 50/60 Hz)' },
          { label: 'Modes IP', value: 'IPv4 uniquement ; adresse statique ou DHCP' },
          {
            label: 'Sécurité réseau',
            value: '802.1X, VLAN, LLDP, QoS, VPN L2TP, authentification mutuelle HTTPS',
          },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP, TLS 1.3, RTP / RTCP / SRTP, STUN, DHCP, SNTP, FTP / TFTP, HTTP / HTTPS, AES 128 & 256, IEEE 802.3az',
          },
          { label: 'Provisioning', value: PROVISIONING_BASE },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '1 000 entrées ; listes bloquées / autorisées' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: CALL_FUNCTIONS },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Ports', value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), fente de sécurité ×1' },
          { label: 'Consommation', value: '0,34–1,67 W (adaptateur) ; 1,07–2,52 W (PoE)' },
          {
            label: 'Dimensions',
            value:
              '173 × 184,96 × 169,90 mm (socle 40°) ; 173 × 173,93 × 177,96 mm (socle 45°) ; 173 × 91,34 × 215,55 mm (mural)',
          },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20261020/1630zpv2pd.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V60P (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'fanvil-v61g',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V61G',
    name: 'Fanvil V61G',
    positioning: 'Prime Business',
    tagline: 'Gigabit, conférence 6 voies et 12 touches DSS.',
    summary:
      "Téléphone IP Prime Business : écran 2,4 pouces (320 × 240), 4 lignes SIP et conférence audio 6 voies. Doubles ports Gigabit avec PoE, carnet distant XML/LDAP, TR-069 et combiné HAC pour un usage quotidien intensif.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v61g-1.webp`, alt: 'Fanvil V61G de face, combiné posé sur son socle', label: 'Face avant' },
      { src: `${BASE}fanvil-v61g-2.webp`, alt: 'Fanvil V61G en vue trois quarts', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v61g-3.webp`, alt: 'Fanvil V61G incliné sur son socle, vu de biais', label: 'Vue de biais' },
    ],
    keySpecs: [
      { label: 'Écran', value: '2,4" couleur · 320 × 240' },
      { label: 'Lignes SIP', value: '4' },
      { label: 'Conférence audio', value: '6 voies' },
      { label: 'Réseau', value: '2× Gigabit · PoE' },
    ],
    badges: ['Écran 2,4" couleur', 'Conférence 6 voies', '2× Gigabit PoE', "Jusqu'à 12 touches DSS", 'HAC · EHS'],
    highlights: [
      {
        title: 'Conférence jusqu’à 6 voies',
        text: 'Réunissez jusqu’à six interlocuteurs sur le même poste, avec voix HD et codecs large bande G.722 et Opus.',
      },
      {
        title: 'Doubles ports Gigabit PoE',
        text: 'Deux ports RJ45 10/100/1000 Mbps, dont un port PC ponté, et alimentation PoE IEEE 802.3af intégrée.',
      },
      {
        title: '12 touches DSS programmables',
        text: "3 touches DSS avec témoin LED et une touche de page, soit jusqu'à 12 touches configurables en ligne, BLF ou numéro abrégé.",
      },
      {
        title: 'Gestion centralisée TR-069',
        text: 'Provisioning automatique par FTP/TFTP/HTTP/HTTPS, DHCP option 66, SIP PnP ou TR-069, avec IPv6 et OpenVPN.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '2,4 pouces (320 × 240), couleur' },
          { label: 'Lignes SIP', value: '4' },
          { label: 'Conférence audio', value: '6 voies' },
          {
            label: 'Clavier',
            value:
              '35 touches : 3 touches DSS + 1 touche de page (avec LED), 5 touches de fonction (contacts, MWI, mute, casque, bis), 4 touches logicielles, 4 touches de navigation + OK, touche Retour, touche Accueil, 12 touches numériques, 2 touches de volume, 1 touche mains-libres',
          },
          { label: 'Touches DSS', value: "Jusqu'à 12, programmables en ligne / BLF / numéro abrégé" },
          { label: 'Installation', value: 'Socle de bureau fourni ; montage mural en option' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD et haut-parleur HD ; échantillonnage ADC/DAC 16 kHz ; combiné HAC' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.723.1, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100/1000 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 5 V/1 A (100–240 V~, 50/60 Hz)' },
          {
            label: 'Modes IP',
            value: 'IPv4, IPv6, IPv4 & IPv6 ; adresse statique, DHCP ou PPPoE ; 802.1X, VLAN, LLDP, QoS',
          },
          { label: 'VPN & sécurité', value: 'L2TP, OpenVPN, authentification mutuelle HTTPS, SRTP' },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP / TLS, RTP / RTCP / SRTP, STUN, DHCP, IPv6, LLDP, PPPoE, 802.1X, 802.1p/Q, SNTP, FTP / TFTP, HTTP / HTTPS, TR-069, AES 128 & 256',
          },
          { label: 'Provisioning', value: PROVISIONING_TR069 },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '1 000 entrées ; listes bloquées / autorisées' },
          { label: 'Carnet distant', value: 'XML / LDAP' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: `${CALL_FUNCTIONS} ; navigateur XML` },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Ports', value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), fente de sécurité ×1' },
          { label: 'Consommation', value: '1,33–3,00 W (adaptateur) ; 1,90–4,60 W (PoE)' },
          {
            label: 'Dimensions',
            value:
              '191,8 × 164,5 × 174,2 mm (socle 40°) ; 191,8 × 154,5 × 181,9 mm (socle 45°) ; 191,8 × 91,6 × 215,6 mm (mural)',
          },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20250416/11400n4t04.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V61G (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'fanvil-v64',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V64',
    name: 'Fanvil V64',
    positioning: 'Prime Business',
    tagline: 'Écran 3,5", Wi-Fi bi-bande, Bluetooth 4.2 et 12 lignes.',
    summary:
      "Poste IP Prime Business à écran couleur 3,5 pouces (480 × 320) : 12 lignes SIP, conférence 6 voies, Wi-Fi 2,4/5 GHz et Bluetooth 4.2 intégrés, port USB, doubles ports Gigabit PoE et jusqu'à 21 touches DSS.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v64-1.webp`, alt: 'Fanvil V64 de face avec son écran couleur 3,5 pouces', label: 'Face avant' },
      { src: `${BASE}fanvil-v64-2.webp`, alt: 'Fanvil V64 en vue trois quarts sur son socle', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v64-3.webp`, alt: 'Fanvil V64 vu de profil, incliné sur son socle', label: 'Profil & socle' },
    ],
    keySpecs: [
      { label: 'Écran', value: '3,5" couleur · 480 × 320' },
      { label: 'Lignes SIP', value: '12' },
      { label: 'Sans fil', value: 'Wi-Fi 2,4/5 GHz + BT 4.2' },
      { label: 'Réseau', value: '2× Gigabit · PoE' },
    ],
    badges: ['Écran 3,5" couleur', 'Wi-Fi 2,4/5 GHz', 'Bluetooth 4.2', '12 lignes SIP', 'Port USB 2.0'],
    highlights: [
      {
        title: 'Écran 3,5 pouces et 8 touches de ligne',
        text: "Affichage couleur 480 × 320 et 8 touches de ligne avec témoin LED, pour aller jusqu'à 21 touches DSS programmables.",
      },
      {
        title: 'Wi-Fi bi-bande intégré',
        text: '2,4 GHz (802.11b/g/n) et 5 GHz (802.11a/n/ac) intégrés, avec chiffrement WPA/WPA2-PSK et 802.1X EAP.',
      },
      {
        title: 'Bluetooth 4.2 et port USB',
        text: "Connexion d'un casque Bluetooth, appairage d'appareils mobiles et port USB 2.0 type A pour clé USB ou casque filaire.",
      },
      {
        title: '12 lignes et conférence 6 voies',
        text: 'Gérez jusqu’à 12 lignes SIP et des conférences audio à 6 voies, avec doubles ports Gigabit PoE et TR-069.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '3,5 pouces (480 × 320), couleur' },
          { label: 'Lignes SIP', value: '12' },
          { label: 'Conférence audio', value: '6 voies' },
          {
            label: 'Clavier',
            value:
              '39 touches : 4 touches logicielles, 6 touches de fonction (contacts, garde, MWI, mute, casque, bis), 8 touches de ligne avec LED, 4 touches de navigation, OK, Accueil, Retour, 12 touches numériques, 2 touches de volume',
          },
          { label: 'Touches DSS', value: "Jusqu'à 21, programmables en ligne / BLF / numéro abrégé" },
          {
            label: 'Installation',
            value: 'Socle de bureau fourni ; montage mural en option (pièce murale supplémentaire requise)',
          },
        ],
      },
      {
        title: 'Connectivité sans fil & USB',
        rows: [
          { label: 'Wi-Fi intégré', value: '2,4 GHz 802.11b/g/n ; 5 GHz 802.11a/n/ac' },
          { label: 'Sécurité Wi-Fi', value: 'WPA / WPA2-PSK / 802.1X EAP' },
          { label: 'Bluetooth', value: "Bluetooth 4.2 intégré : casque Bluetooth, appairage d'appareils mobiles" },
          { label: 'USB', value: '1 × USB 2.0 type A (clé USB, casque USB)' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD et haut-parleur HD ; échantillonnage ADC/DAC 16 kHz ; HAC' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.723.1, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100/1000 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 5 V/2 A (100–240 V~, 50/60 Hz)' },
          { label: 'Modes IP', value: 'IPv4, IPv6, IPv4 & IPv6 ; adresse statique, DHCP ou PPPoE' },
          { label: 'Sécurité réseau', value: '802.1X, VLAN, LLDP, QoS, VPN L2TP / OpenVPN, authentification mutuelle HTTPS' },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP / TLS, RTP / RTCP / SRTP, STUN, DHCP, IPv6, LLDP, PPPoE, 802.1X, 802.1p/Q, SNTP, FTP / TFTP, HTTP / HTTPS, TR-069, AES 128 & 256',
          },
          { label: 'Provisioning', value: PROVISIONING_TR069 },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '1 000 entrées ; listes bloquées / autorisées' },
          { label: 'Carnet distant', value: 'XML / LDAP, 1 000 entrées' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: `${CALL_FUNCTIONS} ; navigateur XML` },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Ports', value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), USB 2.0 ×1, fente de sécurité ×1' },
          { label: 'Consommation', value: '0,92–5,85 W (adaptateur) ; 1,59–7,29 W (PoE)' },
          { label: 'Dimensions', value: '204 × 202 × 31 mm (sans socle)' },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20241231/161166p066.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V64 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'fanvil-v65',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V65',
    name: 'Fanvil V65',
    positioning: 'Prime Business · Dirigeants',
    tagline: 'Écran 4,3" inclinable, réception vidéo et 45 touches DSS.',
    summary:
      "Poste IP Prime Business pensé pour les dirigeants et les managers : écran couleur 4,3 pouces (480 × 272) inclinable de 0 à 40°, 20 lignes SIP, réception d'appels vidéo H.264 jusqu'à 1080p, Wi-Fi bi-bande et Bluetooth 4.2 intégrés, jusqu'à 45 touches DSS et 4 modules d'extension EM60.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v65-1.webp`, alt: 'Fanvil V65 de face avec son écran couleur 4,3 pouces', label: 'Face avant' },
      { src: `${BASE}fanvil-v65-2.webp`, alt: 'Fanvil V65 incliné, vu de trois quarts', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v65-3.webp`, alt: 'Fanvil V65 sur son socle avec ses touches de ligne', label: 'Touches de ligne' },
    ],
    keySpecs: [
      { label: 'Écran', value: '4,3" inclinable · 480 × 272' },
      { label: 'Lignes SIP', value: '20' },
      { label: 'Vidéo', value: 'H.264 · réception 1080p' },
      { label: 'Sans fil', value: 'Wi-Fi 2,4/5 GHz + BT 4.2' },
    ],
    badges: [
      'Écran 4,3" inclinable',
      '20 lignes SIP',
      'Wi-Fi + Bluetooth 4.2',
      "Jusqu'à 45 touches DSS",
      'Antibactérien > 99,5 %',
    ],
    highlights: [
      {
        title: 'Écran inclinable de 0 à 40°',
        text: 'Écran couleur 4,3 pouces (480 × 272) ajustable pour s’adapter à la luminosité et à la position de l’utilisateur.',
      },
      {
        title: 'Réception vidéo H.264',
        text: 'Recevez des appels vidéo en H.264 jusqu’à 1080p (QVGA, CIF, VGA, 4CIF, 720p, 1080p) directement sur le poste.',
      },
      {
        title: '45 touches DSS et 4 modules EM60',
        text: "10 touches de ligne avec témoin LED, jusqu'à 45 touches DSS programmables et jusqu'à 4 modules d'extension EM60 pour les standards.",
      },
      {
        title: 'Wi-Fi bi-bande, Bluetooth 4.2 et USB',
        text: 'Wi-Fi 2,4/5 GHz et Bluetooth 4.2 intégrés, port USB 2.0, doubles ports Gigabit PoE et surfaces antibactériennes.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '4,3 pouces (480 × 272), couleur, inclinable de 0° à 40°' },
          { label: 'Lignes SIP', value: '20' },
          { label: 'Conférence audio', value: '6 voies' },
          { label: 'Vidéo', value: 'Décodage H.264 ; résolution en réception : QVGA / CIF / VGA / 4CIF / 720p / 1080p' },
          {
            label: 'Clavier',
            value:
              '41 touches : 4 touches logicielles, 6 touches de fonction (contacts, garde, MWI, mute, casque, bis), 10 touches de ligne avec LED, 4 touches de navigation, OK, Accueil, Retour, 12 touches numériques, 2 touches de volume',
          },
          { label: 'Touches DSS', value: "Jusqu'à 45, programmables en ligne / BLF / numéro abrégé" },
          { label: "Modules d'extension", value: "Jusqu'à 4 modules EM60" },
          { label: 'Installation', value: 'Socle de bureau fourni ; montage mural en option (pièce murale supplémentaire requise)' },
        ],
      },
      {
        title: 'Connectivité sans fil & USB',
        rows: [
          { label: 'Wi-Fi intégré', value: '2,4 GHz 802.11b/g/n ; 5 GHz 802.11a/n/ac' },
          { label: 'Sécurité Wi-Fi', value: 'WPA / WPA2-PSK / 802.1X EAP' },
          { label: 'Bluetooth', value: "Bluetooth 4.2 intégré : casque Bluetooth, appairage d'appareils mobiles" },
          { label: 'USB', value: '1 × USB 2.0 type A (clé USB, casque USB)' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD, haut-parleur HD et combiné HAC ; échantillonnage ADC/DAC 16 kHz' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.723.1, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
          {
            label: 'Antibactérien',
            value: 'Matériaux antibactériens sur le combiné et le clavier : inhibition de plus de 99,5 % de la croissance bactérienne',
          },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100/1000 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 5 V/2 A (100–240 V~, 50/60 Hz, 0,2 A)' },
          { label: 'Modes IP', value: 'IPv4, IPv6, IPv4 & IPv6 ; adresse statique, DHCP ou PPPoE' },
          { label: 'Sécurité réseau', value: '802.1X, VLAN, LLDP, QoS, VPN L2TP / OpenVPN, authentification mutuelle HTTPS' },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP / TLS, TLS 1.3, RTP / RTCP / SRTP, STUN, DHCP, IPv6, LLDP, PPPoE, 802.1X, 802.1p/Q, SNTP, FTP / TFTP, HTTP / HTTPS, TR-069, AES 128 & 256, IEEE 802.3az',
          },
          { label: 'Provisioning', value: PROVISIONING_TR069 },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '2 000 entrées ; listes bloquées / autorisées' },
          { label: 'Carnet distant', value: 'XML / LDAP, 2 000 entrées' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: `${CALL_FUNCTIONS} ; point d'accès SIP (SIP Hotspot) ; navigateur XML` },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Ports', value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), USB 2.0 ×1, fente de sécurité ×1' },
          { label: 'Consommation', value: '1,36–6,45 W (adaptateur) ; 2,09–8,25 W (PoE)' },
          { label: 'Dimensions', value: '228 × 222 × 37,4 mm' },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20260608/2009pztjvt.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V65 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'fanvil-v66',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V66',
    name: 'Fanvil V66',
    positioning: 'Prime Business · Écran tactile',
    tagline: 'Écran tactile 7", Wi-Fi 6, Bluetooth 5.4 et 116 touches DSS virtuelles.',
    summary:
      "Poste IP Prime Business à grand écran tactile 7 pouces (1024 × 600, IPS) inclinable de 0 à 40° : 20 lignes SIP, conférence 6 voies, réception vidéo H.264 jusqu'à 1080p, Wi-Fi 6 bi-bande et Bluetooth 5.4 intégrés, USB et jusqu'à 116 touches DSS virtuelles. Combiné et clavier antibactériens.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v66-1.webp`, alt: 'Fanvil V66 de face avec son écran tactile 7 pouces', label: 'Face avant' },
      { src: `${BASE}fanvil-v66-2.webp`, alt: 'Fanvil V66 incliné, vu de trois quarts', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v66-3.webp`, alt: 'Fanvil V66 sur son socle, vu de biais', label: 'Vue de biais' },
      { src: `${BASE}fanvil-v66-4.webp`, alt: 'Fanvil V66 vu de dos avec son socle de bureau', label: 'Dos & socle' },
    ],
    keySpecs: [
      { label: 'Écran', value: '7" tactile IPS · 1024 × 600' },
      { label: 'Lignes SIP', value: '20' },
      { label: 'Sans fil', value: 'Wi-Fi 6 + Bluetooth 5.4' },
      { label: 'Touches DSS', value: '116 virtuelles (29 × 4)' },
    ],
    badges: ['Tactile 7" IPS inclinable', 'Wi-Fi 6 bi-bande', 'Bluetooth 5.4', 'Vidéo 1080p', 'Antibactérien > 99,5 %'],
    highlights: [
      {
        title: 'Écran tactile 7 pouces inclinable',
        text: 'Dalle IPS 1024 × 600 ajustable de 0 à 40°, avec touches DSS virtuelles : jusqu’à 116 touches (29 × 4) configurables en ligne, BLF ou numéro abrégé.',
      },
      {
        title: 'Wi-Fi 6, Bluetooth 5.4 et USB',
        text: 'Wi-Fi 6 bi-bande (2,4 et 5 GHz) et Bluetooth BLE 5.4 intégrés pour casques et appairage mobile ; port USB 2.0 type A.',
      },
      {
        title: 'Vidéo H.264 1080p et conférence 6 voies',
        text: 'Recevez des appels vidéo jusqu’à 1080p et réunissez jusqu’à six interlocuteurs en conférence audio, avec doubles ports Gigabit PoE.',
      },
      {
        title: 'Surfaces antibactériennes, 4 modules EM60',
        text: 'Combiné et clavier antibactériens (plus de 99,5 % d’inhibition bactérienne) ; jusqu’à 4 modules d’extension EM60.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '7 pouces (1024 × 600), tactile IPS, inclinable de 0° à 40°' },
          { label: 'Lignes SIP', value: '20' },
          { label: 'Conférence audio', value: '6 voies' },
          { label: 'Vidéo', value: 'Décodage H.264 ; résolution en réception : QVGA / CIF / VGA / 4CIF / 720p / 1080p' },
          {
            label: 'Clavier',
            value:
              '27 touches : 5 touches de fonction (contacts, MWI, mute, casque, bis), 4 touches de navigation, OK, Retour, 12 touches numériques, 2 touches de volume, 1 touche mains-libres',
          },
          { label: 'Touches DSS', value: 'Touches virtuelles, jusqu’à 116 (29 × 4), configurables en ligne / BLF / numéro abrégé' },
          { label: "Modules d'extension", value: "Jusqu'à 4 modules EM60" },
          { label: 'Installation', value: 'Socle de bureau fourni ; montage mural en option' },
        ],
      },
      {
        title: 'Connectivité sans fil & USB',
        rows: [
          { label: 'Wi-Fi intégré', value: 'Wi-Fi 6 bi-bande : 2,4 GHz 802.11b/g/n/ax ; 5 GHz 802.11a/n/ac/ax' },
          { label: 'Sécurité Wi-Fi', value: 'WPA / WPA2-PSK / 802.1X EAP' },
          { label: 'Bluetooth', value: 'Bluetooth BLE 5.4 intégré : casque Bluetooth, appairage d’appareils mobiles' },
          { label: 'USB', value: '1 × USB 2.0 type A (clé USB, casque USB)' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD, haut-parleur HD et combiné HAC ; échantillonnage ADC/DAC 16 kHz' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.723.1, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
          {
            label: 'Antibactérien',
            value: 'Matériaux antibactériens sur le combiné et le clavier : inhibition de plus de 99,5 % de la croissance bactérienne',
          },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100/1000 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 12 V/1,5 A (100–240 V~, 50/60 Hz)' },
          { label: 'Modes IP', value: 'IPv4, IPv6, IPv4 & IPv6 ; adresse statique, DHCP ou PPPoE' },
          { label: 'Sécurité réseau', value: '802.1X, VLAN, LLDP, QoS, VPN L2TP / OpenVPN, authentification mutuelle HTTPS' },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP / TLS, RTP / RTCP / SRTP, STUN, DHCP, IPv6, LLDP, PPPoE, 802.1X, 802.1p/Q, SNTP, FTP / TFTP, HTTP / HTTPS, TR-069, AES 128 & 256',
          },
          { label: 'Provisioning', value: PROVISIONING_TR069 },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '2 000 entrées ; listes bloquées / autorisées' },
          { label: 'Carnet distant', value: 'XML / LDAP' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: `${CALL_FUNCTIONS} ; navigateur XML` },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          { label: 'Ports', value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), USB 2.0 ×1, verrou de sécurité ×1' },
          { label: 'Consommation', value: '1,9–7,9 W (adaptateur) ; 3,2–10,1 W (PoE)' },
          { label: 'Dimensions', value: '245,4 × 252,5 × 63 mm' },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20260608/20108b4rn2.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V66 (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
  {
    slug: 'fanvil-v66-pro',
    brand: 'Fanvil',
    brandId: 'fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    model: 'V66 Pro',
    name: 'Fanvil V66 Pro',
    positioning: 'Prime Business · Combiné sans fil',
    tagline: 'Le V66 avec combiné Bluetooth sans fil BTH60, jusqu’à 10 m de liberté.',
    summary:
      "Version du V66 livrée avec le combiné Bluetooth sans fil BTH60 : écran tactile 7 pouces (1024 × 600, IPS) inclinable, 20 lignes SIP, vidéo H.264 1080p, Wi-Fi 6 et Bluetooth 5.4. Le combiné BTH60 offre jusqu'à 13 h de conversation pour 10 m de portée. Surfaces antibactériennes.",
    stage: 'pearl',
    images: [
      { src: `${BASE}fanvil-v66-pro-1.webp`, alt: 'Fanvil V66 Pro avec son combiné Bluetooth sans fil BTH60 posé à côté du base', label: 'Poste & BTH60' },
      { src: `${BASE}fanvil-v66-pro-2.webp`, alt: 'Fanvil V66 Pro incliné avec le combiné sans fil BTH60', label: 'Vue trois quarts' },
      { src: `${BASE}fanvil-v66-pro-3.webp`, alt: 'Fanvil V66 Pro sur son socle, combiné BTH60 à gauche', label: 'Vue de biais' },
      { src: `${BASE}fanvil-v66-pro-4.webp`, alt: 'Combiné Bluetooth BTH60 tenu à la main devant le Fanvil V66 Pro', label: 'Combiné BTH60' },
      { src: `${BASE}fanvil-v66-pro-5.webp`, alt: 'Fanvil V66 Pro vu de dos avec son socle', label: 'Dos & socle' },
    ],
    keySpecs: [
      { label: 'Écran', value: '7" tactile IPS · 1024 × 600' },
      { label: 'Lignes SIP', value: '20' },
      { label: 'Combiné fourni', value: 'Bluetooth BTH60 sans fil' },
      { label: 'Autonomie', value: '13 h de conversation' },
    ],
    badges: [
      'Combiné Bluetooth BTH60',
      'Wi-Fi 6 + Bluetooth 5.4',
      'Tactile 7" IPS inclinable',
      'Portée 10 m',
      'Antibactérien > 99,5 %',
    ],
    highlights: [
      {
        title: 'Combiné Bluetooth sans fil BTH60',
        text: "Le V66 Pro est livré avec le combiné Bluetooth BTH60 : jusqu'à 10 m de portée, 13 h de conversation et 14 h en veille, batterie 300 mAh et 4 touches dont une programmable.",
      },
      {
        title: 'Écran tactile 7 pouces et 116 DSS virtuelles',
        text: 'Dalle IPS 1024 × 600 inclinable de 0 à 40°, 20 lignes SIP et jusqu’à 116 touches DSS virtuelles (29 × 4).',
      },
      {
        title: 'Wi-Fi 6, Bluetooth 5.4 et vidéo 1080p',
        text: 'Wi-Fi 6 bi-bande et Bluetooth BLE 5.4 intégrés, port USB 2.0, réception vidéo H.264 jusqu’à 1080p et conférence 6 voies.',
      },
      {
        title: 'Surfaces antibactériennes et 802.3az',
        text: 'Combiné et clavier antibactériens (plus de 99,5 % d’inhibition bactérienne) ; doubles ports Gigabit PoE et prise en charge de l’IEEE 802.3az.',
      },
    ],
    specs: [
      {
        title: 'Écran & téléphonie',
        rows: [
          { label: 'Écran', value: '7 pouces (1024 × 600), tactile IPS, inclinable de 0° à 40°' },
          { label: 'Lignes SIP', value: '20' },
          { label: 'Conférence audio', value: '6 voies' },
          { label: 'Vidéo', value: 'Décodage H.264 ; résolution en réception : QVGA / CIF / VGA / 4CIF / 720p / 1080p' },
          {
            label: 'Clavier',
            value:
              '27 touches : 5 touches de fonction (contacts, MWI, mute, casque, bis), 4 touches de navigation, OK, Retour, 12 touches numériques, 2 touches de volume, 1 touche mains-libres',
          },
          { label: 'Touches DSS', value: 'Touches virtuelles, jusqu’à 116 (29 × 4), configurables en ligne / BLF / numéro abrégé' },
          { label: 'Installation', value: 'Socle de bureau fourni ; montage mural en option' },
        ],
      },
      {
        title: 'Combiné Bluetooth BTH60 (fourni)',
        rows: [
          { label: 'Modèle', value: 'Combiné Bluetooth sans fil Fanvil BTH60 (livré avec le poste)' },
          { label: 'Autonomie', value: '14 h en veille ; 13 h de conversation' },
          { label: 'Portée', value: 'Jusqu’à 10 m (32 pieds)' },
          { label: 'Batterie', value: '300 mAh intégrée' },
          {
            label: 'Touches',
            value: '4 touches : 1 touche programmable (LED rouge), 1 touche d’appel (réponse / double-clic pour refuser / bis / appui long 3 s pour allumer / 5 s pour éteindre), 2 touches de volume',
          },
          { label: 'Témoin & fonctions', value: 'Témoin d’état rouge / vert / bleu ; appairage automatique, recherche du combiné, poids 187 g' },
          { label: 'Dimensions du combiné', value: '203 × 46 × 42,3 mm' },
        ],
      },
      {
        title: 'Connectivité sans fil & USB',
        rows: [
          { label: 'Wi-Fi intégré', value: 'Wi-Fi 6 bi-bande : 2,4 GHz 802.11b/g/n/ax ; 5 GHz 802.11a/n/ac/ax' },
          { label: 'Sécurité Wi-Fi', value: 'WPA / WPA2-PSK / 802.1X EAP' },
          { label: 'Bluetooth', value: 'Bluetooth BLE 5.4 intégré : casque Bluetooth, appairage d’appareils mobiles' },
          { label: 'USB', value: '1 × USB 2.0 type A (clé USB, casque USB)' },
        ],
      },
      {
        title: 'Audio',
        rows: [
          { label: 'Voix HD', value: 'Combiné HD, haut-parleur HD et combiné HAC ; échantillonnage ADC/DAC 16 kHz' },
          {
            label: 'Codecs bande étroite',
            value: 'G.711 a/µ, G.723.1, G.726, G.729, G.729A, G.729B, G.729AB, iLBC',
          },
          { label: 'Codecs large bande', value: 'G.722, Opus' },
          { label: 'Traitement audio', value: AUDIO_DSP },
          { label: 'DTMF', value: DTMF },
          { label: 'Qualité vocale', value: 'Supervision de qualité vocale (VQM)' },
          {
            label: 'Antibactérien',
            value: 'Matériaux antibactériens sur le combiné et le clavier : inhibition de plus de 99,5 % de la croissance bactérienne',
          },
        ],
      },
      {
        title: 'Réseau & sécurité',
        rows: [
          { label: 'Ethernet', value: '2 × RJ45 10/100/1000 Mbps (réseau + port PC ponté)' },
          { label: 'Alimentation', value: 'PoE IEEE 802.3af ou adaptateur secteur DC 12 V/1,5 A (100–240 V~, 50/60 Hz)' },
          { label: 'Modes IP', value: 'IPv4, IPv6, IPv4 & IPv6 ; adresse statique, DHCP ou PPPoE' },
          {
            label: 'Sécurité réseau',
            value: '802.1X, VLAN, LLDP, QoS, VPN L2TP / OpenVPN, authentification mutuelle HTTPS, IEEE 802.3az',
          },
          {
            label: 'Protocoles',
            value:
              'SIP v1 (RFC 2543) / v2 (RFC 3261), UDP / TCP / TLS, RTP / RTCP / SRTP, STUN, DHCP, IPv6, LLDP, PPPoE, 802.1X, 802.1p/Q, SNTP, FTP / TFTP, HTTP / HTTPS, TR-069, AES 128 & 256',
          },
          { label: 'Provisioning', value: PROVISIONING_TR069 },
        ],
      },
      {
        title: "Carnet & fonctions d'appel",
        rows: [
          { label: 'Carnet local', value: '2 000 entrées ; listes bloquées / autorisées' },
          { label: 'Carnet distant', value: 'XML / LDAP' },
          { label: "Journal d'appels", value: '1 000 entrées (émis, reçus, manqués)' },
          { label: "Fonctions d'appel", value: `${CALL_FUNCTIONS} ; point d'accès SIP (SIP Hotspot) ; navigateur XML` },
          { label: 'Casque', value: `Port RJ9 dédié ; ${EHS_LINE}` },
          {
            label: 'Gestion',
            value: 'Portail web, export / import de configuration et de carnet, mise à jour firmware, syslog, pare-feu réseau',
          },
        ],
      },
      {
        title: 'Caractéristiques physiques',
        rows: [
          {
            label: 'Ports',
            value: 'RJ9 ×2 (combiné, casque), RJ45 ×2 (réseau, PC), USB 2.0 ×1, verrou de sécurité ×1',
          },
          { label: 'Contenu', value: 'Combiné Bluetooth BTH60 ×1 ; combiné HD RJ9 et cordon RJ9 en option ; câble Ethernet CAT5e 1,5 m et socle de bureau fournis' },
          { label: 'Consommation', value: '1,9–8,3 W (adaptateur) ; 3,2–10,3 W (PoE)' },
          { label: 'Dimensions du poste', value: '245,4 × 252,5 × 63 mm' },
          { label: 'Température / humidité', value: '0–45 °C ; 10–95 %' },
          { label: 'Coloris', value: 'Gris foncé (Dark Grey)' },
        ],
      },
    ],
    datasheet: `${DS}20260902/1648zbppz2.pdf`,
    datasheetLabel: 'Fiche technique Fanvil V66 Pro (PDF)',
    source: SOURCE,
    sourceLabel: SOURCE_LABEL,
  },
];

export const FANVIL_PHOTO_NOTE = COMMON_PHOTO_NOTE;
