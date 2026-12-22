import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText, Search, X } from 'lucide-react';
import {
  CONTACT,
  EXPERTISES,
  PRODUCTS,
  getExpertise,
  type ExpertiseId,
  type Product,
} from '../data/catalog';
import {
  SHOP_CATEGORIES,
  SHOP_COLLECTIONS_LIST,
  SHOP_PRODUCTS,
  SHOP_SOLUTIONS_LIST,
  getCollection,
  getShopCategoryBySlug,
  matchesShopQuery,
} from '../data/shop';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import CollectionCard from '../components/shop/CollectionCard';
import ShopProductCard from '../components/shop/ShopProductCard';
import SolutionCard from '../components/shop/SolutionCard';

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const matchesFamilyQuery = (product: Product, query: string) => {
  if (!query) return true;
  const haystack = normalize(
    [
      product.name,
      product.tagline,
      product.description,
      product.includes.join(' '),
      product.highlights.map((h) => `${h.label} ${h.value}`).join(' '),
      (product.brands ?? []).join(' '),
      getExpertise(product.expertise).title,
    ].join(' ')
  );
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
};

const isExpertiseId = (value: string | null): value is ExpertiseId =>
  Boolean(value) && EXPERTISES.some((expertise) => expertise.id === value);

const pillClass = (active: boolean) =>
  `inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-all duration-300 ${
    active
      ? 'border-ruby bg-ruby text-white'
      : 'border-white/12 bg-white/[0.03] text-mist hover:border-white/30 hover:text-ivory'
  }`;

