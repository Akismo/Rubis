import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, Play, X } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';
import ContactPage from './pages/Contact';
import ShopPage from './pages/Shop';
import ProductsPage from './pages/Products';
import ProductDetailPage from './pages/ProductDetail';
import SupplierProfile from './pages/SupplierProfile';
import BoutiqueLayout from './layouts/BoutiqueLayout';

const FloatingCTAs = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/2250566982608" 
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.a>
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="tel:+2252722348882" 
        className="w-14 h-14 bg-racing-red text-white rounded-full flex items-center justify-center shadow-2xl shadow-racing-red/30"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </div>
  );
};

const VideoPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="fixed bottom-28 right-8 z-[100] w-80 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-dust-grey"
    >
      <button className="absolute top-4 right-4 z-10 bg-taupe-grey/50 text-white rounded-full p-1.5 hover:bg-racing-red transition-colors" onClick={() => setIsVisible(false)}>
        <X className="w-4 h-4" />
      </button>
      <div className="relative aspect-video bg-taupe-grey flex items-center justify-center group cursor-pointer">
        <img src="https://picsum.photos/seed/vid/400/225" alt="Video Preview" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 bg-racing-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
            <Play className="text-white fill-current w-6 h-6 ml-1" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h5 className="font-display font-bold text-sm text-taupe-grey mb-2 uppercase tracking-tight">Découvrez notre vision</h5>
        <p className="text-[10px] text-taupe-grey/50 font-medium uppercase tracking-widest leading-relaxed">Regardez comment nous transformons l'avenir technologique de la Côte d'Ivoire.</p>
      </div>
    </motion.div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/boutique" element={<BoutiqueLayout><ShopPage /></BoutiqueLayout>} />
          <Route path="/boutique/produits" element={<BoutiqueLayout><ProductsPage /></BoutiqueLayout>} />
          <Route path="/boutique/produits/:slug" element={<BoutiqueLayout><ProductDetailPage /></BoutiqueLayout>} />
          <Route path="/boutique/profil" element={<BoutiqueLayout><SupplierProfile /></BoutiqueLayout>} />
          <Route path="/boutique/certifications" element={<BoutiqueLayout><SupplierProfile /></BoutiqueLayout>} />
          <Route path="/boutique/avis" element={<BoutiqueLayout><SupplierProfile /></BoutiqueLayout>} />
        </Routes>
        <Footer />
        <FloatingCTAs />
        <VideoPopup />
      </div>
    </Router>
  );
}
