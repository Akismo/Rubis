import type { ReactNode } from 'react';
import type { StageTheme } from '../../data/shop-types';

interface StageProps {
  theme: StageTheme;
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Marge interne autour du visuel (true par défaut). */
  padded?: boolean;
  loading?: 'lazy' | 'eager';
  children?: ReactNode;
}

/**
 * Scène studio sur laquelle sont présentés les visuels produits :
 * « pearl » (ivoire clair) pour les téléphones sombres, « slate » (ardoise) pour les PBX clairs.
 * Les visuels sont des détourages transparents ; l'ombre portée est ajoutée par la scène.
 */
export default function Stage({
  theme,
  src,
  alt,
  className = '',
  imgClassName = '',
  padded = true,
  loading = 'lazy',
  children,
}: StageProps) {
  const pearl = theme === 'pearl';

  return (
    <div className={`relative isolate overflow-hidden ${pearl ? 'stage-pearl' : 'stage-slate'} ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[6%] left-1/2 z-[1] h-[9%] w-[54%] -translate-x-1/2 rounded-[50%] blur-xl ${
          pearl ? 'bg-[rgba(7,7,10,0.3)]' : 'bg-[rgba(0,0,0,0.7)]'
        }`}
      />
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center ${padded ? 'p-[7%]' : ''}`}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          draggable={false}
          className={`h-full w-full object-contain ${
            pearl
              ? 'drop-shadow-[0_22px_26px_rgba(7,7,10,0.22)]'
              : 'drop-shadow-[0_26px_34px_rgba(0,0,0,0.55)]'
          } ${imgClassName}`}
        />
      </div>
      {children}
    </div>
  );
}
