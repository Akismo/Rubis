import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

interface CounterProps {
  to: number;
  pad?: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/** Compteur animé, déclenché une seule fois à l'entrée dans le viewport. */
export default function Counter({ to, pad = 0, suffix = '', duration = 1.9, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  const text = String(Math.round(value)).padStart(pad, '0');

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {text}
        {suffix}
      </span>
      <span className="sr-only">
        {String(to).padStart(pad, '0')}
        {suffix}
      </span>
    </span>
  );
}
