import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { getCollection, otherCollections, productsInCollection } from '../data/shop';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CollectionCard from '../components/shop/CollectionCard';
import CompareTable from '../components/shop/CompareTable';
import ShopProductCard from '../components/shop/ShopProductCard';
import Stage from '../components/shop/Stage';

export default function CollectionPage() {
  const { id } = useParams();
  const collection = getCollection(id);

  if (!collection) {
    return (
      <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="text-outline font-display text-7xl font-bold leading-none">404</span>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
          Cette collection n’est pas (ou plus) disponible.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
          Le lien est peut-être incomplet. Retrouvez toutes les collections et les produits constructeurs dans la
          boutique.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/boutique/produits" className="btn-primary">
            Retour à la boutique
          </Link>
          <Link to="/contact" className="btn-outline">
            Nous contacter
          </Link>
        </div>
      </section>
    );
  }

  const products = productsInCollection(collection);
  const others = otherCollections(collection.slug);
  const modules = collection.modules;
  const apps = collection.apps;

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="border-b border-white/[0.07] bg-carbon/60">
        <div className="container-x flex items-center gap-2 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
          <Link to="/boutique/produits" className="transition-colors hover:text-ivory">
            Boutique
          </Link>
          <span aria-hidden="true">/</span>
          <span>Collections</span>
          <span aria-hidden="true">/</span>
          <span className="truncate text-ivory/80" aria-current="page">
            {collection.name}
          </span>
        </div>
      </div>

      {/* Héro collection */}
      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-ruby/[0.12] blur-[150px]"
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1fr_1.04fr] lg:items-center lg:gap-14">
          <Reveal>
            <div className="eyebrow-dot">
              <span className="text-ruby">{collection.brand}</span>
              <span className="h-px w-7 bg-white/20" aria-hidden="true" />
              <span>{collection.category}</span>
            </div>
            <h1 className="mt-5 font-display text-[2.4rem] font-bold leading-[0.98] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[4rem]">
              <span className="text-ruby-gradient">{collection.shortName}</span>
            </h1>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mist">{collection.name}</p>
            <p className="mt-5 font-display text-lg font-semibold leading-snug text-ivory sm:text-xl">
              {collection.tagline}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-mist sm:text-base">{collection.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#gamme" className="btn-primary group">
                Voir les {products.length} modèles
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a href="#comparatif" className="btn-outline">
                Comparer les modèles
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 px-2 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:text-ruby-bright"
              >
                Demander un devis
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
              <Stage
                theme={collection.stage}
                src={collection.heroImage}
                alt={collection.heroImageAlt}
                loading="eager"
                className="aspect-[4/3] w-full"
              >
                <span className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                  {collection.brand}
                </span>
                <span className="absolute right-5 top-5 z-20 rounded-full border border-white/15 bg-night/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                  {products.length} modèles
                </span>
              </Stage>
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-mist/70">
              Visuel de gamme officiel {collection.brand}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="border-y border-white/[0.07] bg-carbon">
        <div className="container-x grid grid-cols-2 gap-px bg-white/[0.07] lg:grid-cols-4">
          {collection.stats.map((stat) => (
            <div key={stat.label} className="min-w-0 bg-carbon px-5 py-7 sm:px-7 sm:py-8">
              <p className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-ivory sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[13px] leading-snug text-mist">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* La gamme */}
      <section id="gamme" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="La gamme"
            title={
              <>
                {products.length} modèles, <span className="text-outline">un pour chaque usage.</span>
              </>
            }
            text={collection.description}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 0.07} className="h-full">
                <ShopProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Points forts de la gamme */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="Ce qui distingue la gamme"
            title={
              <>
                Les fondamentaux, <span className="text-ruby-gradient">modèle après modèle.</span>
              </>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {collection.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={(index % 2) * 0.08}>
                <article className="flex h-full gap-5 rounded-2xl border border-white/10 bg-night/60 p-6 sm:p-7">
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-ruby">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist">{pillar.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparatif */}
      <section id="comparatif" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="Comparatif"
            title={
              <>
                Comparer les modèles <span className="text-outline">côte à côte.</span>
              </>
            }
            text={
              collection.category === 'Serveur'
                ? 'Processeurs, mémoire, stockage, alimentation : retrouvez les différences clés entre les modèles de la gamme. Les valeurs proviennent des fiches techniques officielles.'
                : 'Écran, lignes SIP, connectivité, interfaces : retrouvez les différences clés entre les modèles de la gamme. Les valeurs proviennent des fiches techniques officielles.'
            }
          />
          <Reveal className="mt-10">
            <CompareTable collection={collection} />
          </Reveal>
        </div>
      </section>

      {/* Modules & options */}
      {modules && (
        <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
          <div className="container-x">
            <SectionHeading
              kicker="Options"
              title={
                <>
                  {modules.title.replace(/\.$/, '')} <span className="text-outline">pour chaque besoin.</span>
                </>
              }
              text={modules.intro}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {modules.items.map((item, index) => (
                <Reveal key={item.name} delay={(index % 3) * 0.07} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-night/60">
                    {item.image ? (
                      <Stage
                        theme={collection.stage}
                        src={item.image}
                        alt={`Module ${item.name}`}
                        className="aspect-[16/10] w-full"
                      />
                    ) : null}
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-ivory">{item.name}</h3>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ruby-bright">
                        {item.detail}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-mist">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Applications */}
      {apps && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <SectionHeading
              kicker="Applications"
              title={
                <>
                  {apps.title.replace(/\.$/, '')} <span className="text-outline">au quotidien.</span>
                </>
              }
              text={apps.intro}
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {apps.items.map((app, index) => (
                <Reveal key={app.name} delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
                    <Stage
                      theme={collection.stage}
                      src={app.image}
                      alt={`${app.name} — ${collection.brand}`}
                      className="aspect-[16/10] w-full"
                    />
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-ivory sm:text-2xl">
                        {app.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mist sm:text-[15px]">{app.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Notes & sources */}
      <section className="border-t border-white/[0.07] bg-carbon py-16 sm:py-20">
        <div className="container-x grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
          <Reveal>
            <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6 sm:p-8">
              <div className="eyebrow-dot">
                <span>À savoir</span>
              </div>
              <ul className="mt-5 space-y-4">
                {collection.notes.map((note) => (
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
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Source officielle</p>
              <a
                href={collection.source}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-start gap-2 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory transition-colors hover:text-ruby-bright"
              >
                {collection.sourceLabel}
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-ruby transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                Prix, disponibilité et configuration établis sur devis selon votre contexte.
              </p>
              <Link
                to="/contact"
                className="group mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright transition-colors hover:text-ivory"
              >
                Demander un devis
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Autre collection */}
      {others.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="container-x">
            <div className="eyebrow-dot">
              <span>Découvrir aussi</span>
            </div>
            <div className="mt-6 grid max-w-3xl gap-5">
              {others.map((other) => (
                <CollectionCard key={other.slug} collection={other} variant="compact" />
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/boutique/produits"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Retour à toute la boutique
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTASection
        kicker={`Un projet ${collection.brand} ?`}
        title={
          <>
            Choisissons ensemble <span className="text-ruby-gradient">le bon modèle.</span>
          </>
        }
        text={`Décrivez-nous votre besoin (nombre de postes, lignes, sites) : nous vous recommandons le modèle ${collection.brand} adapté et établissons un devis complet.`}
      />
    </>
  );
}
