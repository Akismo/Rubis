import type { Key } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Collection } from '../../data/shop-types';
import { productsInCollection } from '../../data/shop';
import Stage from './Stage';

interface CollectionCardProps {
  collection: Collection;
  variant?: 'default' | 'compact';
  key?: Key;
}

/** Carte de collection constructeur : visuel de gamme sur scène studio + chiffres clés. */
export default function CollectionCard({ collection, variant = 'default' }: CollectionCardProps) {
  const count = productsInCollection(collection).length;

  if (variant === 'compact') {
    return (
      <Link
        to={`/boutique/collections/${collection.slug}`}
        className="group flex h-full items-stretch overflow-hidden rounded-2xl border border-white/10 bg-night/60 transition-all duration-500 hover:border-ruby/45 hover:bg-night"
      >
        <Stage
          theme={collection.stage}
          src={collection.heroImage}
          alt={collection.heroImageAlt}
          className="w-[36%] shrink-0 sm:w-[42%]"
          padded
        />
        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ruby-bright">
            {collection.brand} <span className="text-mist/60">·</span> {collection.category}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold leading-tight tracking-[-0.015em] text-ivory sm:text-xl">
            {collection.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-mist">{collection.tagline}</p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-3.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist/75">
              {count} modèles
            </span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-ivory/75 transition-all duration-300 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/boutique/collections/${collection.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon transition-all duration-500 hover:-translate-y-1 hover:border-ruby/45 hover:shadow-[0_34px_80px_-44px_rgba(232,29,37,0.6)]"
    >
      <div className="relative">
        <Stage
          theme={collection.stage}
          src={collection.heroImage}
          alt={collection.heroImageAlt}
          className="aspect-[16/10] w-full sm:aspect-[16/9]"
        />
        <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory backdrop-blur-md sm:left-5 sm:top-5">
          <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
          {collection.brand} · {collection.category}
        </span>
        <span className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-night/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-md sm:right-5 sm:top-5">
          {count} modèles
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-ruby-bright">
          {collection.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ivory sm:text-[1.75rem]">
          {collection.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-mist">{collection.tagline}</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/[0.07] pt-5">
          {collection.stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-xl font-bold leading-none tracking-[-0.02em] text-ivory">
                {stat.value}
              </dd>
              <dd className="mt-1.5 text-[11.5px] leading-snug text-mist">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ruby-bright">
          Découvrir la collection
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
