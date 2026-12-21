import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  CONTACT,
  EXPERTISES,
  PRODUCTS,
  getExpertise,
  type ExpertiseId,
  type Product,
} from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const matchesQuery = (product: Product, query: string) => {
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

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const catParam = params.get('cat');
  const activeCat: ExpertiseId | null = isExpertiseId(catParam) ? catParam : null;

  const [input, setInput] = useState(q);

  useEffect(() => {
    setInput(q);
  }, [q]);

  const updateParams = (next: { q?: string; cat?: ExpertiseId | null }) => {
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

  const results = useMemo(
    () =>
      PRODUCTS.filter((product) => (activeCat ? product.expertise === activeCat : true)).filter((product) =>
        matchesQuery(product, q)
      ),
    [activeCat, q]
  );

  const reset = () => {
    setInput('');
    setParams(new URLSearchParams(), { replace: true });
  };

  const activeExpertise = activeCat ? getExpertise(activeCat) : null;

  return (
    <>
      <PageHero
        index="01"
        kicker="Catalogue produits"
        title={
          <>
            Trouvez la solution <span className="text-ruby-gradient">adaptée à votre besoin.</span>
          </>
        }
        text={`${PRODUCTS.length} familles de solutions issues de notre catalogue, réparties en ${EXPERTISES.length} domaines d’expertises. Filtrez par expertise ou recherchez par mot-clé.`}
      />

      <section className="py-14 sm:py-16">
        <div className="container-x">
          {/* Filtres */}
          <Reveal className="rounded-[1.6rem] border border-white/10 bg-carbon p-5 sm:p-7">
            <div className="relative">
              <label htmlFor="catalogue-search" className="sr-only">
                Rechercher une solution
              </label>
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/70" aria-hidden="true" />
              <input
                id="catalogue-search"
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Rechercher : fibre, serveur, Wi-Fi, faisceau hertzien, Asterisk…"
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

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateParams({ cat: null })}
                aria-pressed={!activeCat}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-all duration-300 ${
                  !activeCat
                    ? 'border-ruby bg-ruby text-white'
                    : 'border-white/12 bg-white/[0.03] text-mist hover:border-white/30 hover:text-ivory'
                }`}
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
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-all duration-300 ${
                      active
                        ? 'border-ruby bg-ruby text-white'
                        : 'border-white/12 bg-white/[0.03] text-mist hover:border-white/30 hover:text-ivory'
                    }`}
                  >
                    <span className={active ? 'text-white/75' : 'text-ruby'}>{expertise.index}</span>
                    {expertise.title}
                    <span className={active ? 'text-white/75' : 'text-mist/60'}>{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Résultats */}
          <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ruby" aria-live="polite">
                {results.length} {results.length > 1 ? 'solutions trouvées' : results.length === 1 ? 'solution trouvée' : 'aucune solution'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                {activeExpertise ? activeExpertise.title : 'Toutes les expertises'}
                {q && <span className="text-mist"> · « {q} »</span>}
              </h2>
            </div>
            {(activeCat || q) && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mist transition-colors hover:border-white/30 hover:text-ivory"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Réinitialiser les filtres
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 3) * 0.06} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-8 rounded-[1.6rem] border border-white/10 bg-white/[0.025] px-6 py-14 text-center">
              <span className="text-outline font-display text-6xl font-bold leading-none">0</span>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em]">Aucune solution ne correspond à cette recherche.</h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-mist">
                Essayez un autre mot-clé ou parcourez toutes les familles. Votre besoin est spécifique ? Décrivez-le nous
                et nous construirons une réponse sur mesure.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={reset} className="btn-light">
                  Voir tout le catalogue
                </button>
                <Link to="/contact" className="btn-outline">
                  Décrire mon besoin
                </Link>
              </div>
            </Reveal>
          )}

          {/* Aide */}
          <Reveal className="mt-14 flex flex-col gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                Un besoin qui ne rentre dans aucune case ?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                Nos solutions sont combinables entre elles. Décrivez votre contexte et nous vous proposerons
                l’architecture adaptée — ou consultez le catalogue complet.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/contact" className="btn-primary !px-5 !py-3 !text-[11px]">
                Demander un devis
              </Link>
              <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-3 !text-[11px]">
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
