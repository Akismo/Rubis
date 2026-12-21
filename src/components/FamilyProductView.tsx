import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  FileText,
  MessageSquare,
} from 'lucide-react';
import {
  CONTACT,
  getExpertise,
  productImage,
  productVisual,
  relatedProducts,
  type Product,
} from '../data/catalog';
import { SHOP_COLLECTIONS_LIST } from '../data/shop';
import CTASection from './CTASection';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
import CollectionCard from './shop/CollectionCard';

interface FamilyProductViewProps {
  product: Product;
}

/** Fiche d'une famille de solutions du catalogue Rubis (couche « familles »). */
export default function FamilyProductView({ product }: FamilyProductViewProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [product.slug]);

  const expertise = getExpertise(product.expertise);
  const shots = [
    { src: productImage(product), alt: productVisual(product).alt, label: 'Photo' },
    ...expertise.gallery,
  ].filter((shot, index, all) => all.findIndex((item) => item.src === shot.src) === index);
  const current = shots[Math.min(active, shots.length - 1)];
  const related = relatedProducts(product, 3);
  const whatsappHref = `${CONTACT.whatsapp}?text=${encodeURIComponent(
    `Bonjour Rubis Entreprises IRT, je souhaite obtenir un devis pour : ${product.name}.`
  )}`;
  const shopCollections =
    product.expertise === 'telephonie'
      ? SHOP_COLLECTIONS_LIST.filter((collection) => collection.brandId === 'fanvil' || collection.brandId === 'zycoo')
      : [];

  return (
    <>
      {/* Fil d'Ariane */}
      <div className="border-b border-white/[0.07] bg-carbon/60">
        <div className="container-x flex items-center gap-2 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
          <Link to="/boutique/produits" className="transition-colors hover:text-ivory">
            Boutique
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span>Famille de solutions</span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="truncate text-ivory/80" aria-current="page">
            {product.name}
          </span>
        </div>
      </div>

      <section className="relative overflow-hidden pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-ruby/[0.12] blur-[150px]"
        />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          {/* Galerie */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
              <div className="relative aspect-[16/11] overflow-hidden">
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/10" />
                <span className="absolute left-5 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                  <span className="text-ruby">{expertise.index}</span>
                  {expertise.title}
                </span>
                <span className="absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/70">
                  {current.label}
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-3">
              {shots.map((shot, index) => (
                <button
                  key={shot.src + index}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Afficher le visuel : ${shot.label}`}
                  aria-pressed={index === active}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-xl border transition-all duration-300 ${
                    index === active ? 'border-ruby ring-2 ring-ruby/30' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-500 ${
                      index === active ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                    }`}
                  />
                  <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-night/95 to-transparent px-2 pb-1.5 pt-4 text-left font-mono text-[9px] uppercase tracking-[0.12em] text-ivory/85">
                    {shot.label}
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-4 text-[12px] leading-relaxed text-mist/70">
              Visuels d’illustration : photographies réelles et rendus 3D réalisés pour Rubis Entreprises IRT.
            </p>
          </Reveal>

          {/* Informations */}
          <Reveal delay={0.08}>
            <div className="eyebrow-dot">
              <span>Famille de solutions</span>
              <span className="h-px w-7 bg-white/20" aria-hidden="true" />
              <Link to={`/boutique/produits?cat=${expertise.id}`} className="transition-colors hover:text-ivory">
                {expertise.title}
              </Link>
            </div>

            <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-[2.7rem] lg:text-[3rem]">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-ruby-bright sm:text-xl">
              {product.tagline}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-mist sm:text-base">{product.description}</p>

            {/* Points clés */}
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {product.highlights.map((highlight, index) => (
                <div
                  key={highlight.label}
                  className={`bg-carbon p-4 sm:p-5 ${product.highlights.length % 2 === 1 && index === product.highlights.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">{highlight.label}</dt>
                  <dd className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-ivory">
                    {highlight.value}
                  </dd>
                </div>
              ))}
            </dl>

            {product.brands && product.brands.length > 0 && (
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Marques & constructeurs</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.brands.map((brand) => (
                    <span key={brand} className="chip">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to={`/contact?produit=${product.slug}`} className="btn-primary group">
                Demander un devis
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageSquare className="h-4 w-4 text-[#3ddc84]" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
                Catalogue PDF
              </a>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-mist/70">
              Prix et configuration établis sur devis, selon votre contexte et votre budget.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Prestations comprises + expertise */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="eyebrow-dot">
              <span>Ce que nous prenons en charge</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Une prestation <span className="text-ruby-gradient">clé en main.</span>
            </h2>
            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {product.includes.map((item, index) => (
                <Reveal key={item} delay={index * 0.05}>
                  <li className="flex h-full items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-[15px] leading-snug text-ivory/90">
                    <span className="font-mono text-[11px] text-ruby">{String(index + 1).padStart(2, '0')}</span>
                    <span className="flex-1">{item}</span>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ruby" aria-hidden="true" />
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-night">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={expertise.render}
                  alt={expertise.renderAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
                <span className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                  Vision 3D · {expertise.index}
                </span>
              </div>
              <div className="p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Expertise mobilisée</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">{expertise.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{expertise.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {expertise.groups.map((group) => (
                    <span key={group.title} className="chip">
                      {group.title}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/services#${expertise.id}`}
                  className="group mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory/85 transition-colors hover:text-ruby-bright"
                >
                  Découvrir l’expertise en détail
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Produits constructeurs liés à l'expertise téléphonie */}
      {shopCollections.length > 0 && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <div className="eyebrow-dot">
              <span className="text-ruby">{expertise.index}</span>
              <span className="h-px w-7 bg-white/20" aria-hidden="true" />
              <span>Produits constructeurs</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Les gammes que nous déployons <span className="text-outline">pour la téléphonie IP.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">
              Téléphones IP Fanvil V Series et autocommutateurs Zycoo CooVox T-Series : fiches techniques
              officielles, comparatifs et devis.
            </p>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {shopCollections.map((collection) => (
                <CollectionCard key={collection.slug} collection={collection} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Solutions associées */}
      {related.length > 0 && (
        <section className="border-t border-white/[0.07] bg-carbon py-20 sm:py-24">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="eyebrow-dot">
                  <span>Dans la même expertise</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                  Solutions <span className="text-outline">associées.</span>
                </h2>
              </div>
              <Link
                to={`/boutique/produits?cat=${expertise.id}`}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                Tout voir dans {expertise.title}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.07} className="h-full">
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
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
        kicker="Un projet autour de cette solution ?"
        title={
          <>
            Parlons de votre contexte, <span className="text-ruby-gradient">nous ferons le reste.</span>
          </>
        }
        text={`Décrivez-nous vos besoins pour « ${product.name} » : nous revenons vers vous avec une proposition adaptée.`}
      />
    </>
  );
}
