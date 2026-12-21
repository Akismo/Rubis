import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Collection } from '../../data/shop-types';
import { getShopProduct } from '../../data/shop';

interface CompareTableProps {
  collection: Collection;
  /** Slug du produit actuellement affiché : sa colonne est mise en avant. */
  currentSlug?: string;
}

/** Tableau comparatif des modèles d'une collection (défilement horizontal sur mobile). */
export default function CompareTable({ collection, currentSlug }: CompareTableProps) {
  const { columns, rows } = collection.compare;

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-carbon">
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
          Comparatif <span className="text-ruby">·</span> {collection.shortName}
        </p>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mist/70 sm:block">
          Prix & disponibilité sur devis
        </p>
      </div>

      <div
        role="region"
        aria-label={`Comparatif des modèles ${collection.name}`}
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className="w-full border-separate border-spacing-0 text-left align-top">
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-20 w-[168px] min-w-[150px] border-b border-white/10 bg-[#101018] px-4 py-5 align-bottom font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-mist sm:w-[190px] sm:px-5"
              >
                Modèle
              </th>
              {columns.map((column) => {
                const product = getShopProduct(column.slug);
                const isCurrent = column.slug === currentSlug;

                return (
                  <th
                    key={column.slug}
                    scope="col"
                    className={`min-w-[158px] border-b px-4 py-5 align-bottom ${
                      isCurrent ? 'border-ruby/70 bg-ruby/[0.09]' : 'border-white/10'
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                      {product?.brand}
                    </span>
                    <span className="mt-1 block font-display text-lg font-bold leading-tight tracking-[-0.01em] text-ivory">
                      {column.label}
                    </span>
                    {isCurrent ? (
                      <span className="mt-2.5 inline-flex rounded-full bg-ruby px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
                        Modèle affiché
                      </span>
                    ) : product ? (
                      <Link
                        to={`/boutique/produits/${product.slug}`}
                        className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ruby-bright transition-colors hover:text-ivory"
                      >
                        Voir la fiche
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-b border-white/[0.06] bg-carbon px-4 py-4 align-top text-[12px] font-medium leading-snug text-ivory/75 sm:px-5"
                >
                  {row.label}
                </th>
                {columns.map((column) => {
                  const isCurrent = column.slug === currentSlug;
                  return (
                    <td
                      key={column.slug}
                      className={`border-b border-white/[0.06] px-4 py-4 align-top text-[13px] leading-snug ${
                        isCurrent ? 'bg-ruby/[0.07] text-ivory' : 'text-ivory/80'
                      }`}
                    >
                      {row.values[column.slug] ?? '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="border-t border-white/[0.07] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mist/70 xl:hidden">
        Faites défiler horizontalement pour comparer les modèles.
      </p>
    </div>
  );
}
