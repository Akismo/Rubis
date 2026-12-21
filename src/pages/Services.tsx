import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CONTACT, EXPERTISES, PRODUCTS } from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="02"
        kicker="Nos expertises"
        title={
          <>
            Cinq domaines. <span className="text-ruby-gradient">Une chaîne complète.</span>
          </>
        }
        text="De l’équipement des équipes à l’interconnexion des sites, en passant par la téléphonie et l’audiovisuel : chaque expertise peut être mobilisée seule ou combinée avec les autres."
      >
        <div className="flex flex-wrap gap-3.5">
          <Link to="/contact" className="btn-primary group">
            Discuter de votre projet
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <a href={CONTACT.catalogue} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Feuilleter le catalogue
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      {/* Sommaire collant */}
      <nav aria-label="Sommaire des expertises" className="sticky top-16 z-30 border-b border-white/[0.07] bg-night/90 backdrop-blur-xl md:top-[72px]">
        <div className="container-x no-scrollbar flex items-center gap-1 overflow-x-auto py-3">
          {EXPERTISES.map((expertise) => (
            <Link
              key={expertise.id}
              to={`/services#${expertise.id}`}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] text-mist transition-colors duration-300 hover:bg-white/[0.06] hover:text-ivory"
            >
              <span className="text-ruby">{expertise.index}</span>
              {expertise.title}
            </Link>
          ))}
        </div>
      </nav>

      {EXPERTISES.map((expertise, index) => {
        const reversed = index % 2 === 1;
        const related = PRODUCTS.filter((p) => p.expertise === expertise.id);

        return (
          <section
            key={expertise.id}
            id={expertise.id}
            className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${
              reversed ? 'border-y border-white/[0.07] bg-carbon' : ''
            }`}
          >
            {reversed && <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-35" />}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-ruby/[0.09] blur-[150px] ${
                reversed ? '-left-32 top-10' : '-right-32 bottom-0'
              }`}
            />

            <div className="container-x relative">
              {/* En-tête de l'expertise */}
              <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-16">
                <Reveal>
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
                    <span className="text-ruby">{expertise.index}</span>
                    <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                    <span>Domaine d’expertise</span>
                  </div>
                  <h2 className="mt-4 font-display text-[2.1rem] font-bold leading-[1] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
                    {expertise.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <p className="text-[15px] leading-relaxed text-mist sm:text-base">{expertise.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {expertise.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Visuel + prestations */}
              <div className="mt-12 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
                <Reveal className={reversed ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-night">
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <img
                        src={expertise.image}
                        alt={expertise.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
                      <span className="text-outline absolute right-5 top-3 select-none font-display text-[5.5rem] font-bold leading-none opacity-70">
                        {expertise.index}
                      </span>
                      <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                        {expertise.short}
                      </span>
                    </div>
                  </div>

                  {/* Galerie : photos réelles + rendu 3D */}
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {expertise.gallery.slice(0, 3).map((shot) => (
                      <figure
                        key={shot.src + shot.label}
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-night"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
                        <figcaption className="absolute bottom-2 left-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ivory/85">
                          {shot.label}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Reveal>

                <div className={`grid content-start gap-4 ${reversed ? 'lg:order-1' : ''}`}>
                  {expertise.groups.map((group, groupIndex) => (
                    <Reveal key={group.title} delay={groupIndex * 0.07}>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-500 hover:border-ruby/35 sm:p-7">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ruby">
                            {expertise.index}.{groupIndex + 1} — {group.kicker}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-[-0.015em] sm:text-2xl">
                          {group.title}
                        </h3>
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ivory/80">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ruby" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  ))}

                  <Reveal delay={0.1} className="mt-2 flex flex-wrap items-center gap-4">
                    <Link to={`/boutique/produits?cat=${expertise.id}`} className="btn-outline group !px-5 !py-3 !text-[11px]">
                      {related.length} {related.length > 1 ? 'solutions' : 'solution'} au catalogue
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/contact"
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist underline-offset-4 transition-colors hover:text-ivory hover:underline"
                    >
                      Demander un devis
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Enchaînement */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <Reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="eyebrow-dot">
                  <span>Et concrètement ?</span>
                </div>
                <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                  Découvrez comment ces expertises se combinent dans nos scénarios d’application.
                </h2>
              </div>
              <Link to="/portfolio" className="btn-light group w-fit">
                Voir les scénarios
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
