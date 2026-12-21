import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../lib/motion';

interface PageHeroProps {
  index: string;
  kicker: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
}

/** En-tête des pages intérieures : grille technique, halo rubis, numéro filigrane. */
export default function PageHero({ index, kicker, title, text, children }: PageHeroProps) {
  const reduce = useReducedMotion();

  const anim = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE, delay },
        };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.07] pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44">
      <div aria-hidden="true" className="tech-grid mask-fade-y pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] rounded-full bg-ruby/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="text-outline pointer-events-none absolute right-4 top-24 hidden select-none font-display text-[13rem] font-bold leading-none opacity-70 xl:block"
      >
        {index}
      </div>

      <div className="container-x relative">
        <motion.div {...anim(0)} className="eyebrow-dot">
          <span className="text-ruby">{index}</span>
          <span className="h-px w-7 bg-white/20" aria-hidden="true" />
          <span>{kicker}</span>
        </motion.div>

        <motion.h1
          {...anim(0.08)}
          className="mt-6 max-w-4xl font-display text-[2.45rem] font-bold leading-[0.98] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[4.5rem]"
        >
          {title}
        </motion.h1>

        {text && (
          <motion.p {...anim(0.16)} className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            {text}
          </motion.p>
        )}

        {children && (
          <motion.div {...anim(0.24)} className="mt-9">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
