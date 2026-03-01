import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBoutiqueOpen, setIsBoutiqueOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'À propos', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Réalisations', href: '/portfolio' },
    { 
      name: 'Boutique', 
      href: '/boutique',
      dropdown: [
        { name: 'Accueil Boutique', href: '/boutique' },
        { name: 'Catalogue Produits', href: '/boutique/produits' },
        { name: 'Profil Fournisseur', href: '/boutique/profil' },
      ]
    },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-dust-grey py-3' : 'bg-transparent py-6 md:py-8'}`}>
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-racing-red origin-left"
        style={{ scaleX }}
      />
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-10 md:h-auto">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="w-10 h-10 md:w-12 md:h-12 bg-taupe-grey rounded-xl flex items-center justify-center shadow-2xl shadow-taupe-grey/20 group-hover:bg-racing-red transition-colors"
          >
            <div className="w-4 h-4 md:w-5 md:h-5 bg-white rotate-45" />
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-display font-extrabold tracking-tighter text-taupe-grey leading-none">RUBIS</span>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-racing-red uppercase -mt-1">Entreprises</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative group"
              onMouseEnter={() => link.dropdown && setIsBoutiqueOpen(true)}
              onMouseLeave={() => link.dropdown && setIsBoutiqueOpen(false)}
            >
              <Link 
                to={link.href} 
                className={`text-sm font-bold transition-all uppercase tracking-[0.2em] flex items-center gap-2 ${location.pathname.startsWith(link.href) && link.href !== '/' ? 'text-racing-red' : 'text-taupe-grey/70 hover:text-racing-red'}`}
              >
                {link.name}
                {link.dropdown && <ChevronDown className={`w-3 h-3 transition-transform ${isBoutiqueOpen ? 'rotate-180' : ''}`} />}
              </Link>

              {link.dropdown && (
                <AnimatePresence>
                  {isBoutiqueOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-3xl border border-dust-grey py-6 mt-4 overflow-hidden"
                    >
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="block px-8 py-4 text-xs font-bold text-taupe-grey/60 hover:text-racing-red hover:bg-soft-blush transition-all uppercase tracking-widest"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden lg:flex px-8 py-3 bg-racing-red text-white text-xs font-bold rounded-full uppercase tracking-widest hover:bg-racing-red/90 transition-all shadow-xl shadow-racing-red/20">
            Devis Express
          </Link>
          <button 
            className="md:hidden w-12 h-12 flex items-center justify-center text-taupe-grey bg-soft-blush border border-dust-grey rounded-full hover:bg-dust-grey transition-colors" 
            onClick={() => setIsOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-taupe-grey z-[60] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-20">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-racing-red rounded-xl flex items-center justify-center shadow-2xl shadow-racing-red/20">
                  <div className="w-4 h-4 bg-white rotate-45" />
                </div>
                <span className="text-2xl font-display font-extrabold tracking-tighter text-white uppercase">RUBIS</span>
              </Link>
              <button className="w-14 h-14 flex items-center justify-center text-white bg-white/10 rounded-full border border-white/10" onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-10 overflow-y-auto no-scrollbar pb-12">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-6">
                  <Link 
                    to={link.href} 
                    className="text-4xl font-display font-extrabold text-white hover:text-racing-red transition-colors flex items-center justify-between uppercase leading-none"
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="flex flex-col gap-6 pl-6 border-l border-white/10">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="text-lg font-bold text-white/40 hover:text-racing-red transition-colors uppercase tracking-widest"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-auto pt-10 border-t border-white/10">
              <Link 
                to="/contact" 
                className="w-full py-6 bg-racing-red text-white font-bold rounded-full flex items-center justify-center gap-3 shadow-2xl shadow-racing-red/20 uppercase tracking-widest text-xs"
              >
                Demander un devis
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
