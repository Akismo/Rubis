import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileText, ShieldCheck, Wrench } from 'lucide-react';
import {
  CONTACT,
  ENGAGEMENTS,
  EXPERTISES,
  PRODUCTS,
  SCENARIOS,
  getProduct,
} from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const FEATURED_SLUGS = [
  'faisceaux-hertziens-point-a-point',
  'fibre-optique-et-backbone',
  'telephonie-ip-proprietaire',
  'affichage-dynamique',
];

const FEATURED = FEATURED_SLUGS.map((slug) => getProduct(slug)).filter(
  (product): product is NonNullable<typeof product> => Boolean(product)
);

export default function ShopPage() {
  return (
    <>
      <PageHero
        index="B"
        kicker="Boutique Rubis"
        title={
          <>
            Le catalogue de solutions, <span className="text-ruby-gradient">en un coup d’œil.</span>
          </>
        }
        text="Informatique, réseaux, télécoms, téléphonie IP et audiovisuel : parcourez les familles de solutions que nous fournissons, installons et configurons pour les entreprises, administrations et institutions."
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/boutique/produits" className="btn-primary group">
            Parcourir le catalogue
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
            Catalogue PDF
          </a>
        </div>
      </PageHero>

      {/* Repères */}
      <section className="border-b border-white/[0.07] bg-night" aria-label="Repères du catalogue">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            { value: String(PRODUCTS.length), label: 'familles de solutions' },
            { value: String(EXPERTISES.length), label: 'domaines d’expertises' },
            { value: '100 %', label: 'solutions clés en main' },
            { value: '1', label: 'interlocuteur dédié' },
          ].map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.06}
              className={`py-8 sm:py-10 ${index % 2 === 1 ? 'border-l border-white/[0.07] pl-5' : ''} ${
                index >= 2 ? 'border-t border-white/[0.07] lg:border-t-0' : ''
              } ${index === 2 ? 'lg:border-l lg:border-white/[0.07] lg:pl-7' : ''} ${index === 1 ? 'lg:pl-7' : ''}`}
            >
              <p className="font-display text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">
                {item.value.includes('%') ? (
                  <>
                    {item.value.replace('%', '')}
                    <span className="text-ruby">%</span>
                  </>
                ) : (
                  <span className={index === 0 || index === 1 ? 'text-ruby' : undefined}>{item.value}</span>
                )}
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mist sm:text-[11px]">{item.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Catégories */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="01"
            kicker="Explorer par expertise"
            title={
              <>
                Cinq univers, <span className="text-outline">un catalogue complet.</span>
              </>
            }
            text="Choisissez un domaine pour filtrer les familles de solutions correspondantes."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISES.map((expertise, index) => {
              const count = PRODUCTS.filter((product) => product.expertise === expertise.id).length;
              return (
                <Reveal key={expertise.id} delay={index * 0.06} className="h-full">
                  <Link
                    to={`/boutique/produits?cat=${expertise.id}`}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-carbon transition-all duration-500 hover:-translate-y-1 hover:border-ruby/45 ${
                      index === 0 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className={`relative overflow-hidden ${index === 0 ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
                      <img
                        src={expertise.image}
                        alt={expertise.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition-all duration-[1.3s] ease-out group-hover:scale-[1.06] group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-carbon via-night/30 to-night/10" />
                      <span className="text-outline absolute right-5 top-2 font-display text-6xl font-bold leading-none opacity-75">
                        {expertise.index}
                      </span>
                      <span className="absolute bottom-4 right-5 overflow-hidden rounded-xl border border-white/15 bg-night/55 p-1 backdrop-blur-md">
                        <img src={expertise.render} alt="" loading="lazy" className="h-14 w-11 rounded-lg object-cover" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{expertise.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-mist">{expertise.short}</p>
                      <span className="mt-6 inline-flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/70">
                          {count} {count > 1 ? 'familles de solutions' : 'famille de solutions'}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-ivory/75 transition-all duration-300 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}

            <Reveal delay={0.3} className="h-full">
              <a
                href={CONTACT.catalogue}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between overflow-hidden rounded-[1.6rem] border border-dashed border-white/20 bg-white/[0.02] p-7 transition-all duration-500 hover:border-ruby/60 hover:bg-ruby/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-ruby/40 bg-ruby/10 text-ruby">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">PDF</span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em]">
                    Le catalogue complet, à télécharger.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Toutes les expertises et solutions détaillées, page après page.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ruby-bright">
                    Ouvrir le catalogue
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Solutions phares */}
      <section className="relative border-y border-white/[0.07] bg-carbon py-24 sm:py-28">
        <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="container-x relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="02"
              kicker="Sélection du catalogue"
              title={
                <>
                  Quelques familles <span className="text-ruby-gradient">à découvrir.</span>
                </>
              }
            />
            <Reveal delay={0.08}>
              <Link to="/boutique/produits" className="btn-outline group">
                Voir les {PRODUCTS.length} familles
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURED.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.07} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accompagnement */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              index="03"
              kicker="Au-delà du catalogue"
              title={
                <>
                  Nous ne livrons pas des boîtes : <span className="text-outline">nous mettons en service.</span>
                </>
              }
              text="Chaque famille de solutions peut être prise en charge de bout en bout, de l’étude à la maintenance."
            />
            <Reveal delay={0.1} className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <p className="text-sm leading-relaxed text-ivory/85">
                Les prix et les configurations dépendent de votre contexte : nombre de sites, volumétrie, niveau de
                service attendu. Chaque demande fait l’objet d’un devis personnalisé.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary group !px-5 !py-3 !text-[11px]">
                  Demander un devis
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/portfolio" className="btn-outline !px-5 !py-3 !text-[11px]">
                  Voir les scénarios
                </Link>
              </div>
            </Reveal>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/10 sm:grid-cols-2">
            {ENGAGEMENTS.map((item, index) => {
              const Icon = index === 2 ? Wrench : ShieldCheck;
              return (
                <Reveal key={item.index} delay={index * 0.06} className="bg-night">
                  <li className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/70">{item.index}</span>
                    </div>
                    <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.01em]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist">{item.text}</p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Renvoi scénarios */}
      <section className="pb-8">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              {SCENARIOS.length} scénarios d’application à explorer
            </p>
            <Link to="/portfolio" className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ivory transition-colors hover:text-ruby-bright">
              Scénarios & cas d’application
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
