import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { getExpertise, productRender, productVisual, type Product } from '../data/catalog';

interface ProductCardProps {
  product: Product;
  delay?: number;
}

/** Carte produit du catalogue : photo réelle de l'expertise + vignette du rendu 3D signature. */
export default function ProductCard({ product }: ProductCardProps) {
  const expertise = getExpertise(product.expertise);
  const visual = productVisual(product);

  return (
    <Link
      to={`/boutique/produits/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.025] transition-all duration-500 hover:-translate-y-1 hover:border-ruby/45 hover:bg-white/[0.04]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          className="h-full w-full object-cover opacity-85 transition-all duration-[1.1s] ease-out group-hover:scale-[1.06] group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/25 to-night/10" />

        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md">
          <span className="text-ruby">{expertise.index}</span>
          {expertise.title}
        </span>

        <span className="absolute bottom-3 right-4 overflow-hidden rounded-xl border border-white/15 bg-night/55 p-1 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
          <img src={productRender(product)} alt="" loading="lazy" className="h-12 w-10 rounded-lg object-cover" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{product.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.highlights.slice(0, 2).map((highlight) => (
            <span
              key={highlight.label}
              className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ivory/70"
            >
              {highlight.value}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright">
          Voir la fiche
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
