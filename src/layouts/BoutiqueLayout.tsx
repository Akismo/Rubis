import React from 'react';
import BoutiqueNavbar from '../components/BoutiqueNavbar';

interface BoutiqueLayoutProps {
  children: React.ReactNode;
}

const BoutiqueLayout: React.FC<BoutiqueLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <BoutiqueNavbar />
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

export default BoutiqueLayout;
