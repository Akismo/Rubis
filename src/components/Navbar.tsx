import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, MessageSquare, Moon, Phone, Sun, X } from 'lucide-react';
import { CONTACT, MEDIA } from '../data/catalog';
import { useTheme } from '../lib/theme';

interface NavChild {
  name: string;
  href: string;
  hint: string;
}

interface NavLink {
  name: string;
  href: string;
  dropdown?: NavChild[];
}

const NAV_LINKS: NavLink[] = [
  { name: 'Accueil', href: '/' },
  { name: 'À propos', href: '/about' },
  { name: 'Expertises', href: '/services' },
  { name: 'Réalisations', href: '/portfolio' },
  {
    name: 'Boutique',
    href: '/boutique/produits',
    dropdown: [
      { name: 'Catalogue produits', href: '/boutique/produits', hint: 'Produits constructeurs & familles de solutions' },
      { name: 'Solutions par secteur', href: '/boutique/solutions', hint: 'Santé, hôtellerie, éducation, industrie' },
      { name: 'Fanvil V Series', href: '/boutique/collections/fanvil-v-series', hint: 'Téléphones IP · 6 modèles' },
      { name: 'Fanvil Medical Solution', href: '/boutique/collections/fanvil-medical', hint: 'Appel infirmière & soins · 8 produits' },
      { name: 'Fanvil Educational Solution', href: '/boutique/collections/fanvil-education', hint: 'Interphonie, diffusion & campus · 8 produits' },
      { name: 'Zycoo CooVox T-Series', href: '/boutique/collections/zycoo-coovox-t-series', hint: 'Autocommutateurs IP · 5 modèles' },
      { name: 'Dell PowerEdge', href: '/boutique/collections/dell-poweredge', hint: 'Serveurs rack & tour · 5 modèles' },
      { name: 'HPE ProLiant Gen11', href: '/boutique/collections/hpe-proliant', hint: 'Serveurs rack & tour · 5 modèles' },
      { name: 'Certifications', href: '/boutique/certifications', hint: 'Normes & engagements' },
    ],
  },
  { name: 'Contact', href: '/contact' },
];

const isLinkActive = (pathname: string, href: string) => {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const logoSrc = theme === 'light' ? MEDIA.logoRed : MEDIA.logoLight;
  const themeActionLabel = theme === 'dark' ? 'Passer au thème jour' : 'Passer au thème nuit';
  const location = useLocation();
  const isBoutique = location.pathname.startsWith('/boutique');
  const compact = scrolled || isBoutique;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        compact || theme === 'light'
          ? 'border-b border-white/[0.07] bg-night/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-ruby via-ruby-bright to-ember"
      />

      <nav aria-label="Navigation principale" className="container-x">
        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled || isBoutique ? 'h-16 md:h-[72px]' : 'h-20 md:h-24'
          }`}
        >
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
            <Link to="/" className="group flex shrink-0 items-center" aria-label="Rubis Entreprises IRT — Accueil">
              <img
                src={logoSrc}
                alt="Rubis Entreprises IRT"
                width={452}
                height={185}
                className={`w-auto transition-all duration-500 ${compact ? 'h-8 md:h-9' : 'h-9 md:h-11'}`}
              />
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeActionLabel}
              title={themeActionLabel}
              data-theme-toggle="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ivory transition-all duration-300 hover:border-ruby/60 hover:bg-ruby/10 hover:text-ruby-bright active:scale-95"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(location.pathname, link.href);
              const hasDropdown = Boolean(link.dropdown);

              return (
                <li key={link.name} className="group relative">
                  <Link
                    to={link.href}
                    aria-current={active ? 'page' : undefined}
                    aria-haspopup={hasDropdown ? 'true' : undefined}
                    className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                      active ? 'text-ivory' : 'text-ivory/65 hover:text-ivory'
                    }`}
                  >
                    {link.name}
                    {hasDropdown && (
                      <ChevronDown
                        className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-ruby to-transparent"
                      />
                    )}
                  </Link>

                  {hasDropdown && (
                    <div className="invisible absolute left-0 top-full w-[340px] translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <div className="glass overflow-hidden rounded-2xl border border-white/10 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
                        {link.dropdown!.map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            className={`group/item flex items-center justify-between gap-4 rounded-xl px-4 py-3 transition-colors duration-300 ${
                              location.pathname === sub.href
                                ? 'bg-ruby/15 text-ivory'
                                : 'text-ivory/75 hover:bg-white/[0.06] hover:text-ivory'
                            }`}
                          >
                            <span>
                              <span className="block text-[13px] font-semibold">{sub.name}</span>
                              <span className="mt-0.5 block text-[11px] text-mist">{sub.hint}</span>
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-ruby opacity-0 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="group hidden items-center gap-2 rounded-full bg-ruby px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_34px_-12px_rgba(232,29,37,0.95)] transition-all duration-300 hover:bg-ruby-bright sm:inline-flex"
            >
              Demander un devis
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ivory transition-colors duration-300 hover:border-white/35 hover:bg-white/10 lg:hidden"
              onClick={() => setIsOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-night/95 backdrop-blur-2xl lg:hidden"
          >
            <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-ruby/20 blur-[120px]"
            />

            <div className="container-x relative flex h-20 items-center justify-between">
              <Link to="/" onClick={() => setIsOpen(false)} aria-label="Rubis Entreprises IRT — Accueil">
                <img src={logoSrc} alt="Rubis Entreprises IRT" width={452} height={185} className="h-9 w-auto" />
              </Link>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-ivory"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer le menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="no-scrollbar relative flex-1 overflow-y-auto px-5 pb-8 pt-4 sm:px-8">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/[0.07] py-4"
                  >
                    <Link
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-baseline gap-4"
                    >
                      <span className="font-mono text-[11px] text-ruby">0{index + 1}</span>
                      <span
                        className={`font-display text-[1.9rem] font-bold leading-none tracking-tight ${
                          isLinkActive(location.pathname, link.href) ? 'text-ruby-bright' : 'text-ivory'
                        }`}
                      >
                        {link.name}
                      </span>
                    </Link>

                    {link.dropdown && (
                      <div className="mt-3 grid grid-cols-2 gap-2 pl-8">
                        {link.dropdown.slice(1).map((sub) => (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            onClick={() => setIsOpen(false)}
                            className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-[12px] font-medium text-ivory/75 transition-colors hover:border-ruby/40 hover:text-ivory"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative border-t border-white/[0.07] px-5 py-5 sm:px-8">
              <div className="flex flex-col gap-3">
                <Link to="/contact" onClick={() => setIsOpen(false)} className="btn-primary w-full">
                  Demander un devis
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={CONTACT.phoneStandardHref}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist"
                  >
                    <Phone className="h-3.5 w-3.5 text-ruby" aria-hidden="true" />
                    {CONTACT.phoneStandard}
                  </a>
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#3ddc84]" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
