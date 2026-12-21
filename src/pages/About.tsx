import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, FileText, MapPin, Quote } from 'lucide-react';
import {
  APPROCHE,
  ATTOUTS,
  BRANDS,
  CONTACT,
  ENGAGEMENTS,
  EXPERTISES,
  MEDIA,
  METHODE,
  STATS,
} from '../data/catalog';
import Counter from '../components/Counter';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        kicker="À propos"
        title={
          <>
            L’infrastructure technologique, <span className="text-ruby-gradient">notre terrain d’expertise.</span>
          </>
        }
        text={CONTACT.baseline + ' — au service des entreprises, administrations et institutions en Côte d’Ivoire.'}
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/services" className="btn-primary group">
            Nos domaines d’expertises
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
            Catalogue PDF
          </a>
        </div>
      </PageHero>

      {/* Identité */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              index="01"
              kicker="Qui sommes-nous"
              title={
                <>
                  {CONTACT.company}, <span className="text-outline">intégrateur global.</span>
                </>
              }
            />
            <Reveal delay={0.08}>
              <div className="prose-rubis mt-7">
                <p>{APPROCHE.text}</p>
                <p>{APPROCHE.text2}</p>
              </div>

              <figure className="mt-9 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <Quote className="h-5 w-5 text-ruby" aria-hidden="true" />
                <blockquote className="mt-3 font-display text-xl font-semibold leading-snug text-ivory sm:text-2xl">
                  Des solutions sur mesure et un service personnalisé, adaptés à vos besoins comme à votre budget.
                </blockquote>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                  Extrait du catalogue Rubis Entreprises IRT
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src={MEDIA.abidjan}
                alt="Front de mer et immeubles du Plateau à Abidjan"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ouvrir notre adresse dans Google Maps"
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-night/60 text-ivory backdrop-blur-md transition-colors hover:border-ruby hover:bg-ruby"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </a>
              <div className="absolute bottom-5 left-5 right-5 lg:left-64">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Siège</p>
                <p className="mt-1.5 font-display text-lg font-semibold leading-tight lg:text-xl">
                  Cocody Bonoumin Extension
                  <br />
                  Rond Point ADO, Abidjan
                </p>
              </div>
            </div>

            <div className="absolute -bottom-9 -left-2 hidden w-60 rounded-2xl border border-white/12 bg-carbon/95 p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md lg:block">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ruby/15 text-ruby">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Forme juridique</p>
                  <p className="font-display text-lg font-bold">SARL</p>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-mist">
                Entreprises, administrations & institutions : un interlocuteur unique pour vos projets technologiques.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chiffres */}
      <section className="border-y border-white/[0.07] bg-carbon" aria-label="Chiffres clés">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.07}
              className={`px-2 py-9 sm:px-7 sm:py-12 ${index > 0 ? 'border-white/[0.07]' : ''} ${
                index % 2 === 1 ? 'border-l' : ''
              } ${index >= 2 ? 'border-t lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''}`}
            >
              <div className="font-display text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">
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
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-mist sm:text-[11px]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Engagements */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-[460px] w-[460px] rounded-full bg-ruby/[0.1] blur-[150px]"
        />
        <div className="container-x relative">
          <SectionHeading
            index="02"
            kicker="Nos engagements"
            title={
              <>
                Quatre promesses, <span className="text-ruby-gradient">tenues à chaque étape.</span>
              </>
            }
            text="Notre valeur ajoutée tient autant à la maîtrise technique qu’à la qualité de l’accompagnement."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {ENGAGEMENTS.map((item, index) => (
              <Reveal key={item.index} delay={index * 0.07} className="h-full">
                <SpotlightCard className="group flex h-full gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-7 transition-colors duration-500 hover:border-ruby/40 sm:p-9">
                  <span className="text-outline font-display text-5xl font-bold leading-none transition-colors duration-500 group-hover:text-ruby/40 sm:text-6xl">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mist">{item.text}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="border-y border-white/[0.07] bg-carbon py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            index="03"
            kicker="Notre méthode"
            title={
              <>
                Un projet, <span className="text-outline">quatre jalons.</span>
              </>
            }
            text="De l’audit initial à la mise en production, puis au support dans la durée."
          />

          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {METHODE.map((step, index) => (
              <Reveal key={step.index} delay={index * 0.07} className="bg-carbon">
                <li className="flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ruby">Étape {step.index}</span>
                    <span className="h-2 w-2 rounded-full bg-ruby shadow-[0_0_16px_3px_rgba(232,29,37,0.6)]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Atouts + marques */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              index="04"
              kicker="Nos atouts"
              title={
                <>
                  Une équipe proche, <span className="text-ruby-gradient">des réponses concrètes.</span>
                </>
              }
            />
            <ul className="mt-9 space-y-6">
              {ATTOUTS.map((atout) => (
                <Reveal key={atout.index}>
                  <li className="flex gap-4 border-b border-white/[0.08] pb-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ruby">{atout.index}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold">{atout.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist">{atout.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal>
              <div className="eyebrow-dot">
                <span>05</span>
                <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                <span>Marques & partenaires</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.03] tracking-[-0.02em] sm:text-4xl">
                Les technologies que nous <span className="text-outline">intégrons.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
                Équipements partenaires, constructeurs intégrés et moteur open source : des marques reconnues,
                choisies selon votre besoin.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {BRANDS.map((brand, index) => (
                <Reveal key={brand.name} delay={index * 0.05}>
                  <div className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 transition-colors duration-500 hover:border-ruby/40">
                    <div>
                      <p className="font-display text-lg font-bold tracking-[-0.01em]">{brand.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">{brand.kind}</p>
                    </div>
                    <span className="h-1.5 w-1.5 rounded-full bg-ruby/50 transition-colors group-hover:bg-ruby" aria-hidden="true" />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2.5">
              {EXPERTISES.map((expertise) => (
                <Link
                  key={expertise.id}
                  to={`/services#${expertise.id}`}
                  className="chip transition-colors hover:border-ruby/50 hover:text-ivory"
                >
                  <span className="text-ruby">{expertise.index}</span>
                  {expertise.title}
                </Link>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
