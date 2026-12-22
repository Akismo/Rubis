import type { Key } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getShopProduct } from '../../data/shop';
import type { ShopSolution } from '../../data/shop-types';

interface SolutionCardProps {
  solution: ShopSolution;
  variant?: 'default' | 'compact';
  key?: Key;
}

/** Carte d'une solution sectorielle (page Solutions, fiche produit, pages secteur). */
export default function SolutionCard({ solution, variant = 'default' }: SolutionCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/boutique/solutions/${solution.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-white/10 bg-night/60 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-ruby/45 hover:bg-night"
      >
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ruby-bright">
          {solution.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ivory">
          {solution.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-mist">{solution.tagline}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ruby-bright">
          Voir la solution
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    );
  }

  const productNames = solution.products
    .map((slug) => getShopProduct(slug)?.model)
    .filter(Boolean)
    .slice(0, 3);

  return (
    <Link
      to={`/boutique/solutions/${solution.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon transition-all duration-500 hover:-translate-y-1 hover:border-ruby/45 hover:shadow-[0_34px_80px_-44px_rgba(232,29,37,0.6)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={solution.image}
          alt={solution.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover opacity-80 transition-all duration-[1.1s] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/10" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
          {solution.shortName}
        </span>
        <span className="absolute bottom-4 left-4 right-4 text-[11px] text-ivory/70">{solution.sector}</span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ruby-bright">
          {solution.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ivory sm:text-2xl">
          {solution.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-mist">{solution.tagline}</p>

        {productNames.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {productNames.map((name) => (
              <span key={name} className="chip !text-[10px]">
                {name}
              </span>
            ))}
            {solution.products.length > productNames.length && (
              <span className="chip !text-[10px]">+{solution.products.length - productNames.length}</span>
            )}
          </div>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright">
          Découvrir la solution
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
