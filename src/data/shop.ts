import { CONTACT } from './catalog';
import { DELL_PRODUCTS } from './shop-dell';
import { FANVIL_EDUCATION_PRODUCTS } from './shop-fanvil-education';
import { FANVIL_MEDICAL_PRODUCTS } from './shop-fanvil-medical';
import { FANVIL_PHOTO_NOTE, FANVIL_PRODUCTS } from './shop-fanvil';
import { HPE_PRODUCTS } from './shop-hpe';
import { SHOP_COLLECTIONS } from './shop-collections';
import { SHOP_SOLUTIONS } from './shop-solutions';
import { ZYCOO_PRODUCTS } from './shop-zycoo';
import type {
  Collection,
  CollectionSlug,
  ShopBrandId,
  ShopCategory,
  ShopProduct,
  ShopSolution,
} from './shop-types';

/* -------------------------------------------------------------------------- */
/*  Boutique Rubis — agrégat, filtres, recherche et liens d'action            */
/* -------------------------------------------------------------------------- */

export const SHOP_PRODUCTS: ShopProduct[] = [
  ...FANVIL_PRODUCTS,
  ...FANVIL_MEDICAL_PRODUCTS,
  ...FANVIL_EDUCATION_PRODUCTS,
  ...ZYCOO_PRODUCTS,
  ...DELL_PRODUCTS,
  ...HPE_PRODUCTS,
];

export const SHOP_SOLUTIONS_LIST: ShopSolution[] = SHOP_SOLUTIONS;

export const SHOP_COLLECTIONS_LIST: Collection[] = SHOP_COLLECTIONS;

export interface ShopBrandInfo {
  id: ShopBrandId;
  name: string;
  collection: CollectionSlug;
  category: ShopCategory;
  specialty: string;
}

export const SHOP_BRANDS: ShopBrandInfo[] = [
  {
    id: 'fanvil',
    name: 'Fanvil',
    collection: 'fanvil-v-series',
    category: 'Téléphone IP',
    specialty: 'Téléphones IP V Series',
  },
  {
    id: 'zycoo',
    name: 'Zycoo',
    collection: 'zycoo-coovox-t-series',
    category: 'IP PBX',
    specialty: 'Autocommutateurs CooVox T-Series',
  },
  {
    id: 'dell',
    name: 'Dell',
    collection: 'dell-poweredge',
    category: 'Serveur',
    specialty: 'Serveurs PowerEdge',
  },
  {
    id: 'hpe',
    name: 'HPE',
    collection: 'hpe-proliant',
    category: 'Serveur',
    specialty: 'Serveurs ProLiant Gen11',
  },
];

export interface ShopCategoryInfo {
  id: ShopCategory;
  slug: string;
  label: string;
  plural: string;
}

export const SHOP_CATEGORIES: ShopCategoryInfo[] = [
  { id: 'Téléphone IP', slug: 'telephone-ip', label: 'Téléphone IP', plural: 'Téléphones IP' },
  { id: 'IP PBX', slug: 'ip-pbx', label: 'IP PBX', plural: 'Autocommutateurs IP' },
  { id: 'Serveur', slug: 'serveur', label: 'Serveur', plural: 'Serveurs' },
  { id: 'Solution métier', slug: 'solutions-metiers', label: 'Solution métier', plural: 'Solutions métiers' },
];

/* -------------------------------------------------------------------------- */
/*  Solutions par secteur                                                     */
/* -------------------------------------------------------------------------- */

export const getSolution = (slug?: string | null): ShopSolution | undefined =>
  slug ? SHOP_SOLUTIONS_LIST.find((solution) => solution.slug === slug) : undefined;

/** Solutions sectorielles qui mobilisent un produit donné. */
export const solutionsForProduct = (productSlug: string): ShopSolution[] =>
  SHOP_SOLUTIONS_LIST.filter((solution) => solution.products.includes(productSlug));

