import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Building2,
  Cable,
  Check,
  FileText,
  Info,
  Mail,
  Radio,
  ShieldCheck,
  Wifi,
  Wrench,
} from 'lucide-react';
import { BRANDS, CONTACT } from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

/* -------------------------------------------------------------------------- */
/*  Certifications & normes                                                   */
/* -------------------------------------------------------------------------- */

const REPERES = [
  {
    icon: Wrench,
    title: 'Techniciens certifiés',
    text: 'Le déploiement, le paramétrage et la mise en service de vos équipements sont assurés par des techniciens certifiés.',
    source: 'Catalogue · Engagement 03',
  },
  {
    icon: Award,
    title: 'Constructeurs & partenaires certifiés',
    text: 'Équipements partenaires Zycoo, Grandstream et Fanvil ; constructeurs intégrés Alcatel-Lucent, Mitel Unify et Aastra.',
    source: 'Catalogue · Téléphonie IP',
  },
  {
    icon: Cable,
    title: 'Câblage cuivre conforme EN 50173',
    text: 'Cat5e, Cat6 et Cat6A, prises murales, brassage, certification et mesures : un réseau filaire conforme à la norme EN 50173.',
    source: 'Catalogue · Réseaux d’entreprises',
  },
  {
    icon: Radio,
    title: 'Fibre optique mesurée',
    text: 'Tiroirs et connecteurs LC / SC, soudure de fibre et mesures OTDR pour valider chaque liaison, jusqu’au backbone inter-bâtiment.',
    source: 'Catalogue · Réseaux d’entreprises',
  },
  {
    icon: Wifi,
    title: 'Sécurité sans fil WPA2 / WPA3',
    text: 'Étude de couverture radio, points d’accès professionnels, sécurité WPA2 / WPA3 et gestion centralisée.',
    source: 'Catalogue · Réseaux d’entreprises',
  },
  {
    icon: ShieldCheck,
    title: 'Haute disponibilité jusqu’à 99,99 %',
    text: 'Nos liaisons hertziennes point-à-point visent une haute disponibilité, avec des débits de quelques Mbps à plusieurs Gbps.',
    source: 'Catalogue · Télécommunications',
  },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        index="02"
        kicker="Certifications & normes"
        title={
          <>
            Nos repères de qualité, <span className="text-ruby-gradient">sans promesses en l’air.</span>
          </>
        }
        text="Normes, mesures et engagements cités dans notre catalogue. Cette page rassemble ce que nous pouvons affirmer — et ce que nous préférons documenter sur demande."
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/contact" className="btn-primary group">
            Demander les justificatifs
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
            Catalogue PDF
          </a>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            index="01"
            kicker="Repères qualité"
            title={
              <>
                Ce que nous <span className="text-outline">mettons en œuvre.</span>
              </>
            }
            text="Chaque élément ci-dessous est issu de notre catalogue et s’applique à la prestation correspondante."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REPERES.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(index % 3) * 0.07} className="h-full">
                  <SpotlightCard className="group flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-7 transition-colors duration-500 hover:border-ruby/40">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby transition-colors duration-500 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-7 font-display text-xl font-bold leading-snug tracking-[-0.015em]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{item.text}</p>
                    <p className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ruby/85">
                      {item.source}
                    </p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          {/* Transparence */}
          <Reveal className="mt-10">
            <div className="flex flex-col gap-6 rounded-[1.75rem] border border-white/10 bg-carbon p-7 sm:flex-row sm:items-start sm:p-9">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ruby/40 bg-ruby/10 text-ruby">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                  Une question sur un justificatif précis ?
                </h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-mist">
                  Notre catalogue ne liste pas de numéro de certification nominatif ni de diplôme. Si vous préparez un
                  appel d’offres ou un dossier fournisseur, dites-nous quelles pièces vous sont nécessaires : nous vous
                  transmettrons les justificatifs disponibles et les références des constructeurs concernés.
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {BRANDS.map((brand) => (
                    <li key={brand.name} className="flex items-start gap-2.5 text-sm text-ivory/85">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ruby" aria-hidden="true" />
                      <span>
                        <span className="font-semibold">{brand.name}</span>{' '}
                        <span className="text-mist">— {brand.kind.toLowerCase()}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary !px-5 !py-3 !text-[11px]">
                    Nous écrire
                  </Link>
                  <a href={CONTACT.emailHref} className="btn-outline !px-5 !py-3 !text-[11px]">
                    <Mail className="h-4 w-4 text-ruby" aria-hidden="true" />
                    {CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Raccourci vers la présentation de l'entreprise */}
          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              Envie de découvrir l’entreprise derrière ces engagements ?
            </p>
            <Link to="/about" className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-ivory transition-colors hover:text-ruby-bright">
              <Building2 className="h-4 w-4 text-ruby" aria-hidden="true" />
              À propos de Rubis Entreprises IRT
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
