import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { CONTACT } from '../data/catalog';
import { SHOP_SOLUTIONS_LIST } from '../data/shop';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SolutionCard from '../components/shop/SolutionCard';

/** Index des solutions sectorielles de la boutique. */
export default function SolutionsPage() {
  return (
    <>
      <PageHero
        index="02"
        kicker="Boutique · Solutions par secteur"
        title={
          <>
            Des architectures concrètes, <span className="text-ruby-gradient">par secteur.</span>
          </>
        }
        text={`${SHOP_SOLUTIONS_LIST.length} solutions types — santé, hôtellerie, éducation, industrie — construites avec les produits de la boutique et les familles de solutions Rubis. Chaque page détaille les bénéfices, l’architecture type et les produits mobilisés.`}
      />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2">
            {SHOP_SOLUTIONS_LIST.map((solution, index) => (
              <Reveal key={solution.slug} delay={(index % 2) * 0.08} className="h-full">
                <SolutionCard solution={solution} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                Votre secteur n’apparaît pas ici ?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                Ces architectures sont des exemples : chaque projet combine les produits constructeurs et les
                familles de solutions selon vos sites, vos effectifs et vos contraintes. Décrivez-nous votre
                contexte.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/contact" className="btn-primary group !px-5 !py-3 !text-[11px]">
                Décrire mon projet
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href={CONTACT.catalogue}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-5 !py-3 !text-[11px]"
              >
                <FileText className="h-4 w-4 text-ruby" aria-hidden="true" />
                Catalogue PDF
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        kicker="Un projet sectoriel ?"
        title={
          <>
            Partons de votre usage, <span className="text-ruby-gradient">pas d’une liste de matériel.</span>
          </>
        }
        text="Santé, hôtellerie, éducation, industrie ou autre secteur : nous construisons l’architecture adaptée et vous remettons un devis chiffré."
      />
    </>
  );
}
