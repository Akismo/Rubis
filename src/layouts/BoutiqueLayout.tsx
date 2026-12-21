import type { ReactNode } from 'react';
import BoutiqueNavbar from '../components/BoutiqueNavbar';

interface BoutiqueLayoutProps {
  children: ReactNode;
}

/**
 * Gabarit des pages boutique : la navbar principale est fixes en haut (64 px / 72 px en desktop),
 * la sous-navigation boutique reste collée juste en dessous.
 */
export default function BoutiqueLayout({ children }: BoutiqueLayoutProps) {
  return (
    <div className="min-h-screen pt-16 md:pt-[72px]">
      <BoutiqueNavbar />
      <main>{children}</main>
    </div>
  );
}
