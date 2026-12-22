import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, Phone } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { CONTACT } from './data/catalog';
import { getCollection, getShopProduct, getSolution } from './data/shop';
import { ThemeProvider } from './lib/theme';

// Pages
import HomePage from './pages/Home';
import AboutPage from './pages/About';
import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';
import ContactPage from './pages/Contact';
import ProductsPage from './pages/Products';
import ProductDetailPage from './pages/ProductDetail';
import CollectionPage from './pages/Collection';
import SolutionsPage from './pages/Solutions';
import SolutionDetailPage from './pages/SolutionDetail';
import CertificationsPage from './pages/Certifications';
import BoutiqueLayout from './layouts/BoutiqueLayout';

const FloatingCTAs = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 sm:bottom-7 sm:right-7"
        >
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discuter avec Rubis Entreprises IRT sur WhatsApp"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-carbon/90 text-[#3ddc84] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#3ddc84]/60 sm:h-13 sm:w-13"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-carbon/95 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
              WhatsApp
            </span>
          </a>
          <a
            href={CONTACT.phoneStandardHref}
            aria-label={`Appeler le standard ${CONTACT.phoneStandard}`}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-ruby/50 bg-ruby text-white shadow-[0_16px_40px_-10px_rgba(232,29,37,0.9)] transition-all duration-300 hover:scale-105 hover:bg-ruby-bright sm:h-13 sm:w-13"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-carbon/95 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
              {CONTACT.phoneStandard}
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PAGE_TITLES: Record<string, string> = {
  '/': 'Rubis Entreprises IRT — Solutions technologiques & communication unifiée',
  '/about': 'À propos — Rubis Entreprises IRT',
  '/services': 'Nos expertises — Rubis Entreprises IRT',
  '/portfolio': 'Réalisations & scénarios — Rubis Entreprises IRT',
  '/contact': 'Contact — Rubis Entreprises IRT',
  '/boutique/produits': 'Catalogue produits — Rubis Entreprises IRT',
  '/boutique/solutions': 'Solutions par secteur — Rubis Entreprises IRT',
  '/boutique/certifications': 'Certifications & normes — Rubis Entreprises IRT',
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const segment = (path: string) => {
      try {
        return decodeURIComponent(path.split('/')[3] ?? '');
      } catch {
        return path.split('/')[3] ?? '';
      }
    };

    let title = PAGE_TITLES[pathname];
    if (!title && pathname.startsWith('/boutique/produits/')) {
      const product = getShopProduct(segment(pathname));
      title = product ? `${product.name} — Rubis Entreprises IRT` : 'Fiche solution — Rubis Entreprises IRT';
    } else if (!title && pathname.startsWith('/boutique/collections/')) {
      const collection = getCollection(segment(pathname));
      title = collection ? `${collection.name} — Rubis Entreprises IRT` : 'Collection — Rubis Entreprises IRT';
    } else if (!title && pathname.startsWith('/boutique/solutions/')) {
      const solution = getSolution(segment(pathname));
      title = solution ? `${solution.name} — Rubis Entreprises IRT` : 'Solution — Rubis Entreprises IRT';
    }
    document.title = title ?? 'Rubis Entreprises IRT — Solutions technologiques & communication unifiée';
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
      <div className="relative flex min-h-screen flex-col bg-night">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ruby focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>
        <Navbar />
        <div id="contenu" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/boutique" element={<Navigate to="/boutique/produits" replace />} />
            <Route path="/boutique/produits" element={<BoutiqueLayout><ProductsPage /></BoutiqueLayout>} />
            <Route path="/boutique/produits/:slug" element={<BoutiqueLayout><ProductDetailPage /></BoutiqueLayout>} />
            <Route path="/boutique/collections/:id" element={<BoutiqueLayout><CollectionPage /></BoutiqueLayout>} />
            <Route path="/boutique/solutions" element={<BoutiqueLayout><SolutionsPage /></BoutiqueLayout>} />
            <Route path="/boutique/solutions/:slug" element={<BoutiqueLayout><SolutionDetailPage /></BoutiqueLayout>} />
            <Route path="/boutique/certifications" element={<BoutiqueLayout><CertificationsPage /></BoutiqueLayout>} />
            {/* Anciennes pages retirées : redirections vers les pages équivalentes */}
            <Route path="/boutique/profil" element={<Navigate to="/about" replace />} />
            <Route path="/boutique/avis" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
        <FloatingCTAs />
      </div>
      </Router>
    </ThemeProvider>
  );
}
