import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, MessageSquare } from 'lucide-react';
import { CONTACT } from '../../data/catalog';
import {
  getCollection,
  relatedShopProducts,
  shopMailtoHref,
  shopPhotoNote,
  shopQuoteHref,
  shopWhatsAppHref,
  solutionsForProduct,
} from '../../data/shop';
import type { ShopProduct } from '../../data/shop-types';
import CTASection from '../CTASection';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import CompareTable from './CompareTable';
import ShopProductCard from './ShopProductCard';
import SolutionCard from './SolutionCard';
import Stage from './Stage';

interface ShopProductDetailProps {
  product: ShopProduct;
}

/** Fiche produit constructeur : galerie studio, chiffres clés, caractéristiques et comparatif. */
export default function ShopProductDetail({ product }: ShopProductDetailProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [product.slug]);

  const collection = getCollection(product.collection);

  if (!collection) return null;

  const images = product.images;
  const current = images[Math.min(active, images.length - 1)];
  const related = relatedShopProducts(product, 3);
  const solutions = solutionsForProduct(product.slug);

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="border-b border-white/[0.07] bg-carbon/60">
        <div className="container-x flex items-center gap-2 overflow-hidden py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
          <Link to="/boutique/produits" className="shrink-0 transition-colors hover:text-ivory">
            Boutique
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/boutique/collections/${collection.slug}`}
            className="shrink-0 transition-colors hover:text-ivory"
          >
            {collection.shortName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-ivory/80" aria-current="page">
            {product.model}
          </span>
        </div>
      </div>

      {/* Héro produit */}
      <section className="relative overflow-hidden pb-16 pt-8 sm:pb-20 sm:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-ruby/[0.12] blur-[150px]"
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          {/* Galerie */}
          <Reveal>
            <Stage
              theme={product.stage}
              src={current.src}
              alt={current.alt}
              loading="eager"
              className="aspect-[4/3] w-full rounded-[1.75rem] border border-white/10"
            >
              <span className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                {product.brand} · {product.category}
              </span>
              <span className="absolute bottom-5 left-5 z-20 rounded-full border border-white/15 bg-night/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md">
                {current.label}
              </span>
              {images.length > 1 && (
                <span className="absolute bottom-5 right-5 z-20 rounded-full border border-white/15 bg-night/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ivory/80 backdrop-blur-md">
                  {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </span>
              )}
            </Stage>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Afficher le visuel : ${image.label}`}
                    aria-pressed={index === active}
                    className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ${
                      index === active ? 'border-ruby ring-2 ring-ruby/30' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <Stage theme={product.stage} src={image.src} alt="" className="aspect-[4/3] w-full" />
                    <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-night/95 via-night/75 to-transparent px-2 pb-1.5 pt-4 text-left font-mono text-[9px] uppercase tracking-[0.1em] text-ivory/90">
                      {image.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <p className="mt-4 text-[12px] leading-relaxed text-mist/70">{shopPhotoNote(product)}</p>
          </Reveal>

          {/* Informations produit */}
          <Reveal delay={0.08}>
            <div className="eyebrow-dot">
              <span className="text-ruby">{product.brand}</span>
              <span className="h-px w-7 bg-white/20" aria-hidden="true" />
              <Link to={`/boutique/collections/${collection.slug}`} className="transition-colors hover:text-ivory">
                {collection.shortName}
              </Link>
            </div>

            <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-[2.7rem] lg:text-[3rem]">
              {product.name}
            </h1>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="chip">{product.category}</span>
              <span className="chip">{product.positioning}</span>
            </div>

            <p className="mt-4 font-display text-lg font-semibold leading-snug text-ruby-bright sm:text-xl">
              {product.tagline}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-mist sm:text-base">{product.summary}</p>

            {/* Chiffres clés */}
            <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {product.keySpecs.map((spec) => (
                <div key={spec.label} className="min-w-0 bg-carbon p-4 sm:p-5">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">{spec.label}</dt>
                  <dd className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-ivory sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <span key={badge} className="chip">
                  {badge}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to={shopQuoteHref(product)} className="btn-primary group">
                Demander un devis
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href={shopWhatsAppHref(product)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageSquare className="h-4 w-4 text-[#3ddc84]" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={product.datasheet} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
                Fiche technique PDF
              </a>
            </div>
            <p className="mt-4 text-[12.5px] leading-relaxed text-mist/75">
              Prix et configuration établis sur devis, selon le contexte et les quantités. Vous pouvez aussi écrire à{' '}
              <a
                href={shopMailtoHref(product)}
                className="text-ivory/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-ruby-bright"
              >
                {CONTACT.email}
              </a>{' '}
              ou appeler le {CONTACT.phoneStandard}.
            </p>

            <Link
              to={`/boutique/collections/${collection.slug}`}
              className="group mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:text-ruby-bright"
            >
              Toute la collection {collection.shortName}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Points clés */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            kicker="Points clés"
            title={
              <>
                Pourquoi choisir <span className="text-ruby-gradient">le {product.model} ?</span>
              </>
            }
            text={`Les points différenciants du ${product.model} présentés dans la documentation officielle ${product.brand}.`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {product.highlights.map((highlight, index) => (
              <Reveal key={highlight.title} delay={(index % 4) * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-night/60 p-6">
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-ruby">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory">
                    {highlight.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{highlight.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Caractéristiques techniques */}
      <section id="caracteristiques" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker="Caractéristiques techniques"
              title={
                <>
                  La fiche, <span className="text-outline">en détail.</span>
                </>
              }
            />
            <div className="flex shrink-0 flex-wrap gap-3 lg:pb-1.5">
              <a
                href={product.datasheet}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-5 !py-3 !text-[11px]"
              >
                <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
                Fiche officielle {product.brand} (PDF)
              </a>
            </div>
          </div>

          <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
            {product.specs.map((group, groupIndex) => (
              <Reveal key={group.title} delay={(groupIndex % 2) * 0.06}>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                  <h3 className="flex items-center gap-3 font-display text-xl font-bold tracking-[-0.015em] text-ivory">
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-ruby">
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                    {group.title}
                  </h3>
                  <dl className="mt-5">
                    {group.rows.map((row, rowIndex) => (
                      <div
                        key={`${row.label}-${rowIndex}`}
                        className="grid gap-1 border-t border-white/[0.07] py-3.5 first:border-t-0 first:pt-0 lg:grid-cols-[minmax(0,158px)_minmax(0,1fr)] lg:gap-4"
                      >
                        <dt className="text-[12px] font-medium leading-snug text-mist">{row.label}</dt>
                        <dd className="text-[13.5px] leading-relaxed text-ivory/90">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-4xl text-[12px] leading-relaxed text-mist/70">
            Source :{' '}
            <a
              href={product.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory/80 underline decoration-white/20 underline-offset-4 transition-colors hover:text-ruby-bright"
            >
              {product.sourceLabel}
            </a>{' '}
            — {product.datasheetLabel}. Caractéristiques susceptibles d’évoluer selon la version firmware ;
            confirmez la configuration exacte (alimentation, modules, accessoires) lors de votre demande de devis.
          </p>
        </div>
      </section>

      {/* Comparatif dans la gamme */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              kicker="Comparer dans la gamme"
              title={
                <>
                  Le {product.model} <span className="text-outline">face à ses pairs.</span>
                </>
              }
              text={`Comparez le ${product.model} aux autres modèles de la collection ${collection.name}.`}
            />
            <Link
              to={`/boutique/collections/${collection.slug}`}
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
            >
              Voir la collection
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <Reveal className="mt-10">
            <CompareTable collection={collection} currentSlug={product.slug} />
          </Reveal>
        </div>
      </section>

      {/* Ce produit dans nos solutions sectorielles */}
      {solutions.length > 0 && (
        <section className="border-t border-white/[0.07] bg-carbon py-20 sm:py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                kicker="Ce produit dans nos solutions"
                title={
                  <>
                    Le {product.model} <span className="text-outline">dans une architecture complète.</span>
                  </>
                }
                text="Découvrez comment ce produit s’intègre dans nos solutions par secteur, aux côtés des autres équipements de la boutique."
              />
              <Link
                to="/boutique/solutions"
                className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                Toutes les solutions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {solutions.map((solution, index) => (
                <Reveal key={solution.slug} delay={(index % 3) * 0.06} className="h-full">
                  <SolutionCard solution={solution} variant="compact" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Autres modèles */}
      {related.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="eyebrow-dot">
                  <span>À découvrir aussi</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                  Autres <span className="text-outline">modèles.</span>
                </h2>
              </div>
              <Link
                to="/boutique/produits"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Toute la boutique
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.07} className="h-full">
                  <ShopProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        kicker={`Un projet ${product.brand} ?`}
        title={
          <>
            Parlons de votre équipement, <span className="text-ruby-gradient">nous ferons le reste.</span>
          </>
        }
        text={`Décrivez votre besoin (nombre de postes, lignes, sites) pour « ${product.name} » : nous revenons vers vous avec un devis adapté.`}
      />
    </>
  );
}
