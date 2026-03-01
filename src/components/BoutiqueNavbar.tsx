import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

const BoutiqueNavbar = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = React.useState('');

  const links = [
    { name: 'Accueil Boutique', href: '/boutique' },
    { name: 'Produits', href: '/boutique/produits' },
    { name: 'Profil entreprise', href: '/boutique/profil' },
  ];

  const isActive = (href: string) => {
    if (href === '/boutique') return location.pathname === '/boutique';
    return location.pathname.startsWith(href);
  };

  return (
    <nav className="bg-white sticky top-16 md:top-20 z-40 border-b border-dust-grey shadow-2xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 py-4 md:py-6">
        <div className="flex items-center gap-8 md:gap-12 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0 relative">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link 
                key={link.name}
                to={link.href} 
                className={`relative text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-colors py-2 ${active ? 'text-racing-red' : 'text-taupe-grey/40 hover:text-racing-red'}`}
              >
                {link.name}
                {active && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-racing-red rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
        
        <div className="relative w-full md:w-72 lg:w-96">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe-grey/30" />
          <input 
            type="text" 
            placeholder="RECHERCHER DANS LA BOUTIQUE..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-8 py-3 bg-soft-blush rounded-full border border-dust-grey focus:border-racing-red outline-none text-xs font-bold uppercase tracking-widest transition-all"
          />
        </div>
      </div>
    </nav>
  );
};

export default BoutiqueNavbar;
