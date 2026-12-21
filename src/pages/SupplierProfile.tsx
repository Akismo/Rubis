import { Link, useLocation } from 'react-router-dom';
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
import {
  APPROCHE,
  BRANDS,
  CONTACT,
  ENGAGEMENTS,
  EXPERTISES,
  MEDIA,
  STATS,
} from '../data/catalog';
import Counter from '../components/Counter';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

/* -------------------------------------------------------------------------- */
/*  Profil fournisseur                                                        */
/* -------------------------------------------------------------------------- */

function ProfileView() {
  const identity = [
    { label: 'Raison sociale', value: CONTACT.company },
    { label: 'Forme juridique', value: 'SARL' },
    { label: 'Adresse', value: CONTACT.address },
    { label: 'Standard', value: CONTACT.phoneStandard, href: CONTACT.phoneStandardHref },
    { label: 'Mobiles', value: `${CONTACT.mobile} · ${CONTACT.mobile2}`, href: CONTACT.mobileHref },
    { label: 'E-mails', value: `${CONTACT.email} · ${CONTACT.emailDirection} · ${CONTACT.emailSupport}` },
    { label: 'Site web', value: CONTACT.website, href: CONTACT.websiteHref },
  ];

  return (
    <>
      <PageHero
        index="02"
        kicker="Profil fournisseur"
        title={
          <>
            {CONTACT.brand}, <span className="text-ruby-gradient">votre partenaire technologique.</span>
          </>
        }
        text={CONTACT.baseline + ' — nous accompagnons les entreprises, administrations et institutions dans la modernisation de leurs infrastructures.'}
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/contact" className="btn-primary group">
            Nous contacter
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
            Catalogue PDF
          </a>
        </div>
      </PageHero>

      {/* Identité */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
              <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full bg-ruby/[0.18] blur-[100px]"
              />
              <div className="relative border-b border-white/[0.08] p-8">
                <img
                  src={MEDIA.logoLight}
                  alt="Rubis Entreprises IRT"
                  width={452}
                  height={185}
                  className="h-14 w-auto"
                />
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">{CONTACT.baseline}</p>
              </div>
              <dl className="relative divide-y divide-white/[0.07]">
                {identity.map((row) => (
                  <div key={row.label} className="grid gap-1 px-8 py-4 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/80 sm:pt-0.5">{row.label}</dt>
                    <dd className="break-words text-sm leading-relaxed text-ivory/90">
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith('http') ? '_blank' : undefined}
                          rel={row.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="transition-colors hover:text-ruby-bright"
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              index="01"
              kicker="Notre approche"
              title={
                <>
                  Des solutions complètes, <span className="text-outline">un service personnalisé.</span>
                </>
              }
            />
            <Reveal delay={0.08}>
              <div className="prose-rubis mt-7">
                <p>{APPROCHE.text}</p>
                <p>{APPROCHE.text2}</p>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-4">
                {STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                    <p className="font-display text-3xl font-bold leading-none tracking-[-0.03em] sm:text-4xl">
                      {stat.staticValue ? (
                        <span>
                          {stat.staticValue.slice(0, 1)}
                          <span className="text-ruby">{stat.staticValue.slice(1)}</span>
                        </span>
                      ) : (
                        <>
                          <Counter to={stat.to ?? 0} pad={stat.pad} />
                          <span className="text-ruby">{stat.suffix}</span>
                        </>
                      )}
                    </p>
                    <p className="mt-2.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mist">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Nos domaines d’expertises</p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {EXPERTISES.map((expertise) => (
                    <li key={expertise.id}>
                      <Link
                        to={`/services#${expertise.id}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm text-ivory/85 transition-colors hover:border-ruby/40 hover:text-ivory"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[10px] text-ruby">{expertise.index}</span>
                          {expertise.title}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ruby-bright"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engagements + marques */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            index="02"
            kicker="Nos engagements"
            title={
              <>
                Ce que nous vous <span className="text-ruby-gradient">garantissons.</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {ENGAGEMENTS.map((item, index) => (
              <Reveal key={item.index} delay={index * 0.06} className="h-full">
                <SpotlightCard className="flex h-full gap-5 rounded-2xl border border-white/10 bg-night/70 p-6 sm:p-7">
                  <span className="text-outline font-display text-4xl font-bold leading-none">{item.index}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.01em] sm:text-xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Marques & partenaires</span>
            {BRANDS.map((brand) => (
              <span key={brand.name} className="chip">
                {brand.name}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}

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

function CertificationsView() {
  return (
    <>
      <PageHero
        index="03"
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

          {/* Raccourcis vers le profil */}
          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              Envie de découvrir l’entreprise derrière ces engagements ?
            </p>
            <Link to="/boutique/profil" className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-ivory transition-colors hover:text-ruby-bright">
              <Building2 className="h-4 w-4 text-ruby" aria-hidden="true" />
              Profil fournisseur
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Route                                                                     */
/* -------------------------------------------------------------------------- */

export default function SupplierProfile() {
  const { pathname } = useLocation();
  return pathname.includes('certifications') ? <CertificationsView /> : <ProfileView />;
}
