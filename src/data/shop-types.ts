/* -------------------------------------------------------------------------- */
/*  Boutique Rubis — types partagés des produits réels                        */
/* -------------------------------------------------------------------------- */

export type ShopBrandId = 'fanvil' | 'zycoo' | 'dell' | 'hpe';

export type CollectionSlug =
  | 'fanvil-v-series'
  | 'zycoo-coovox-t-series'
  | 'dell-poweredge'
  | 'hpe-proliant';

export type ShopCategory = 'Téléphone IP' | 'IP PBX' | 'Serveur';

export type SolutionSlug = 'sante' | 'hotellerie' | 'education' | 'industrie';

/** Ambiance de la scène studio sur laquelle le produit est présenté. */
export type StageTheme = 'pearl' | 'slate';

export interface ShopImage {
  src: string;
  alt: string;
  label: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  title: string;
  rows: SpecRow[];
}

export interface ShopHighlight {
  title: string;
  text: string;
}

export interface ShopProduct {
  slug: string;
  brand: string;
  brandId: ShopBrandId;
  collection: CollectionSlug;
  category: ShopCategory;
  model: string;
  name: string;
  /** Positionnement commercial indiqué par le constructeur (entrée de gamme, Prime Business…). */
  positioning: string;
  tagline: string;
  summary: string;
  stage: StageTheme;
  /** Galerie : la première image sert de visuel principal (cartes, aperçus). */
  images: ShopImage[];
  /** Quatre chiffres clés affichés sur la carte et en tête de fiche. */
  keySpecs: SpecRow[];
  badges: string[];
  highlights: ShopHighlight[];
  specs: SpecGroup[];
  /** Fiche technique officielle (PDF constructeur ou page de téléchargement). */
  datasheet: string;
  datasheetLabel: string;
  /** Page officielle du constructeur. */
  source: string;
  sourceLabel: string;
}

export interface CompareRow {
  label: string;
  /** Valeurs indexées par le slug du produit. */
  values: Record<string, string>;
}

export interface CollectionModule {
  name: string;
  detail: string;
  text: string;
  image?: string;
}

export interface CollectionApp {
  name: string;
  text: string;
  image: string;
}

export interface Collection {
  slug: CollectionSlug;
  brandId: ShopBrandId;
  brand: string;
  name: string;
  shortName: string;
  category: ShopCategory;
  eyebrow: string;
  tagline: string;
  intro: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  stage: StageTheme;
  stats: { value: string; label: string }[];
  pillars: { title: string; text: string }[];
  compare: {
    columns: { slug: string; label: string }[];
    rows: CompareRow[];
  };
  modules?: { title: string; intro: string; items: CollectionModule[] };
  apps?: { title: string; intro: string; items: CollectionApp[] };
  notes: string[];
  source: string;
  sourceLabel: string;
}

/* -------------------------------------------------------------------------- */
/*  Solutions par secteur                                                     */
/* -------------------------------------------------------------------------- */

export interface SolutionTierItem {
  name: string;
  detail: string;
  /** Slug d'un produit de la boutique, pour créer un lien vers sa fiche. */
  product?: string;
}

export interface SolutionTier {
  /** Numéro de la couche (« 01 »…). */
  tier: string;
  title: string;
  items: SolutionTierItem[];
}

export interface ShopSolution {
  slug: SolutionSlug;
  name: string;
  shortName: string;
  sector: string;
  eyebrow: string;
  tagline: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  /** Ce que la solution apporte (bénéfices concrets, sans chiffres inventés). */
  value: { title: string; text: string }[];
  architectureIntro: string;
  tiers: SolutionTier[];
  /** Slugs des produits constructeurs de la boutique mobilisés. */
  products: string[];
  /** Slugs des familles de solutions du catalogue Rubis mobilisées. */
  families: string[];
  notes: string[];
  source?: string;
  sourceLabel?: string;
}
