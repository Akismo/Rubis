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
| `/boutique/produits` | Boutique : collections constructeurs, produits réels filtrables (`?type=`, `?collection=`, `?q=`) et familles de solutions (`?cat=`, `?q=`) |
| `/boutique/collections/:id` | Collection constructeur (`fanvil-v-series`, `zycoo-coovox-t-series`) : gamme, points forts, comparatif, modules, applications, sources |
| `/boutique/produits/:slug` | Fiche produit constructeur (galerie studio, chiffres clés, caractéristiques, comparatif de gamme, devis) ou fiche d’une famille de solutions |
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
- [`src/data/shop-collections.ts`](src/data/shop-collections.ts) — collections Fanvil V Series et Zycoo CooVox T-Series (comparatifs, modules, applications, notes) ;
- [`src/data/shop.ts`](src/data/shop.ts) — agrégat `SHOP_PRODUCTS`, filtres, recherche et liens de devis.

Chaque caractéristique provient des fiches techniques officielles des constructeurs (PDF Fanvil / ZYCOO V5) ;
les liens vers les fiches PDF et pages sources sont affichés sur chaque fiche produit et collection.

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

Les photographies sont utilisées à titre d’illustration sous la licence Pexels
(<https://www.pexels.com/license/>). Si l’entreprise souhaite les remplacer par ses propres photos,
il suffit de déposer les nouveaux fichiers sous le même nom dans `public/media/`.

### Visuels produits constructeurs (Fanvil / ZYCOO)

| Dossier | Contenu | Source |
| --- | --- | --- |
| `public/media/produits/fanvil/` | 24 rendus produit détourés (WebP) : V60P, V61G, V64, V65, V66, V66 Pro | Fiches techniques et pages officielles [Fanvil V Series](https://fanvil.com/products/p1/v%20series%20ip%20phone/index.html) |
| `public/media/produits/zycoo/` | 16 visuels détourés (WebP) : T100, T100-S, T100-A4, T200, T600 (face / arrière), modules FXO-200, FXS-200, 1PRI, CooTeam, Operator Panel, gamme T-Series | [ZYCOO CooVox](https://www.zycoo.com/coovox/) et fiches techniques V5 |

Les visuels sont présentés sur des scènes studio claires (« pearl », téléphones sombres) ou ardoise
(« slate », PBX clairs). Marques et visuels appartiennent à leurs constructeurs respectifs.

## Structure du projet

```
public/media/            logos, rendus 3D, vidéos, photos, catalogue PDF
public/media/produits/   visuels détourés Fanvil et ZYCOO (WebP)
src/
  App.tsx                routes, ScrollToTop (gère aussi les ancres #), CTA flottants
  index.css              design system Tailwind v4 (tokens, utilitaires, scènes studio, animations)
  data/catalog.ts        contenu du site (expertises, familles, contacts)
  data/shop-*.ts         produits réels, collections, types et helpers boutique
  lib/motion.ts          constantes d’easing, viewport, slugify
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
      CompareTable.tsx   comparatif de gamme (défilement horizontal sur mobile)
      ShopProductDetail.tsx fiche produit constructeur
  pages/                 Home, About, Services, Portfolio, Contact, Products,
                         ProductDetail, Collection, Certifications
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
