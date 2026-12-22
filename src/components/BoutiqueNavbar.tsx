import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, Search } from 'lucide-react';
import { CONTACT } from '../data/catalog';

const LINKS = [
  { name: 'Catalogue produits', href: '/boutique/produits' },
  { name: 'Solutions', href: '/boutique/solutions' },
  { name: 'Certifications', href: '/boutique/certifications' },
];

/** Sous-navigation de la boutique : onglets, recherche et accès au catalogue PDF. */
export default function BoutiqueNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');

  useEffect(() => {
    setQuery(params.get('q') ?? '');
  }, [params, location.pathname]);

  const isActive = (href: string) => {
    if (href === '/boutique/produits') {
      return (
        location.pathname === href ||
        location.pathname.startsWith('/boutique/produits/') ||
        location.pathname.startsWith('/boutique/collections/')
      );
    }
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/boutique/produits?q=${encodeURIComponent(trimmed)}` : '/boutique/produits');
  };

  return (
    <nav
      aria-label="Navigation de la boutique"
      className="sticky top-16 z-40 border-b border-white/[0.07] bg-night/90 backdrop-blur-xl md:top-[72px]"
    >
      <div className="container-x flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
          {LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                  active ? 'text-ivory' : 'text-mist hover:text-ivory'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="boutique-tab"
                    className="absolute inset-0 rounded-full border border-ruby/45 bg-ruby/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{link.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <form onSubmit={handleSubmit} role="search" className="relative min-w-0 flex-1 lg:w-72 lg:flex-none">
            <label htmlFor="boutique-search" className="sr-only">
              Rechercher dans le catalogue
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist/70"
              aria-hidden="true"
            />
            <input
              id="boutique-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un produit, une solution…"
              className="h-10 w-full rounded-full border border-white/12 bg-white/[0.04] pl-10 pr-4 text-[13px] text-ivory outline-none transition-colors placeholder:text-mist/50 focus:border-ruby/70 focus:bg-white/[0.07]"
            />
          </form>

          <a
            href={CONTACT.catalogue}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/80 transition-colors hover:border-ruby/50 hover:text-ivory sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-ruby" aria-hidden="true" />
            Catalogue PDF
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}
