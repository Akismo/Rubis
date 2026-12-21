import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ShopProduct } from '../../data/shop-types';
import Stage from './Stage';

interface ShopProductCardProps {
  product: ShopProduct;
  /** Affiche le nom de la collection au-dessus du modèle (utile hors page collection). */
  showCollection?: boolean;
  collectionLabel?: string;
}

/** Carte produit de la boutique : visuel détouré sur scène studio + chiffres clés. */
export default function ShopProductCard({
  product,
  showCollection = false,
  collectionLabel,
}: ShopProductCardProps) {
  const [cover] = product.images;

  return (
    <Link
      to={`/boutique/produits/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-carbon transition-all duration-500 hover:-translate-y-1 hover:border-ruby/45 hover:shadow-[0_30px_70px_-40px_rgba(232,29,37,0.55)]"
    >
      <div className="relative">
        <Stage
          theme={product.stage}
          src={cover.src}
          alt={cover.alt}
          className="aspect-[4/3] w-full transition-transform duration-700"
        />
        <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
          {product.brand}
        </span>
        <span className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-night/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ruby-bright">
          {showCollection && collectionLabel ? `${collectionLabel} · ` : ''}
          {product.positioning}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ivory">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{product.tagline}</p>

        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {product.keySpecs.map((spec) => (
            <div key={spec.label} className="min-w-0 bg-carbon px-3.5 py-3">
              <dt className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-mist/75">
                {spec.label}
              </dt>
              <dd className="mt-1 font-display text-[13px] font-semibold leading-snug text-ivory">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright">
            Voir la fiche
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist/70">Sur devis</span>
        </div>
      </div>
    </Link>
  );
}
