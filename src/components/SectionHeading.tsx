import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  index?: string;
  kicker: string;
  title: ReactNode;
  text?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  index,
  kicker,
  title,
  text,
  align = 'left',
  className = '',
  titleClassName = '',
  children,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <div className={`eyebrow-dot ${centered ? 'justify-center' : ''}`}>
        {index && <span className="text-ruby">{index}</span>}
        {index && <span className="h-px w-7 bg-white/20" aria-hidden="true" />}
        <span>{kicker}</span>
      </div>
      <h2
        className={`mt-5 font-display text-[2rem] leading-[1.03] tracking-[-0.02em] text-ivory sm:text-4xl lg:text-[3.35rem] ${titleClassName}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-[15px] leading-relaxed text-mist sm:text-base ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {text}
        </p>
      )}
      {children}
    </Reveal>
  );
}
