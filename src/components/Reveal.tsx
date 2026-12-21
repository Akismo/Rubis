import type { Key, ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  key?: Key;
}

/**
 * Révèle son contenu à l'entrée dans le viewport.
 * Si l'utilisateur préfère réduire les animations, le contenu est affiché tel quel.
 */
export default function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -70px 0px' }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
