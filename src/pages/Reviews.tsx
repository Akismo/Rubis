import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Mail, MessageSquare, Quote, ShieldCheck, Star } from 'lucide-react';
import { ATTOUTS, CONTACT } from '../data/catalog';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';

const REVIEW_SUBJECT = 'Avis client — Rubis Entreprises IRT';
const REVIEW_BODY = [
  'Bonjour,',
  '',
  'Nom / organisation :',
  'Prestation concernée :',
  '',
  'Ce qui a bien fonctionné :',
  '',
  'Ce qui pourrait être amélioré :',
  '',
  'J’accepte que ce retour soit publié sur le site (oui / non) :',
].join('\n');

const REVIEW_MAILTO = `${CONTACT.emailHref}?subject=${encodeURIComponent(REVIEW_SUBJECT)}&body=${encodeURIComponent(REVIEW_BODY)}`;
const REVIEW_WHATSAPP = `${CONTACT.whatsapp}?text=${encodeURIComponent(
  "Bonjour Rubis Entreprises IRT, je souhaite partager un avis sur une prestation réalisée."
)}`;

const PRINCIPES = [
  {
    icon: ShieldCheck,
    title: 'Pas de faux témoignages',
    text: 'Chaque avis publié ici correspondra à un retour réel, transmis par la personne qui l’a vécu — jamais une citation inventée.',
  },
  {
    icon: Quote,
    title: 'Pas de notes décoratives',
    text: 'Nous n’affichons pas de moyenne ou d’étoiles tant qu’aucun retour vérifiable n’est disponible. Un chiffre sans source n’a aucune valeur.',
  },
  {
    icon: MessageSquare,
    title: 'Un canal direct',
    text: 'Bon ou perfectible, votre retour nous intéresse : c’est ce qui nous permet d’améliorer notre accompagnement et notre service après-vente.',
  },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        index="04"
        kicker="Avis clients"
        title={
          <>
            Votre retour compte plus <span className="text-ruby-gradient">qu’une étoile décorative.</span>
          </>
        }
        text="Nous n’avons pas encore publié d’avis clients sur ce site. Par choix : pas de témoignages inventés, pas de notes fictives. Voici comment partager le vôtre, en toute transparence."
      />

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          {/* Principes */}
          <div>
            <SectionHeading
              index="01"
              kicker="Notre parti pris"
              title={
                <>
                  La transparence <span className="text-outline">avant tout.</span>
                </>
              }
              text="Un site sans avis peut surprendre. Nous préférons l’assumer plutôt que de remplir cette page de citations anonymes."
            />

            <div className="mt-9 space-y-4">
              {PRINCIPES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 0.07}>
                    <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ruby">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-[-0.01em]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Partager un avis */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-carbon p-7 sm:p-9">
              <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-ruby/[0.16] blur-[110px]"
              />
              <div className="relative">
                <div className="flex items-center gap-1.5 text-ruby" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4" />
                  ))}
                </div>
                <h2 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.025em] sm:text-4xl">
                  Vous avez travaillé avec nous ?
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">
                  Partagez votre expérience en quelques lignes. Dites-nous ce qui a bien fonctionné, et ce qui pourrait
                  être amélioré : nous lisons chaque message.
                </p>

                <ol className="mt-8 space-y-4">
                  {[
                    'Choisissez votre canal : e-mail ou WhatsApp.',
                    'Racontez votre prestation : contexte, déroulé, résultat.',
                    'Avec votre accord explicite, nous pourrons publier votre retour sur cette page.',
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-4 text-sm leading-relaxed text-ivory/85">
                      <span className="font-mono text-[11px] text-ruby">0{index + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={REVIEW_MAILTO} className="btn-primary group">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Envoyer mon avis par e-mail
                  </a>
                  <a href={REVIEW_WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    <MessageSquare className="h-4 w-4 text-[#3ddc84]" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed text-mist/70">
                  Le bouton e-mail ouvre votre messagerie avec un modèle prérempli. Aucun avis n’est publié sans votre
                  accord.
                </p>

                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ruby/25 bg-ruby/[0.08] p-5">
                  <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-ruby" aria-hidden="true" />
                  <p className="text-[13px] leading-relaxed text-ivory/85">
                    Vous hésitez à partager un avis négatif ? Écrivez-nous d’abord : notre engagement « Support &
                    maintenance » existe précisément pour traiter les situations qui n’ont pas donné satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ce que nous cherchons à mériter */}
      <section className="border-y border-white/[0.07] bg-carbon py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            index="02"
            kicker="Ce que nous cherchons à mériter"
            title={
              <>
                Les critiques que nous <span className="text-ruby-gradient">voulons recevoir.</span>
              </>
            }
            text="Nos quatre atouts, vus depuis votre côté : c’est sur ces points précis que votre retour nous est le plus utile."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ATTOUTS.map((atout, index) => (
              <Reveal key={atout.index} delay={index * 0.07} className="h-full">
                <SpotlightCard className="flex h-full flex-col rounded-[1.6rem] border border-white/10 bg-night/70 p-7 transition-colors duration-500 hover:border-ruby/40">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ruby/12 text-ruby">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/70">{atout.index}</span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.01em]">{atout.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{atout.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              Envie de découvrir nos solutions avant de nous confier un projet ?
            </p>
            <Link
              to="/boutique/produits"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-ivory transition-colors hover:text-ruby-bright"
            >
              Parcourir le catalogue
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection
        kicker="Un projet en tête ?"
        title={
          <>
            Discutons-en, <span className="text-ruby-gradient">sans engagement.</span>
          </>
        }
        text="Audit initial, conseil, devis : le premier échange sert à comprendre votre besoin et à vous orienter."
      />
    </>
  );
}
