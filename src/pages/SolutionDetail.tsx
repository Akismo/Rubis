import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, MessageSquare } from 'lucide-react';
import { getProduct } from '../data/catalog';
import {
  SHOP_SOLUTIONS_LIST,
  getShopProduct,
  getSolution,
  solutionWhatsAppHref,
} from '../data/shop';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import ShopProductCard from '../components/shop/ShopProductCard';
import SolutionCard from '../components/shop/SolutionCard';

/** Page d'une solution sectorielle : bénéfices, architecture type, produits mobilisés. */
export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = getSolution(slug);

  if (!solution) {
    return (
      <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="text-outline font-display text-7xl font-bold leading-none">404</span>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
          Cette solution n’est pas (ou plus) disponible.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
          Le lien est peut-être incomplet. Retrouvez les solutions par secteur et les produits de la boutique.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/boutique/solutions" className="btn-primary">
            Toutes les solutions
          </Link>
          <Link to="/contact" className="btn-outline">
            Nous contacter
          </Link>
        </div>
      </section>
    );
  }

  const products = solution.products
    .map((productSlug) => getShopProduct(productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const families = solution.families
    .map((familySlug) => getProduct(familySlug))
    .filter((family): family is NonNullable<typeof family> => Boolean(family));
  const otherSolutions = SHOP_SOLUTIONS_LIST.filter((item) => item.slug !== solution.slug);

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="border-b border-white/[0.07] bg-carbon/60">
        <div className="container-x flex items-center gap-2 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
          <Link to="/boutique/produits" className="transition-colors hover:text-ivory">
            Boutique
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/boutique/solutions" className="transition-colors hover:text-ivory">
            Solutions
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-ivory/80" aria-current="page">
            {solution.shortName}
          </span>
        </div>
      </div>

      {/* Héro */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-ruby/[0.12] blur-[150px]"
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <Reveal>
            <div className="eyebrow-dot">
              <span className="text-ruby">{solution.eyebrow}</span>
            </div>
            <h1 className="mt-5 font-display text-[2.3rem] font-bold leading-[1] tracking-[-0.03em] text-ivory sm:text-5xl">
              {solution.name}
            </h1>
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-ruby-bright sm:text-xl">
              {solution.tagline}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-mist sm:text-base">{solution.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#produits" className="btn-primary group">
                Voir les {products.length} produits
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <Link to={`/contact?solution=${solution.slug}`} className="btn-outline">
                Demander un devis
              </Link>
              <a
                href={solutionWhatsAppHref(solution)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-2 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:text-ruby-bright"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#3ddc84]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={solution.image} alt={solution.imageAlt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/15 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                  {solution.shortName}
                </span>
                <span className="absolute bottom-5 left-5 right-5 text-[12px] text-ivory/75">{solution.sector}</span>
              </div>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-mist/70">{solution.imageCredit}</p>
          </Reveal>
        </div>
      </section>

      {/* Bénéfices */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="Bénéfices"
            title={
              <>
                Ce que ça change, <span className="text-outline">au quotidien.</span>
              </>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solution.value.map((item, index) => (
              <Reveal key={item.title} delay={(index % 4) * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-night/60 p-6">
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-ruby">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture type */}
      <section id="architecture" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="Architecture type"
            title={
              <>
                Du poste au serveur, <span className="text-ruby-gradient">couche par couche.</span>
              </>
            }
            text={solution.architectureIntro}
          />

          <ol className="mt-12 space-y-6">
            {solution.tiers.map((tier, tierIndex) => (
              <Reveal key={tier.tier} delay={tierIndex * 0.05}>
                <li className="relative grid gap-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6">
                  <div className="flex items-center gap-3 sm:flex-col sm:items-center">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ruby/50 bg-ruby/15 font-mono text-[11px] font-medium tracking-[0.08em] text-ruby-bright">
                      {tier.tier}
                    </span>
                    {tierIndex < solution.tiers.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-full w-px flex-1 bg-gradient-to-b from-ruby/45 to-white/10 sm:block"
                      />
                    )}
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist sm:hidden">
                      {tier.title}
                    </span>
                  </div>

                  <div className="min-w-0 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 sm:p-6">
                    <h3 className="hidden font-display text-xl font-bold tracking-[-0.015em] text-ivory sm:block">
                      {tier.title}
                    </h3>
                    <div className="grid gap-4 sm:mt-5 md:grid-cols-3">
                      {tier.items.map((item) => {
                        const linkedProduct = item.product ? getShopProduct(item.product) : undefined;
                        const body = (
                          <>
                            <span className="flex items-start justify-between gap-3">
                              <span className="font-display text-[15px] font-semibold leading-snug text-ivory">
                                {item.name}
                              </span>
                              {linkedProduct && (
                                <ArrowUpRight
                                  className="mt-0.5 h-4 w-4 shrink-0 text-ruby transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span className="mt-1.5 block text-[13px] leading-relaxed text-mist">{item.detail}</span>
                            {linkedProduct && (
                              <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.14em] text-ruby-bright">
                                Voir la fiche {linkedProduct.model}
                              </span>
                            )}
                          </>
                        );

                        return linkedProduct ? (
                          <Link
                            key={item.name}
                            to={`/boutique/produits/${linkedProduct.slug}`}
                            className="group block rounded-2xl border border-white/10 bg-night/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ruby/45"
                          >
                            {body}
                          </Link>
                        ) : (
                          <div key={item.name} className="rounded-2xl border border-white/10 bg-night/60 p-4">
                            {body}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Produits de cette solution */}
      <section id="produits" className="scroll-mt-36 border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              kicker="Produits de cette solution"
              title={
                <>
                  Le matériel, <span className="text-ruby-gradient">modèle par modèle.</span>
                </>
              }
              text="Les produits constructeurs mobilisés dans cette architecture. Chaque fiche détaille les caractéristiques officielles, le comparatif de gamme et le devis."
            />
            <Link
              to="/boutique/produits"
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
            >
              Toute la boutique
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 0.06} className="h-full">
                <ShopProductCard product={product} />
              </Reveal>
            ))}
          </div>

          {families.length > 0 && (
            <div className="mt-10 rounded-[1.5rem] border border-white/10 bg-night/60 p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">
                Familles de solutions Rubis mobilisées
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {families.map((family) => (
                  <Link
                    key={family.slug}
                    to={`/boutique/produits/${family.slug}`}
                    className="chip !py-2 transition-colors duration-300 hover:border-ruby/50 hover:text-ivory"
                  >
                    {family.name}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Notes & source */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
          <Reveal>
            <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
              <div className="eyebrow-dot">
                <span>À savoir</span>
              </div>
              <ul className="mt-5 space-y-4">
                {solution.notes.map((note) => (
                  <li key={note} className="flex gap-3.5 text-sm leading-relaxed text-mist">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-ruby" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
              {solution.source ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Pour aller plus loin</p>
                  <a
                    href={solution.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex items-start gap-2 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory transition-colors hover:text-ruby-bright"
                  >
                    {solution.sourceLabel}
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-ruby transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </>
              ) : (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Sur mesure</p>
                  <p className="mt-3 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory">
                    Une architecture adaptée à votre site
                  </p>
                </>
              )}
              <p className="mt-4 text-sm leading-relaxed text-mist">
                Prix, disponibilité et configuration établis sur devis selon votre contexte.
              </p>
              <Link
                to={`/contact?solution=${solution.slug}`}
                className="group mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright transition-colors hover:text-ivory"
              >
                Demander un devis
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Autres solutions */}
      {otherSolutions.length > 0 && (
        <section className="border-t border-white/[0.07] bg-carbon py-16 sm:py-20">
          <div className="container-x">
            <div className="eyebrow-dot">
              <span>Autres secteurs</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Autres <span className="text-outline">solutions.</span>
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {otherSolutions.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.06} className="h-full">
                  <SolutionCard solution={item} variant="compact" />
                </Reveal>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/boutique/solutions"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Toutes les solutions
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTASection
        kicker={`Un projet ${solution.shortName.toLowerCase()} ?`}
        title={
          <>
            Construisons votre architecture <span className="text-ruby-gradient">sur mesure.</span>
          </>
        }
        text={`Décrivez votre contexte (sites, postes, lignes, applications) : nous vous proposons les produits et services adaptés à votre solution « ${solution.name} ».`}
      />
    </>
  );
}