interface ParamUpdate {
  q?: string;
  cat?: ExpertiseId | null;
  type?: string | null;
  collection?: string | null;
}

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const catParam = params.get('cat');
  const activeCat: ExpertiseId | null = isExpertiseId(catParam) ? catParam : null;
  const activeType = getShopCategoryBySlug(params.get('type')) ?? null;
  const activeCollection = getCollection(params.get('collection')) ?? null;

  const [input, setInput] = useState(q);

  useEffect(() => {
    setInput(q);
  }, [q]);

  // Les liens « ?cat=expertise » (accueil, pied de page) mènent directement aux familles.
  useEffect(() => {
    if (!activeCat) return;
    const timer = window.setTimeout(() => {
      document.getElementById('familles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [activeCat]);

  const updateParams = (next: ParamUpdate) => {
    setParams(
      (prev) => {
        const merged = new URLSearchParams(prev);
        if (next.q !== undefined) {
          if (next.q) merged.set('q', next.q);
          else merged.delete('q');
        }
        if (next.cat !== undefined) {
          if (next.cat) merged.set('cat', next.cat);
          else merged.delete('cat');
        }
        if (next.type !== undefined) {
          if (next.type) merged.set('type', next.type);
          else merged.delete('type');
        }
        if (next.collection !== undefined) {
          if (next.collection) merged.set('collection', next.collection);
          else merged.delete('collection');
        }
        return merged;
      },
      { replace: true }
    );
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (input.trim() !== q) updateParams({ q: input.trim() });
    }, 220);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  const filteredProducts = useMemo(
    () =>
      SHOP_PRODUCTS.filter((product) => (activeType ? product.category === activeType.id : true))
        .filter((product) => (activeCollection ? product.collection === activeCollection.slug : true))
        .filter((product) => matchesShopQuery(product, q)),
    [activeType, activeCollection, q]
  );

  const filteredFamilies = useMemo(
    () =>
      PRODUCTS.filter((product) => (activeCat ? product.expertise === activeCat : true)).filter((product) =>
        matchesFamilyQuery(product, q)
      ),
    [activeCat, q]
  );

  const hasProductFilter = Boolean(activeType || activeCollection || q);
  const noResults = filteredProducts.length === 0 && filteredFamilies.length === 0;
  const resetAll = () => {
    setInput('');
    setParams(new URLSearchParams(), { replace: true });
  };
  const resetProducts = () => {
    updateParams({ type: null, collection: null });
  };

  return (
    <>
      <PageHero
        index="01"
        kicker="Boutique · Catalogue produits"
        title={
          <>
            Le matériel, <span className="text-ruby-gradient">modèle par modèle.</span>
          </>
        }
        text={`${SHOP_PRODUCTS.length} produits constructeurs — téléphones IP Fanvil V Series, autocommutateurs Zycoo CooVox T-Series, serveurs Dell PowerEdge et HPE ProLiant Gen11 — documentés à partir des fiches officielles, complétés par des solutions par secteur et ${PRODUCTS.length} familles de solutions Rubis. Prix et configuration sur devis.`}
      >
        <div className="flex flex-wrap gap-2.5">
          <span className="chip">{SHOP_PRODUCTS.length} produits constructeurs</span>
          <span className="chip">{SHOP_COLLECTIONS_LIST.length} collections</span>
          <span className="chip">{PRODUCTS.length} familles de solutions</span>
          <span className="chip">Devis par e-mail, WhatsApp ou formulaire</span>
        </div>
      </PageHero>

      {/* Collections constructeurs */}
      {!hasProductFilter && !activeCat && (
        <section id="collections" className="scroll-mt-36 py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="eyebrow-dot">
                  <span className="text-ruby">A</span>
                  <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                  <span>Collections constructeurs</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                  Quatre gammes, <span className="text-outline">un même écosystème.</span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">
                  Des postes IP Fanvil aux autocommutateurs Zycoo, des serveurs Dell PowerEdge aux HPE ProLiant
                  Gen11 : chaque collection réunit les modèles d’une même gamme, leurs caractéristiques officielles
                  et un comparatif pour choisir le bon format.
                </p>
              </div>
              <Link
                to="/contact"
                className="btn-outline !px-5 !py-3 !text-[11px]"
              >
                Demander un conseil
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {SHOP_COLLECTIONS_LIST.map((collection, index) => (
                <Reveal key={collection.slug} delay={index * 0.08} className="h-full">
                  <CollectionCard collection={collection} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Produits constructeurs */}
      <section
        id="produits"
        className={`scroll-mt-36 py-16 sm:py-20 ${!hasProductFilter && !activeCat ? 'border-t border-white/[0.07] bg-carbon' : ''}`}
      >
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <div className="eyebrow-dot">
                <span className="text-ruby">B</span>
                <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                <span>Produits constructeurs</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                {activeCollection ? (
                  activeCollection.name
                ) : activeType ? (
                  activeType.plural
                ) : q ? (
                  <>
                    Résultats pour <span className="text-ruby-gradient">« {q} »</span>
                  </>
                ) : (
                  <>
                    Choisissez votre <span className="text-ruby-gradient">modèle.</span>
                  </>
                )}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist" aria-live="polite">
              <span className="text-ruby-bright">{filteredProducts.length}</span>{' '}
              {filteredProducts.length > 1 ? 'produits' : 'produit'}
            </p>
          </div>

          {/* Recherche & filtres */}
          <Reveal className="mt-8 rounded-[1.6rem] border border-white/10 bg-carbon p-5 sm:p-7">
            <div className="relative">
              <label htmlFor="catalogue-search" className="sr-only">
                Rechercher un produit ou une solution
              </label>
              <Search
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/70"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Rechercher : V66, PoE, Wi-Fi 6, T100, FXO, 100 extensions…"
                className="field !rounded-full !py-4 !pl-14 !pr-12 text-[15px]"
              />
              {input && (
                <button
                  type="button"
                  onClick={() => {
                    setInput('');
                    updateParams({ q: '' });
                  }}
                  aria-label="Effacer la recherche"
                  className="absolute right-4 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.06] text-mist transition-colors hover:bg-white/10 hover:text-ivory"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => updateParams({ type: null, collection: null })}
                aria-pressed={!activeType && !activeCollection}
                className={pillClass(!activeType && !activeCollection)}
              >
                Tous les produits
                <span className={!activeType && !activeCollection ? 'text-white/75' : 'text-ruby'}>
                  {SHOP_PRODUCTS.length}
                </span>
              </button>
              {SHOP_CATEGORIES.map((category) => {
                const count = SHOP_PRODUCTS.filter((product) => product.category === category.id).length;
                const active = activeType?.id === category.id;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => updateParams({ type: category.slug, collection: null })}
                    aria-pressed={active}
                    className={pillClass(active)}
                  >
                    {category.plural}
                    <span className={active ? 'text-white/75' : 'text-mist/60'}>{count}</span>
                  </button>
                );
              })}
              <span className="mx-1 hidden h-5 w-px bg-white/15 sm:block" aria-hidden="true" />
              {SHOP_COLLECTIONS_LIST.map((collection) => {
                const active = activeCollection?.slug === collection.slug;
                return (
                  <button
                    key={collection.slug}
                    type="button"
                    onClick={() => updateParams({ collection: collection.slug, type: null })}
                    aria-pressed={active}
                    className={pillClass(active)}
                  >
                    <span className={active ? 'text-white/75' : 'text-ruby'}>{collection.brand}</span>
                    {collection.shortName}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {noResults ? (
            <Reveal className="mt-8 rounded-[1.6rem] border border-white/10 bg-white/[0.025] px-6 py-14 text-center">
              <span className="text-outline font-display text-6xl font-bold leading-none">0</span>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em]">
                Aucun produit ni aucune famille ne correspond à cette recherche.
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
                Essayez un autre mot-clé ou parcourez tout le catalogue. Votre besoin est spécifique ? Décrivez-le
                nous et nous construirons une réponse sur mesure.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={resetAll} className="btn-light">
                  Voir tout le catalogue
                </button>
                <Link to="/contact" className="btn-outline">
                  Décrire mon besoin
                </Link>
              </div>
            </Reveal>
          ) : filteredProducts.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 3) * 0.06} className="h-full">
                  <ShopProductCard
                    product={product}
                    showCollection
                    collectionLabel={getCollection(product.collection)?.shortName}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-8 flex flex-col gap-4 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.015em]">
                  Aucun produit constructeur ne correspond à ces critères.
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                  Élargissez le filtre ou consultez les familles de solutions ci-dessous : un besoin peut être
                  couvert par une solution intégrée.
                </p>
              </div>
              {(activeType || activeCollection) && (
                <button type="button" onClick={resetProducts} className="btn-outline shrink-0 !px-5 !py-3 !text-[11px]">
                  Voir tous les produits
                </button>
              )}
            </Reveal>
          )}
        </div>
      </section>

      {/* Familles de solutions */}
      {!noResults && (
        <section id="familles" className="scroll-mt-36 border-t border-white/[0.07] bg-carbon py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <div className="eyebrow-dot">
                  <span className="text-ruby">C</span>
                  <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                  <span>Familles de solutions</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                  {activeCat ? getExpertise(activeCat).title : 'Au-delà du matériel,'}{' '}
                  {!activeCat && <span className="text-outline">les familles Rubis.</span>}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">
                  {PRODUCTS.length} familles de solutions issues de notre catalogue : ce que nous fournissons,
                  installons et configurons, domaine par domaine.
                </p>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist" aria-live="polite">
                <span className="text-ruby-bright">{filteredFamilies.length}</span>{' '}
                {filteredFamilies.length > 1 ? 'familles' : 'famille'}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateParams({ cat: null })}
                aria-pressed={!activeCat}
                className={pillClass(!activeCat)}
              >
                Toutes
                <span className={!activeCat ? 'text-white/75' : 'text-ruby'}>{PRODUCTS.length}</span>
              </button>
              {EXPERTISES.map((expertise) => {
                const count = PRODUCTS.filter((product) => product.expertise === expertise.id).length;
                const active = activeCat === expertise.id;
                return (
                  <button
                    key={expertise.id}
                    type="button"
                    onClick={() => updateParams({ cat: expertise.id })}
                    aria-pressed={active}
                    className={pillClass(active)}
                  >
                    <span className={active ? 'text-white/75' : 'text-ruby'}>{expertise.index}</span>
                    {expertise.title}
                    <span className={active ? 'text-white/75' : 'text-mist/60'}>{count}</span>
                  </button>
                );
              })}
            </div>

            {filteredFamilies.length > 0 ? (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFamilies.map((product, index) => (
                  <Reveal key={product.slug} delay={(index % 3) * 0.06} className="h-full">
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-6 text-sm leading-relaxed text-mist">
                Aucune famille de solutions ne correspond à « {q} ». Les produits constructeurs affichés plus haut
                peuvent répondre à votre besoin, ou{' '}
                <Link to="/contact" className="text-ruby-bright underline-offset-4 hover:underline">
                  décrivez-nous votre projet
                </Link>
                .
              </p>
            )}
          </div>
        </section>
      )}

      {/* Solutions par secteur */}
      {!hasProductFilter && !activeCat && (
        <section id="solutions" className="scroll-mt-36 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <div className="eyebrow-dot">
                  <span className="text-ruby">D</span>
                  <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                  <span>Solutions par secteur</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                  Des architectures prêtes à <span className="text-ruby-gradient">adapter à votre site.</span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">
                  Santé, hôtellerie, éducation, industrie : découvrez comment les produits de la boutique et les
                  familles de solutions Rubis s’assemblent, avec les produits associés à chaque solution.
                </p>
              </div>
              <Link
                to="/boutique/solutions"
                className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                Toutes les solutions
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {SHOP_SOLUTIONS_LIST.map((solution, index) => (
                <Reveal key={solution.slug} delay={(index % 4) * 0.06} className="h-full">
                  <SolutionCard solution={solution} variant="compact" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Aide */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Reveal className="flex flex-col gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                Un besoin qui ne rentre dans aucune case ?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                Produits et familles de solutions se combinent : décrivez votre contexte et nous vous proposerons
                l’architecture adaptée, avec un devis chiffré.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/contact" className="btn-primary !px-5 !py-3 !text-[11px]">
                Demander un devis
              </Link>
              <a
                href={CONTACT.catalogue}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-5 !py-3 !text-[11px]"
              >
                <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
                Catalogue PDF
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
