import type { CSSProperties, ReactNode } from 'react';

interface MarqueeProps {
  items: string[];
  className?: string;
  itemClassName?: string;
  duration?: number;
  separator?: ReactNode;
}

/** Bandeau défilant en boucle continue (contenu dupliqué pour un défilement sans couture). */
export default function Marquee({
  items,
  className = '',
  itemClassName = '',
  duration = 42,
  separator,
}: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className={`marquee relative ${className}`} style={{ '--marquee-duration': `${duration}s` } as CSSProperties}>
      <span className="sr-only">{items.join(', ')}</span>
      <div className="marquee-track" aria-hidden="true">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className={`flex shrink-0 items-center whitespace-nowrap ${itemClassName}`}>
            {item}
            <span className="mx-8 inline-flex items-center sm:mx-12">
              {separator ?? <span className="h-1.5 w-1.5 rounded-full bg-ruby/80" />}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
