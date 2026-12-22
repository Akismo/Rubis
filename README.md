<div align="center">

<img src="public/media/logo-rubis-light.png" alt="Rubis Entreprises IRT" width="320" />

# Rubis Entreprises IRT — site vitrine & boutique

**Solutions technologiques & communication unifiée — Abidjan, Côte d’Ivoire**

[Site](https://www.rubisentreprise.ci) · [Catalogue PDF](public/media/rubis-catalogue-irt.pdf) · [Nous écrire](mailto:infos@rbs.ci)

</div>

---

## Présentation

Site vitrine et catalogue en ligne de **Rubis Entreprises IRT SARL**, intégrateur de solutions
technologiques : informatique, réseaux d’entreprises, télécommunications, téléphonie IP et
solutions audiovisuelles.

Direction artistique **« Signal noir / Rubis »** : fonds nuit et carbone, rouge rubis, ivoire,
typo Syne (titres) + Inter (texte) + JetBrains Mono (labels techniques), grille technique, grain,
halos rouges, animations au scroll et boucle vidéo 3D en héros.

**Thème jour / nuit** : un bouton situé à côté du logo dans la barre de navigation bascule entre le
thème nuit (par défaut) et le thème jour (fonds ivoire, texte encre, rubis approfondi, logo rouge).
Le choix est mémorisé dans `localStorage` (`rubis-theme`) et appliqué avant le premier rendu via
l'attribut `data-theme` sur `<html>` (script inline dans `index.html`, évitant tout flash).
Les scènes studio des visuels produits et le héros vidéo de l'accueil conservent leur habillage.

## Stack

| Outil | Version |
| --- | --- |
| React | 19 |
| TypeScript | ~5.8 |
| Vite | 6 |
| Tailwind CSS | 4 (`@tailwindcss/vite`) |
| motion | 12 (`motion/react`) |
| lucide-react | 0.546 |
| react-router-dom | 7 |

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production dans dist/
npm run preview  # prévisualisation du build
npm run lint     # vérification TypeScript (tsc --noEmit)
```

## Pages & routes

| Route | Contenu |
| --- | --- |
| `/` | Héros vidéo 3D, chiffres clés, manifeste, 5 expertises, scénarios, atouts, méthode, boutique |
| `/about` | Identité, chiffres, engagements, méthode, atouts, marques & partenaires |
| `/services` | Détail des 5 domaines d’expertises (sommaire collant, galeries photo + rendus 3D) |
| `/portfolio` | Scénarios & cas d’application (profils, enjeux, réponses) — sans fausses références clients |
| `/contact` | Coordonnées réelles, formulaire e-mail / WhatsApp prérempli, carte Google Maps |
| `/boutique/produits` | Boutique : collections constructeurs, produits réels filtrables (`?type=`, `?collection=`, `?q=`), familles de solutions (`?cat=`, `?q=`) et solutions par secteur |
| `/boutique/collections/:id` | Collection constructeur (`fanvil-v-series`, `zycoo-coovox-t-series`, `dell-poweredge`, `hpe-proliant`, `fanvil-medical`, `fanvil-education`) : gamme, points forts, comparatif, modules, applications, sources |
| `/boutique/produits/:slug` | Fiche produit constructeur (galerie studio, chiffres clés, caractéristiques, comparatif de gamme, solutions associées, devis) ou fiche d’une famille de solutions |
| `/boutique/solutions` | Solutions par secteur : santé, hôtellerie, éducation, industrie (bénéfices, architecture type, produits mobilisés) |
| `/boutique/solutions/:slug` | Détail d’une solution sectorielle, calqué sur la page solution officielle Fanvil : présentation, valeur de la solution, schéma de topologie, scénario d’application (ou planches originales), produits associés (tous liés à leur fiche produit), devis |
| `/boutique/certifications` | Repères qualité & normes cités au catalogue, justificatifs sur demande |

Anciennes routes retirées, redirigées automatiquement : `/boutique` → `/boutique/produits`,
`/boutique/profil` → `/about`, `/boutique/avis` → `/contact`.

## Contenu : une seule source de vérité

Tout le contenu éditorial est centralisé dans [`src/data/catalog.ts`](src/data/catalog.ts) :

- `CONTACT` — coordonnées, e-mails, WhatsApp, adresse, Google Maps, catalogue PDF ;
- `STATS` — 05 domaines d’expertises, 100 % solutions clés en main, B2B, 10+ marques & partenaires ;
- `EXPERTISES` — les 5 domaines, leurs groupes de prestations, tags, photos et rendus 3D ;
- `APPROCHE`, `ATTOUTS`, `ENGAGEMENTS`, `METHODE`, `BRANDS` ;
- `PRODUCTS` — 12 familles de solutions, `PROFILES` & `SCENARIOS` — cas d’application.

La couche « produits réels » de la boutique vit dans des fichiers dédiés :

- [`src/data/shop-types.ts`](src/data/shop-types.ts) — types `ShopProduct`, `Collection`, `SpecGroup`… ;
- [`src/data/shop-fanvil.ts`](src/data/shop-fanvil.ts) — 6 téléphones IP Fanvil V Series (V60P, V61G, V64, V65, V66, V66 Pro) ;
- [`src/data/shop-zycoo.ts`](src/data/shop-zycoo.ts) — 5 autocommutateurs IP Zycoo CooVox T-Series (T100, T100-S, T100-A4, T200, T600) ;
- [`src/data/shop-dell.ts`](src/data/shop-dell.ts) — 5 serveurs Dell PowerEdge (R260, R360, R660, R760, T360) ;
- [`src/data/shop-hpe.ts`](src/data/shop-hpe.ts) — 5 serveurs HPE ProLiant Gen11 (DL20, DL320, DL360, DL380, ML30) ;
- [`src/data/shop-fanvil-medical.ts`](src/data/shop-fanvil-medical.ts) — 8 équipements Fanvil Medical Solution (A320i, Y501/Y501-Y, X305, CL-01, CMD-01, KT10/KT20, KT30, KT31) ;
- [`src/data/shop-fanvil-education.ts`](src/data/shop-fanvil-education.ts) — 8 produits Fanvil Educational Solution (i16V, PA2S, A212, A12, A233, i67, Broadcast & Intercom, LINKVIL W712) ;
- [`src/data/shop-collections.ts`](src/data/shop-collections.ts) — les 6 collections constructeurs (comparatifs, modules, applications, notes) ;
- [`src/data/shop-solutions.ts`](src/data/shop-solutions.ts) — les 4 solutions par secteur (textes traduits en français d’après les pages solution Fanvil, visuels officiels, produits associés) ;
- [`src/data/shop.ts`](src/data/shop.ts) — agrégat `SHOP_PRODUCTS` / `SHOP_SOLUTIONS_LIST`, filtres, recherche et liens de devis.

Chaque caractéristique provient des fiches techniques officielles des constructeurs (PDF Fanvil, ZYCOO V5,
fiches et guides techniques Dell, QuickSpecs HPE) ; les liens vers les documents et pages sources sont
affichés sur chaque fiche produit et collection.

### Règles de contenu

- **Aucune donnée inventée** : pas de chiffres, témoignages, clients, partenariats, certifications
  nominatives ni horaires qui ne figurent pas au catalogue ou dans les coordonnées existantes.
- Les visuels **« Visuel d’illustration »** sont soit des photographies d’illustration (Pexels),
  soit des rendus 3D réalisés pour Rubis Entreprises IRT ; ils ne représentent pas des chantiers
  réalisés par l’entreprise.
- `/boutique/certifications` ne liste que les éléments cités au catalogue (techniciens certifiés,
  EN 50173, OTDR, WPA2/WPA3, constructeurs partenaires…) et renvoie vers un contact pour les
  justificatifs.
- Le formulaire de contact ne stocke rien : il prépare un e-mail (`mailto:`) ou un message WhatsApp.
- La boutique n’affiche pas de prix ni de panier : chaque demande fait l’objet d’un devis.

## Médias

Tous les fichiers sont servis localement depuis `public/media/` (aucune dépendance à un CDN d’images).

### Identité

| Fichier | Usage |
| --- | --- |
| `logo-rubis-light.png` | Logo pour fonds sombres (navbar, footer) |
| `logo-rubis-red.png` | Logo pour fonds clairs |
| `logo-mark.png` | Monogramme « R », favicon |
| `logo-gem.png` | Gemme seule |
| `logo-rubis.jpg` | Logo d’origine fourni par le client |

### Rendu 3D & boucle héros (Blender 5.3)

| Fichier | Contenu |
| --- | --- |
| `hero-loop.webm` / `hero-loop.mp4` / `hero-poster.jpg` | Boucle 3D : gemme rubis en orbite, utilisée en fond du héros |
| `expertise-0{1..5}-*.webp` | Rendus 3D signature des 5 expertises (1000 × 1250) |

Les rendus 3D ont été produits avec Blender (bpy) — aucun crédit de génération payant n’a été utilisé.
Les vidéos proposent WebM puis MP4 en repli ; `prefers-reduced-motion` affiche l’image poster à la
place de la vidéo.

### Photographies d’illustration (Pexels — licence gratuite)

| Fichier | Sujet | Source |
| --- | --- | --- |
| `photo-informatique.jpg` | Baies de serveurs | [Pexels #1148820](https://www.pexels.com/photo/1148820/) |
| `photo-data-center.jpg` | Allée de salle de données | [Pexels #4508751](https://www.pexels.com/photo/4508751/) |
| `photo-cablage.jpg` | Baie de brassage cuivre | [Pexels #4508748](https://www.pexels.com/photo/4508748/) |
| `photo-fibre.jpg` | Fibres optiques lumineuses | [Pexels #14482085](https://www.pexels.com/photo/14482085/) |
| `photo-fibre-couleurs.jpg` | Fibres optiques colorées | [Pexels #28286034](https://www.pexels.com/photo/28286034/) |
| `photo-telecoms.jpg` | Antennes & paraboles sur pylône | [Pexels #16189543](https://www.pexels.com/photo/16189543/) |
| `photo-antenne.jpg` | Antenne de télécommunications | [Pexels #38118985](https://www.pexels.com/photo/38118985/) |
| `photo-telephonie.jpg` | Téléphone IP de bureau | [Pexels #17636234](https://www.pexels.com/photo/ip-phone-in-data-center-room-17636234/) |
| `photo-ip-phone.jpg` | Combiné IP tenu en main | [Pexels #19506332](https://www.pexels.com/photo/19506332/) |
| `photo-standard.jpg` | Décrochage d’un standard | [Pexels #6170654](https://www.pexels.com/photo/6170654/) |
| `photo-audiovisuel.jpg` | Salle de réunion équipée d’écrans | [Pexels #5506064](https://www.pexels.com/photo/modern-conference-room-with-tv-screens-5506064/) |
| `photo-salle-conference.jpg` | Table de conférence & micros | [Pexels #6949367](https://www.pexels.com/photo/6949367/) |
| `photo-abidjan.jpg` | Front de mer d’Abidjan | [Pexels #16941456](https://www.pexels.com/photo/16941456/) |
| `photo-abidjan-aerien.jpg` | Échangeur autoroutier d’Abidjan | [Pexels #7381782](https://www.pexels.com/photo/7381782/) |
| `photo-abidjan-portrait.jpg` | Horizon d’Abidjan | [Pexels #5642426](https://www.pexels.com/photo/5642426/) |

### Photographies des solutions sectorielles (Pexels — licence gratuite)

| Fichier | Sujet | Source |
| --- | --- | --- |
| `solutions/hotellerie.jpg` | Hall et réception d’un hôtel | [Pexels #14025913](https://www.pexels.com/photo/reception-desk-in-hotel-lobby-14025913/) |
| `solutions/industrie.jpg` | Entrepôt logistique avec rayonnages et postes de travail | [Pexels #40382472](https://www.pexels.com/photo/modern-warehouse-with-workers-and-shelving-systems-40382472/) |

### Visuels des solutions Fanvil (documentation officielle)

| Dossier | Contenu | Source |
| --- | --- | --- |
| `solutions/medical/` | Photo d’introduction, schéma de topologie et scénario d’application | [Fanvil — Medical Solution](https://fanvil.com/solution/MedicalSolution.html) |
| `solutions/education/` | Illustration d’introduction, schéma de topologie et scénario d’application | [Fanvil — Educational Solution](https://www.fanvil.com/solution/Educational.html) |
| `solutions/hotellerie/board-{1..8}.webp` | Planches de présentation originales de la solution hôtelière | [Fanvil — Hotel Solution](https://fanvil.com/solution/Hotel.html) |
| `solutions/industrie/board-{1..7}.webp` | Planches de présentation originales de la solution industrielle | [Fanvil — Industrial Solution](https://fanvil.com/solution/IndustrialSolution.html) |

Les pages solutions affichent ces visuels officiels tels quels (libellés d’origine en anglais) ; les textes de la page
sont traduits en français. Marques, visuels et schémas appartiennent à leurs constructeurs respectifs.

Les photographies d’illustration (générales et sectorielles) sont utilisées à titre d’illustration sous la licence Pexels
(<https://www.pexels.com/license/>). Si l’entreprise souhaite les remplacer par ses propres photos,
il suffit de déposer les nouveaux fichiers sous le même nom dans `public/media/`.

### Visuels produits constructeurs (Fanvil, ZYCOO, Dell, HPE)

| Dossier | Contenu | Source |
| --- | --- | --- |
| `public/media/produits/fanvil/` | 54 rendus produit détourés (WebP) : V60P, V61G, V64, V65, V66, V66 Pro + 8 équipements Medical Solution + 8 produits Educational Solution | Fiches techniques et pages produit officielles [Fanvil](https://www.fanvil.com/) |
| `public/media/produits/zycoo/` | 16 visuels détourés (WebP) : T100, T100-S, T100-A4, T200, T600 (face / arrière), modules FXO-200, FXS-200, 1PRI, CooTeam, Operator Panel, gamme T-Series | [ZYCOO CooVox](https://www.zycoo.com/coovox/) et fiches techniques V5 |
| `public/media/produits/dell/` | 11 rendus produit détourés (WebP) : PowerEdge R260, R360, R660, R760, T360 | Pages produit et médiathèque officielles [Dell PowerEdge](https://www.dell.com/fr-fr/shop/scc/sc/servers) |
| `public/media/produits/hpe/` | 10 rendus produit détourés (WebP) : ProLiant DL20, DL320, DL360, DL380, ML30 Gen11 | Médiathèque produit officielle [HPE ProLiant](https://www.hpe.com/us/en/products/compute/proliant/) |

Les visuels sont présentés sur des scènes studio claires (« pearl », téléphones et serveurs sombres) ou ardoise
(« slate », PBX et serveurs clairs). Marques et visuels appartiennent à leurs constructeurs respectifs.

## Structure du projet

```
public/media/            logos, rendus 3D, vidéos, photos, catalogue PDF
public/media/produits/   visuels détourés Fanvil et ZYCOO (WebP)
src/
  App.tsx                routes, ScrollToTop (gère aussi les ancres #), CTA flottants
  index.css              design system Tailwind v4 (tokens, utilitaires, scènes studio, animations)
  data/catalog.ts        contenu du site (expertises, familles, contacts)
  data/shop-*.ts         produits réels, collections, solutions, types et helpers boutique
  lib/motion.ts          constantes d’easing, viewport, slugify
  lib/theme.tsx          thème jour / nuit (contexte, localStorage, attribut data-theme)
  layouts/BoutiqueLayout.tsx
  components/
    Navbar.tsx           transparent → glass, dropdown boutique, menu mobile, barre de progression
    BoutiqueNavbar.tsx   onglets boutique, recherche → /boutique/produits?q=…, catalogue PDF
    Footer.tsx
    Reveal.tsx           apparition à l’entrée du viewport (respecte prefers-reduced-motion)
    SectionHeading.tsx / PageHero.tsx
    Counter.tsx          compteurs animés
    Marquee.tsx          bandeau défilant (pause au survol, désactivé en mouvement réduit)
    SpotlightCard.tsx    halo lumineux qui suit le curseur
    ProductCard.tsx      carte de famille de solutions
    FamilyProductView.tsx fiche d’une famille de solutions
    CTASection.tsx       bandeau d’appel à l’action
    shop/
      Stage.tsx          scène studio « pearl » / « slate » des visuels produits
      ShopProductCard.tsx carte produit constructeur
      CollectionCard.tsx carte de collection (variantes défaut / compacte)
      SolutionCard.tsx   carte de solution sectorielle (variantes défaut / compacte)
      CompareTable.tsx   comparatif de gamme (défilement horizontal sur mobile)
      ShopProductDetail.tsx fiche produit constructeur (avec solutions associées)
  pages/                 Home, About, Services, Portfolio, Contact, Products,
                         ProductDetail, Collection, Solutions, SolutionDetail,
                         Certifications
```

## Accessibilité & performance

- Lien d’évitement « Aller au contenu », `aria-current`, `aria-pressed`, labels explicites,
  `aria-hidden` sur les éléments décoratifs, focus visible rouge rubis.
- `prefers-reduced-motion` : vidéo remplacée par le poster, apparitions et parallaxes neutralisées,
  marquee figé, défilement instantané.
- Images en `loading="lazy"` hors héros ; rendus 3D servis en WebP ; vidéo héros légère
  (~0,5 Mo) avec `preload="metadata"` et poster.
- Contrastes : texte ivoire `#F4F0E8` et gris `#A6A3AE` sur fonds `#07070A` / `#0C0C11`.
- Navigation clavier du menu mobile (Échap pour fermer, verrouillage du scroll).

## Développement

Le code source applicatif vit dans `src/`. Pour toute modification de contenu, éditer
`src/data/catalog.ts` puis vérifier avec :

```bash
npm run lint && npm run build
```
