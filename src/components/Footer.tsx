import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Globe, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { CONTACT, EXPERTISES, MEDIA } from '../data/catalog';
import { useTheme } from '../lib/theme';

const NAVIGATION = [
  { name: 'Accueil', href: '/' },
  { name: 'À propos', href: '/about' },
  { name: 'Expertises', href: '/services' },
  { name: 'Réalisations', href: '/portfolio' },
  { name: 'Boutique', href: '/boutique/produits' },
  { name: 'Contact', href: '/contact' },
];

export default function Footer() {
  const { theme } = useTheme();
  const logoSrc = theme === 'light' ? MEDIA.logoRed : MEDIA.logoLight;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-carbon">
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-ruby/[0.13] blur-[150px]"
      />

      <div className="container-x relative">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.25fr_0.7fr_0.9fr_1fr] lg:gap-10">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="Rubis Entreprises IRT — Accueil">
              <img
                src={logoSrc}
                alt="Rubis Entreprises IRT"
                width={452}
                height={185}
                className="h-10 w-auto"
                loading="lazy"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              {CONTACT.company} — fourniture de solutions technologiques complètes et intégration de solutions de
              communication unifiée pour les entreprises, administrations et institutions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-2.5 !text-[11px]">
                <MessageSquare className="h-3.5 w-3.5 text-[#3ddc84]" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-2.5 !text-[11px]">
                <FileText className="h-3.5 w-3.5 text-ruby" aria-hidden="true" />
                Catalogue PDF
              </a>
            </div>
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/70">Boutique</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ivory/70">
                <li>
                  <Link to="/boutique/solutions" className="transition-colors hover:text-ivory">
                    Solutions par secteur
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/fanvil-v-series" className="transition-colors hover:text-ivory">
                    Fanvil V Series
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/fanvil-medical" className="transition-colors hover:text-ivory">
                    Fanvil Medical Solution
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/fanvil-education" className="transition-colors hover:text-ivory">
                    Fanvil Educational Solution
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/zycoo-coovox-t-series" className="transition-colors hover:text-ivory">
                    Zycoo CooVox T-Series
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/dell-poweredge" className="transition-colors hover:text-ivory">
                    Dell PowerEdge
                  </Link>
                </li>
                <li>
                  <Link to="/boutique/collections/hpe-proliant" className="transition-colors hover:text-ivory">
                    HPE ProLiant Gen11
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-ruby">Navigation</h3>
            <ul className="mt-6 space-y-3.5">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    <span className="h-px w-0 bg-ruby transition-all duration-300 group-hover:w-4" aria-hidden="true" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-ruby">Expertises</h3>
            <ul className="mt-6 space-y-3.5">
              {EXPERTISES.map((expertise) => (
                <li key={expertise.id}>
                  <Link
                    to={`/services#${expertise.id}`}
                    className="group inline-flex items-baseline gap-3 text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    <span className="font-mono text-[10px] text-mist/60 group-hover:text-ruby">{expertise.index}</span>
                    {expertise.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-ruby">Contact</h3>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex gap-3.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <MapPin className="h-4 w-4 text-ruby" aria-hidden="true" />
                </span>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-ivory/70 transition-colors hover:text-ivory"
                >
                  {CONTACT.address}
                </a>
              </li>
              <li className="flex gap-3.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <Phone className="h-4 w-4 text-ruby" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1 text-ivory/70">
                  <a href={CONTACT.phoneStandardHref} className="transition-colors hover:text-ivory">
                    {CONTACT.phoneStandard}
                  </a>
                  <a href={CONTACT.mobileHref} className="transition-colors hover:text-ivory">
                    {CONTACT.mobile}
                  </a>
                  <a href={CONTACT.mobile2Href} className="transition-colors hover:text-ivory">
                    {CONTACT.mobile2}
                  </a>
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <Mail className="h-4 w-4 text-ruby" aria-hidden="true" />
                </span>
                <a href={CONTACT.emailHref} className="text-ivory/70 transition-colors hover:text-ivory">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-3.5">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <Globe className="h-4 w-4 text-ruby" aria-hidden="true" />
                </span>
                <a
                  href={CONTACT.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ivory/70 transition-colors hover:text-ivory"
                >
                  {CONTACT.website}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-7 text-[11px] text-mist/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.16em]">
            © {year} {CONTACT.company} — Tous droits réservés.
          </p>
          <p className="font-mono uppercase tracking-[0.16em]">
            {CONTACT.baseline} · Abidjan, Côte d’Ivoire
          </p>
        </div>
      </div>
    </footer>
  );
}
