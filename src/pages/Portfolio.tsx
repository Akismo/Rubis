import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { EXPERTISES, PROFILES, SCENARIOS, getExpertise } from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        index="03"
        kicker="Scénarios & cas d’application"
        title={
          <>
            Des enjeux réels. <span className="text-ruby-gradient">Des réponses par l’architecture.</span>
          </>
        }
        text="Cette page rassemble des cas d’application types, construits à partir de nos cinq domaines d’expertises. Elle ne présente pas de références clients : chaque projet est unique et fait l’objet d’une étude dédiée."
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/contact" className="btn-primary group">
            Exposer votre contexte
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link to="/services" className="btn-outline">
            Nos expertises
          </Link>
        </div>
      </PageHero>

      {/* Profils */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="01"
            kicker="Profils & enjeux"
            title={
              <>
                À chaque contexte, <span className="text-outline">une combinaison d’expertises.</span>
              </>
            }
            text="Quelques profils d’organisation et les enjeux techniques auxquels ils sont le plus souvent confrontés."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {PROFILES.map((profile, index) => {
              const cover = getExpertise(profile.expertises[0]);
              return (
                <Reveal key={profile.id} delay={index * 0.07} className="h-full">
                  <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.025] transition-colors duration-500 hover:border-ruby/40">
                    <div className="relative aspect-[16/8] overflow-hidden">
                      <img
                        src={cover.image}
                        alt={cover.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/10" />
                      <span className="text-outline absolute right-5 top-2 font-display text-6xl font-bold leading-none opacity-70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold tracking-[-0.02em] sm:text-[1.7rem]">
                        {profile.title}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col p-7">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">L’enjeu</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-ivory/85">{profile.enjeu}</p>
                      </div>
                      <div className="mt-5 border-t border-white/[0.08] pt-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">Notre réponse</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-mist">{profile.reponse}</p>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {profile.expertises.map((id) => (
                          <Link
                            key={id}
                            to={`/services#${id}`}
                            className="chip transition-colors hover:border-ruby/50 hover:text-ivory"
                          >
                            <span className="text-ruby">{getExpertise(id).index}</span>
                            {getExpertise(id).title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scénarios détaillés */}
      <section className="relative overflow-hidden border-y border-white/[0.07] bg-carbon py-24 sm:py-32">
        <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-24 h-[480px] w-[480px] rounded-full bg-ruby/[0.1] blur-[150px]"
        />
        <div className="container-x relative">
          <SectionHeading
            index="02"
            kicker="Scénarios d’intégration"
            title={
              <>
                Quatre situations, <span className="text-ruby-gradient">quatre architectures.</span>
              </>
            }
            text="Du besoin exprimé à la solution technique : voici comment nos expertises s’articulent concrètement."
          />

          <div className="mt-16 space-y-16 sm:space-y-20">
            {SCENARIOS.map((scenario, index) => {
              const reversed = index % 2 === 1;
              const cover = getExpertise(scenario.expertises[0]);
              return (
                <article key={scenario.index} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
                  <Reveal className={`relative ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
                      <img
                        src={cover.image}
                        alt={cover.imageAlt}
                        loading="lazy"
                        className="aspect-[16/11] w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-night/5" />
                      <span className="absolute left-5 top-3 font-display text-[5rem] font-bold leading-none text-ruby/90 drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)] sm:text-[6.5rem]">
                        {scenario.index}
                      </span>
                      <div className="absolute bottom-5 left-5 flex items-center gap-3">
                        <span className="overflow-hidden rounded-xl border border-white/15 bg-night/60 p-1 backdrop-blur-md">
                          <img src={cover.render} alt="" loading="lazy" className="h-14 w-11 rounded-lg object-cover" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/80">
                          {cover.title}
                        </span>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08} className={reversed ? 'lg:order-1' : ''}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ruby">
                      Scénario {scenario.index}
                    </span>
                    <h3 className="mt-3 font-display text-[1.9rem] font-bold leading-[1.03] tracking-[-0.025em] sm:text-4xl">
                      {scenario.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">{scenario.context}</p>

                    <ol className="mt-7 max-w-xl space-y-3.5">
                      {scenario.steps.map((step, stepIndex) => (
                        <li
                          key={step}
                          className="flex items-start gap-4 rounded-2xl border border-white/10 bg-night/50 px-4 py-3.5 text-sm leading-snug text-ivory/90"
                        >
                          <span className="font-mono text-[11px] text-ruby">{String(stepIndex + 1).padStart(2, '0')}</span>
                          {step}
                        </li>
                      ))}
                    </ol>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      {scenario.expertises.map((id) => (
                        <Link
                          key={id}
                          to={`/services#${id}`}
                          className="chip transition-colors hover:border-ruby/50 hover:text-ivory"
                        >
                          <span className="text-ruby">{getExpertise(id).index}</span>
                          {getExpertise(id).title}
                        </Link>
                      ))}
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Note de transparence */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <Reveal className="flex flex-col gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-7 sm:flex-row sm:items-start sm:p-9">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ruby/40 bg-ruby/10 text-ruby">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                Pourquoi cette page ne cite pas de noms de clients ?
              </h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-mist">
                Parce que nous préférons la transparence aux références de façade. Notre catalogue détaille ce que nous
                savons faire ; le reste se construit avec vous, autour de votre contexte, de vos contraintes et de vos
                objectifs. Parlons-en.
              </p>
            </div>
            <Link to="/contact" className="btn-light group w-fit shrink-0">
              Prendre contact
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-6 flex flex-wrap gap-2.5">
            {EXPERTISES.map((expertise) => (
              <Link
                key={expertise.id}
                to={`/boutique/produits?cat=${expertise.id}`}
                className="chip transition-colors hover:border-ruby/50 hover:text-ivory"
              >
                Catalogue · {expertise.title}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
