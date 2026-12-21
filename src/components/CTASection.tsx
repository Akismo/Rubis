import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Phone } from 'lucide-react';
import { CONTACT } from '../data/catalog';
import Reveal from './Reveal';

interface CTASectionProps {
  kicker?: string;
  title?: ReactNode;
  text?: string;
}

/** Bandeau d'appel à l'action réutilisable en bas de page. */
export default function CTASection({
  kicker = 'Parlons de votre projet',
  title = (
    <>
      Un besoin, un site, <span className="text-ruby-gradient">une infrastructure</span> à faire évoluer ?
    </>
  ),
  text = "Décrivez-nous votre contexte : nous revenons vers vous avec une solution adaptée à vos usages et à votre budget.",
}: CTASectionProps) {
  return (
    <section className="container-x pb-24 pt-8 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-carbon">
          <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-24 h-[520px] w-[520px] rounded-full bg-ruby/30 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-0 hidden h-[125%] select-none opacity-[0.16] lg:block"
          >
            <img src="/media/logo-mark.png" alt="" className="h-full w-auto translate-y-10" loading="lazy" />
          </div>

          <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:p-16">
            <div>
              <div className="eyebrow-dot">
                <span className="h-1.5 w-1.5 rounded-full bg-ruby" aria-hidden="true" />
                <span>{kicker}</span>
              </div>
              <h2 className="mt-5 max-w-2xl font-display text-[2rem] leading-[1.02] tracking-[-0.02em] sm:text-4xl lg:text-[3.2rem]">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">{text}</p>
            </div>

            <div className="flex flex-col gap-3">
              <Link to="/contact" className="btn-primary group w-full">
                Demander un devis
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full"
              >
                <MessageSquare className="h-4 w-4 text-[#3ddc84]" />
                Discuter sur WhatsApp
              </a>
              <a
                href={CONTACT.phoneStandardHref}
                className="mt-1 inline-flex items-center justify-center gap-2.5 py-2 font-mono text-[12px] uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                <Phone className="h-3.5 w-3.5 text-ruby" />
                {CONTACT.phoneStandard}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
