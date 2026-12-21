import { useRef, type Key } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  FileText,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  APPROCHE,
  ATTOUTS,
  BRANDS,
  CONTACT,
  EXPERTISES,
  MEDIA,
  METHODE,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  SCENARIOS,
  STATS,
  type Expertise,
} from '../data/catalog';
import { EASE } from '../lib/motion';
import Counter from '../components/Counter';
import CTASection from '../components/CTASection';
import Marquee from '../components/Marquee';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

/* -------------------------------------------------------------------------- */
/*  Héro                                                                      */
/* -------------------------------------------------------------------------- */

function Hero() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {/* Fond : boucle 3D Blender (gemme rubis en orbite) */}
      <div aria-hidden="true" className="absolute inset-0">
        {reduce ? (
          <img src={MEDIA.heroPoster} alt="" className="h-full w-full object-cover" />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={MEDIA.heroPoster}
          >
            <source src={MEDIA.heroVideoWebm} type="video/webm" />
            <source src={MEDIA.heroVideoMp4} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-night/80" />
        <div className="tech-grid mask-fade-y absolute inset-0 opacity-50" />
        <div className="noise-overlay absolute inset-0 opacity-[0.07] mix-blend-overlay" />
        <div className="absolute -bottom-40 -left-24 h-[520px] w-[520px] rounded-full bg-ruby/20 blur-[150px]" />
      </div>

      <div className="container-x relative pb-10 pt-36 sm:pb-12 lg:pb-14">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="eyebrow-dot"
        >
          <span className="text-ruby">Rubis Entreprises IRT</span>
          <span className="h-px w-7 bg-white/25" aria-hidden="true" />
          <span>Intégrateur technologique · Abidjan</span>
        </motion.div>

        <h1 className="mt-7 max-w-5xl font-display text-[2.7rem] font-bold leading-[0.94] tracking-[-0.035em] text-ivory sm:text-6xl lg:text-[5.4rem]">
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.2 }}
          >
            Toute votre technologie.
          </motion.span>
          <motion.span
            className="text-ruby-gradient block pb-2"
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.34 }}
          >
            Un seul partenaire.
          </motion.span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.48 }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          {CONTACT.company} fournit et intègre vos solutions informatiques, réseaux, télécoms, téléphonie IP et
          audiovisuelles — des solutions clés en main, adaptées à vos besoins comme à votre budget.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
          className="mt-9 flex flex-wrap items-center gap-3.5"
        >
          <Link to="/services" className="btn-primary group">
            Découvrir nos expertises
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn-outline">
            Demander un devis
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={CONTACT.catalogue}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-2 py-2 text-[12px] font-medium uppercase tracking-[0.14em] text-mist transition-colors hover:text-ivory"
          >
            <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
            Catalogue PDF
          </a>
        </motion.div>
      </div>

      {/* Bandeau bas : les cinq disciplines + indicateur de scroll */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative border-t border-white/[0.09]"
      >
        <div className="container-x flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <ul className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
            {EXPERTISES.map((expertise) => (
              <li key={expertise.id} className="shrink-0">
                <Link
                  to={`/services#${expertise.id}`}
                  className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist transition-colors duration-300 hover:bg-white/[0.05] hover:text-ivory"
                >
                  <span className="text-ruby">{expertise.index}</span>
                  {expertise.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center justify-between gap-6 lg:justify-end">
            <a
              href={CONTACT.phoneStandardHref}
              className="inline-flex items-center gap-2.5 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:text-ivory"
            >
              <Phone className="h-3.5 w-3.5 text-ruby" aria-hidden="true" />
              {CONTACT.phoneStandard}
            </a>
            <a
              href="#manifeste"
              aria-label="Faire défiler vers la suite"
              className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mist/80 transition-colors hover:text-ivory sm:inline-flex"
            >
              Défiler
              <span className="relative flex h-9 w-5 items-start justify-center overflow-hidden rounded-full border border-white/20 pt-1.5">
                <span className="animate-scroll-dot block h-1.5 w-1.5 rounded-full bg-ruby" />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Chiffres clés                                                             */
/* -------------------------------------------------------------------------- */

function StatsBand() {
  return (
    <section className="border-b border-white/[0.07] bg-night" aria-label="Chiffres clés">
      <div className="container-x">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className={`relative px-2 py-10 sm:px-6 sm:py-14 ${
                index % 2 === 1 ? 'border-l border-white/[0.07]' : ''
              } ${index >= 2 ? 'border-t border-white/[0.07] lg:border-t-0' : ''} ${
                index === 2 ? 'lg:border-l lg:border-white/[0.07]' : ''
              } ${index === 0 ? 'lg:pl-0' : ''}`}
            >
              <dt className="order-2 mt-3 block font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mist sm:text-xs">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-5xl font-bold leading-none tracking-[-0.03em] text-ivory sm:text-6xl lg:text-[4.2rem]">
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
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Manifeste                                                                 */
/* -------------------------------------------------------------------------- */

const MANIFESTO_POINTS = [
  'Open source & propriétaire : le bon choix pour votre organisation',
  'Techniciens certifiés pour le déploiement et la configuration',
  'Un accompagnement de l’audit initial à la mise en production',
  'Un service après-vente réactif, dans la durée',
];

function Manifesto() {
  const reduce = useReducedMotion();

  return (
    <section id="manifeste" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/4 h-[560px] w-[560px] rounded-full bg-ruby/[0.09] blur-[160px]"
      />

      <div className="container-x relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        {/* Composition photo + rendu 3D */}
        <Reveal className="relative">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <motion.img
                src={MEDIA.dataCenter}
                alt="Allée centrale d’une salle de données aux baies alignées"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/5.5]"
                initial={reduce ? false : { scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/15 to-night/30" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                Abidjan · Côte d’Ivoire
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <p className="max-w-[200px] font-display text-xl font-semibold leading-tight text-ivory">
                  Du poste de travail au backbone.
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/60">Photo · salle serveur</span>
              </div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              className="absolute -bottom-8 -right-3 w-36 overflow-hidden rounded-2xl border border-white/15 bg-carbon shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] sm:-right-8 sm:w-48"
            >
              <img
                src="/media/expertise-02-reseaux.webp"
                alt="Rendu 3D : fibres rouges convergeant vers un concentrateur réseau"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="flex items-center justify-between px-3 py-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist">Vision 3D</span>
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Texte */}
        <div>
          <SectionHeading
            index="01"
            kicker="L’approche Rubis"
            title={
              <>
                Une expertise technique rigoureuse, au service de{' '}
                <span className="text-ruby-gradient">votre budget.</span>
              </>
            }
          />

          <Reveal delay={0.1}>
            <div className="prose-rubis mt-7">
              <p>{APPROCHE.text}</p>
              <p>{APPROCHE.text2}</p>
            </div>

            <ul className="mt-9 grid gap-3.5 sm:grid-cols-2">
              {MANIFESTO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-snug text-ivory/85">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ruby/15 text-ruby">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <Link to="/about" className="btn-light group">
                En savoir plus sur nous
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-outline">
                Nos expertises
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Expertises                                                                */
/* -------------------------------------------------------------------------- */

function ExpertiseRow({ expertise, index }: { expertise: Expertise; index: number; key?: Key }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const reversed = index % 2 === 1;

  return (
    <article ref={ref} className="group grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Reveal className={`relative ${reversed ? 'lg:order-2' : ''}`}>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon">
          <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[16/10]">
            <motion.img
              src={expertise.image}
              alt={expertise.imageAlt}
              loading="lazy"
              style={reduce ? undefined : { y }}
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover transition-[filter] duration-700 group-hover:brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-night/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-night/50 via-transparent to-transparent" />

            <span className="text-outline absolute right-5 top-4 select-none font-display text-[5.5rem] font-bold leading-none opacity-80 sm:text-[7rem]">
              {expertise.index}
            </span>

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/55 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                {expertise.short}
              </span>
              <span className="hidden overflow-hidden rounded-xl border border-white/15 bg-night/60 p-1 shadow-xl backdrop-blur-md sm:block">
                <img
                  src={expertise.render}
                  alt={expertise.renderAlt}
                  loading="lazy"
                  className="h-16 w-13 rounded-lg object-cover"
                />
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08} className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
          <span className="text-ruby">{expertise.index}</span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span>Domaine d’expertise</span>
        </div>

        <h3 className="mt-4 font-display text-3xl font-bold leading-[1.02] tracking-[-0.025em] sm:text-4xl lg:text-[2.9rem]">
          {expertise.title}
        </h3>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">{expertise.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {expertise.groups.map((group) => (
            <span key={group.title} className="chip">
              {group.title}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            to={`/services#${expertise.id}`}
            className="group/link inline-flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:text-ruby-bright"
          >
            Explorer {expertise.title}
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all duration-300 group-hover/link:border-ruby group-hover/link:bg-ruby">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
          <Link
            to={`/boutique/produits?cat=${expertise.id}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
          >
            Solutions associées
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

function Expertises() {
  return (
    <section className="relative border-y border-white/[0.07] bg-carbon py-24 sm:py-32">
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            kicker="Nos domaines d’expertises"
            title={
              <>
                Cinq expertises, <span className="text-outline">une chaîne complète.</span>
              </>
            }
            text="De l’équipement des équipes à l’interconnexion de vos sites, nous couvrons l’ensemble du cycle de vie de vos infrastructures technologiques."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Link to="/services" className="btn-outline group">
              Toutes les expertises
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {EXPERTISES.map((expertise, index) => (
            <ExpertiseRow key={expertise.id} expertise={expertise} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cas d'application                                                         */
/* -------------------------------------------------------------------------- */

function Scenarios() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="03"
          kicker="Cas d’application"
          title={
            <>
              Des scénarios concrets, <span className="text-ruby-gradient">tirés de vos enjeux.</span>
            </>
          }
          text="Quelques exemples de problématiques que nos cinq domaines d’expertises permettent d’adresser ensemble."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SCENARIOS.map((scenario, index) => (
            <Reveal key={scenario.index} delay={index * 0.07}>
              <SpotlightCard className="flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-7 transition-colors duration-500 hover:border-white/20 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-outline font-display text-5xl font-bold leading-none">{scenario.index}</span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {scenario.expertises.map((id) => {
                      const match = EXPERTISES.find((e) => e.id === id);
                      return (
                        <span key={id} className="chip !px-2.5 !py-1 !text-[10px]">
                          {match?.title ?? id}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <h3 className="mt-7 font-display text-2xl font-bold tracking-[-0.02em] sm:text-[1.75rem]">
                  {scenario.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{scenario.context}</p>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                  {scenario.steps.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-snug text-ivory/85">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ruby" aria-hidden="true" />
                      {step}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/portfolio"
                  className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/80 transition-colors hover:text-ruby-bright"
                >
                  Voir tous les scénarios
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Atouts                                                                    */
/* -------------------------------------------------------------------------- */

const ATTOUT_ICONS = [ShieldCheck, Phone, Wrench, Check];

function Strengths() {
  return (
    <section className="relative border-y border-white/[0.07] bg-carbon py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            kicker="Nos atouts"
            title={
              <>
                Ce qui fait la différence, <span className="text-outline">au quotidien.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[15px] leading-relaxed text-mist">
              Au-delà des équipements, c’est la façon dont nous travaillons avec vos équipes qui fait la valeur d’un
              projet.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ATTOUTS.map((atout, index) => {
            const Icon = ATTOUT_ICONS[index % ATTOUT_ICONS.length];
            return (
              <Reveal key={atout.index} delay={index * 0.08} className="h-full">
                <SpotlightCard className="group flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-night/70 p-7 transition-colors duration-500 hover:border-ruby/40">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby transition-colors duration-500 group-hover:border-ruby/50 group-hover:bg-ruby group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/70">{atout.index}</span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold tracking-[-0.01em]">{atout.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{atout.text}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Méthode                                                                   */
/* -------------------------------------------------------------------------- */

function Method() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-ruby/[0.1] blur-[150px]"
      />
      <div className="container-x relative">
        <SectionHeading
          align="center"
          index="05"
          kicker="Notre méthode"
          title={
            <>
              De l’audit à la mise en production, <span className="text-ruby-gradient">à vos côtés.</span>
            </>
          }
          text="Quatre étapes claires, un accompagnement personnalisé à chaque jalon."
        />

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[13px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
          />
          {METHODE.map((step, index) => (
            <Reveal key={step.index} delay={index * 0.1} className="relative">
              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 flex h-[27px] w-[27px] items-center justify-center rounded-full border border-ruby/50 bg-night">
                    <span className="h-2.5 w-2.5 rounded-full bg-ruby shadow-[0_0_18px_3px_rgba(232,29,37,0.65)]" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ruby">Étape {step.index}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mist">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Bandeau boutique                                                          */
/* -------------------------------------------------------------------------- */

function ShopTeaser() {
  return (
    <section className="relative border-y border-white/[0.07] bg-carbon py-24 sm:py-32">
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
        <div className="min-w-0">
          <SectionHeading
            index="06"
            kicker="La boutique Rubis"
            title={
              <>
                Le catalogue, <span className="text-outline">famille par famille.</span>
              </>
            }
            text={`${PRODUCTS.length} familles de solutions issues de notre catalogue : informatique, réseaux, télécoms, téléphonie IP et audiovisuel. Chaque fiche précise ce que nous fournissons, installons et configurons.`}
          />
          <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-3.5">
            <Link to="/boutique/produits" className="btn-primary group">
              Explorer le catalogue
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
              Catalogue PDF
            </a>
          </Reveal>
        </div>

        <div className="grid min-w-0 gap-4">
          {EXPERTISES.map((expertise, index) => {
            const count = PRODUCTS.filter((p) => p.expertise === expertise.id).length;
            const category = PRODUCT_CATEGORIES.find((c) => c.id === expertise.id);
            return (
              <Reveal key={expertise.id} delay={index * 0.06} className="min-w-0">
                <Link
                  to={`/boutique/produits?cat=${expertise.id}`}
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-night/60 p-4 transition-all duration-500 hover:border-ruby/45 hover:bg-night sm:p-5"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-32">
                    <img
                      src={expertise.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 font-mono text-[10px] text-ivory/80">{expertise.index}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">{category?.title}</p>
                    <h3 className="mt-1.5 truncate font-display text-lg font-bold tracking-[-0.01em] sm:text-xl">
                      {expertise.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-mist">
                      {count} {count > 1 ? 'familles de solutions' : 'famille de solutions'}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-ivory/70 transition-all duration-300 group-hover:border-ruby group-hover:bg-ruby group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Bandeau défilant des marques & partenaires cités au catalogue */}
      <section className="border-b border-white/[0.07] bg-carbon py-6" aria-label="Marques et partenaires">
        <div className="container-x mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist/70">
            Marques & partenaires cités au catalogue
          </span>
        </div>
        <Marquee
          items={BRANDS.map((brand) => brand.name)}
          duration={38}
          itemClassName="font-display text-2xl font-bold uppercase tracking-[-0.01em] text-ivory/35 transition-colors hover:text-ivory sm:text-3xl"
        />
      </section>

      <StatsBand />
      <Manifesto />
      <Expertises />
      <Scenarios />
      <Strengths />
      <Method />
      <ShopTeaser />
      <CTASection />
    </>
  );
}