export const solutionWhatsAppHref = (solution: ShopSolution): string =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(
    `Bonjour Rubis Entreprises IRT, je souhaite échanger au sujet de votre solution « ${solution.name} ».`
  )}`;

export const getShopCategoryBySlug = (slug?: string | null): ShopCategoryInfo | undefined =>
  SHOP_CATEGORIES.find((category) => category.slug === slug);

export const getShopProduct = (slug?: string | null): ShopProduct | undefined =>
  slug ? SHOP_PRODUCTS.find((product) => product.slug === slug) : undefined;

export const getCollection = (slug?: string | null): Collection | undefined =>
  slug ? SHOP_COLLECTIONS.find((collection) => collection.slug === slug) : undefined;

export const getBrand = (id: ShopBrandId): ShopBrandInfo =>
  SHOP_BRANDS.find((brand) => brand.id === id) as ShopBrandInfo;

/** Modèles d'une collection, dans l'ordre du tableau comparatif. */
export const productsInCollection = (collection: Collection): ShopProduct[] =>
  collection.compare.columns
    .map((column) => getShopProduct(column.slug))
    .filter((product): product is ShopProduct => Boolean(product));

export const otherCollections = (slug: CollectionSlug): Collection[] =>
  SHOP_COLLECTIONS.filter((collection) => collection.slug !== slug);

/** Produits associés : autres modèles de la collection, puis l'autre constructeur. */
export const relatedShopProducts = (product: ShopProduct, limit = 3): ShopProduct[] => {
  const collection = getCollection(product.collection);
  const siblings = collection ? productsInCollection(collection) : [];
  const ordered = [
    ...siblings.filter((item) => item.slug !== product.slug),
    ...SHOP_PRODUCTS.filter(
      (item) => item.collection !== product.collection && item.category === product.category
    ),
  ];
  const unique = ordered.filter(
    (item, index) => ordered.findIndex((candidate) => candidate.slug === item.slug) === index
  );
  return unique.slice(0, limit);
};

/* -------------------------------------------------------------------------- */
/*  Recherche                                                                 */
/* -------------------------------------------------------------------------- */

export const normalizeShopText = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const matchesShopQuery = (product: ShopProduct, query: string): boolean => {
  const trimmed = query.trim();
  if (!trimmed) return true;
  const collection = getCollection(product.collection);
  const haystack = normalizeShopText(
    [
      product.name,
      product.brand,
      product.model,
      product.category,
      product.positioning,
      product.tagline,
      product.summary,
      product.badges.join(' '),
      product.keySpecs.map((spec) => `${spec.label} ${spec.value}`).join(' '),
      product.highlights.map((highlight) => `${highlight.title} ${highlight.text}`).join(' '),
      product.specs
        .map((group) => `${group.title} ${group.rows.map((row) => `${row.label} ${row.value}`).join(' ')}`)
        .join(' '),
      collection?.name ?? '',
    ].join(' ')
  );
  return normalizeShopText(trimmed)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
};

/* -------------------------------------------------------------------------- */
/*  Liens d'action (devis, WhatsApp, e-mail)                                  */
/* -------------------------------------------------------------------------- */

export const shopQuoteHref = (product: ShopProduct): string =>
  `/contact?produit=${encodeURIComponent(product.slug)}`;

export const shopWhatsAppHref = (product: ShopProduct): string =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(
    `Bonjour Rubis Entreprises IRT, je souhaite un devis pour : ${product.name}.`
  )}`;

export const shopMailtoHref = (product: ShopProduct): string =>
  `${CONTACT.emailHref}?subject=${encodeURIComponent(`Demande de devis — ${product.name}`)}&body=${encodeURIComponent(
    `Bonjour Rubis Entreprises IRT,\n\nJe souhaite obtenir un devis pour : ${product.name}.\n\nContexte / quantité : \n`
  )}`;

export const shopPhotoNote = (product: ShopProduct): string => {
  if (product.brandId === 'fanvil') return FANVIL_PHOTO_NOTE;
  if (product.brandId === 'dell') return 'Visuels : rendus produit officiels Dell Technologies.';
  if (product.brandId === 'hpe') return 'Visuels : rendus produit officiels Hewlett Packard Enterprise.';
  return 'Visuels : rendus et captures officiels ZYCOO.';
};
