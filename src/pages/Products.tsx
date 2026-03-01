import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, Filter, CheckCircle2, ChevronRight, 
  ShieldCheck, Award, Globe, Rocket, Star,
  LayoutGrid, List, ShoppingBag, Info, FileCheck,
  Zap, Network, Shield, Cpu, Smartphone, ExternalLink,
  ArrowRight, Download, MessageSquare, Phone,
  ChevronLeft, MoreHorizontal, SlidersHorizontal, X
} from 'lucide-react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  category: string;
  ref: string;
  image: string;
  price: string;
  moq: string;
  stock: 'En stock' | 'Sur commande';
  rating: number;
  reviews: number;
  badge?: 'BEST SELLER' | 'CERTIFIED' | 'NEW' | 'TOP';
}

// --- Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: 'OLT GPON 16 Ports - Haute Densité', category: 'OLT & ONU', ref: 'RBS-OLT-16G', image: 'https://picsum.photos/seed/olt1/400/400', price: 'Sur devis', moq: '1 unité', stock: 'En stock', rating: 5, reviews: 12, badge: 'BEST SELLER' },
  { id: 2, name: 'Câble Fibre Optique ADSS 48 Fibres', category: 'Fibre Optique & Câbles', ref: 'RBS-FIB-ADSS48', image: 'https://picsum.photos/seed/fiber1/400/400', price: 'Sur devis', moq: '1000m', stock: 'En stock', rating: 4.8, reviews: 24, badge: 'CERTIFIED' },
  { id: 3, name: 'Routeur WiFi 6 Mesh Entreprise', category: 'Routeurs & WiFi', ref: 'RBS-WIFI6-MESH', image: 'https://picsum.photos/seed/router1/400/400', price: 'Sur devis', moq: '5 unités', stock: 'En stock', rating: 4.9, reviews: 8, badge: 'TOP' },
  { id: 4, name: 'Soudeuse Fibre Optique Haute Précision', category: 'Outils Fibre', ref: 'RBS-SPLICER-X1', image: 'https://picsum.photos/seed/splicer1/400/400', price: 'Sur devis', moq: '1 unité', stock: 'Sur commande', rating: 5, reviews: 15, badge: 'CERTIFIED' },
  { id: 5, name: 'ONU GPON WiFi AC Dual Band', category: 'OLT & ONU', ref: 'RBS-ONU-WAC', image: 'https://picsum.photos/seed/onu1/400/400', price: 'Sur devis', moq: '50 unités', stock: 'En stock', rating: 4.7, reviews: 32, badge: 'BEST SELLER' },
  { id: 6, name: 'Splitter Optique PLC 1:16', category: 'Composants Optiques', ref: 'RBS-SPL-116', image: 'https://picsum.photos/seed/splitter1/400/400', price: 'Sur devis', moq: '10 unités', stock: 'En stock', rating: 4.6, reviews: 18, badge: 'TOP' },
  { id: 7, name: 'Antenne 5G MIMO Extérieure', category: 'Équipements 5G', ref: 'RBS-5G-MIMO', image: 'https://picsum.photos/seed/5g1/400/400', price: 'Sur devis', moq: '2 unités', stock: 'Sur commande', rating: 4.9, reviews: 45, badge: 'CERTIFIED' },
  { id: 8, name: 'Onduleur Rackable 3kVA Online', category: 'Énergie & Onduleurs', ref: 'RBS-UPS-3K', image: 'https://picsum.photos/seed/ups2/400/400', price: 'Sur devis', moq: '1 unité', stock: 'En stock', rating: 4.8, reviews: 10, badge: 'TOP' },
  { id: 9, name: 'Boîtier de Terminaison Optique 4 FO', category: 'Fibre Optique & Câbles', ref: 'RBS-PTO-4', image: 'https://picsum.photos/seed/pto1/400/400', price: 'Sur devis', moq: '100 unités', stock: 'En stock', rating: 4.5, reviews: 5 },
  { id: 10, name: 'Module SFP+ 10G LR 10km', category: 'Composants Optiques', ref: 'RBS-SFP-10G-LR', image: 'https://picsum.photos/seed/sfp1/400/400', price: 'Sur devis', moq: '20 unités', stock: 'En stock', rating: 4.9, reviews: 14, badge: 'NEW' },
  { id: 11, name: 'Caméra IP Bullet 8MP 4K', category: 'Sécurité & caméras', ref: 'RBS-CAM-8MP', image: 'https://picsum.photos/seed/cam8mp/400/400', price: 'Sur devis', moq: '5 unités', stock: 'En stock', rating: 4.8, reviews: 21, badge: 'BEST SELLER' },
  { id: 12, name: 'Switch PoE+ 24 Ports Giga', category: 'Équipements réseau', ref: 'RBS-SW-24P', image: 'https://picsum.photos/seed/sw24/400/400', price: 'Sur devis', moq: '2 unités', stock: 'En stock', rating: 4.7, reviews: 9 },
];

const CATEGORIES = [
  'Tous les produits',
  'Fibre Optique & Câbles',
  'OLT & ONU',
  'Routeurs & WiFi',
  'Outils Fibre',
  'Composants Optiques',
  'Équipements 5G',
  'TV Box & Smart Devices',
  'Énergie & Onduleurs',
  'Sécurité & caméras',
  'Équipements réseau'
];

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous les produits');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Popularité');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  React.useEffect(() => {
    document.title = "Catalogue Équipements Réseau & Fibre | Rubis Entreprises";
  }, []);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'Tous les produits' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.ref.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'Prix croissant') {
      // Since price is "Sur devis", we keep original order or sort by ID as proxy
      return result;
    } else if (sortBy === 'Prix décroissant') {
      return result;
    } else if (sortBy === 'Nouveautés') {
      return result.filter(p => p.badge === 'NEW').concat(result.filter(p => p.badge !== 'NEW'));
    }
    
    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / 8);

  return (
    <div className="bg-soft-blush min-h-screen font-sans overflow-x-hidden">
      {/* Breadcrumbs - Hidden on mobile for compactness */}
      <div className="hidden md:block bg-white border-b border-dust-grey py-4">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-taupe-grey/40">
            <Link to="/" className="hover:text-racing-red transition-colors">Accueil</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/boutique" className="hover:text-racing-red transition-colors">Boutique</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-taupe-grey">Produits</span>
          </div>
        </div>
      </div>


      {/* Sticky Mobile Filter Bar */}
      <div className="md:hidden sticky top-[70px] z-40 bg-white border-b border-dust-grey px-4 py-4 flex items-center gap-3 shadow-sm">
        <button 
          onClick={() => setIsFilterDrawerOpen(true)}
          className="flex-1 flex items-center justify-center gap-3 py-3 bg-soft-blush border border-dust-grey rounded-full text-xs font-bold text-taupe-grey uppercase tracking-widest active:scale-95 transition-all"
        >
          <SlidersHorizontal className="w-4 h-4 text-racing-red" />
          Filtres
        </button>
        <div className="w-px h-6 bg-dust-grey" />
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="flex-1 bg-transparent text-xs font-bold text-taupe-grey uppercase tracking-widest outline-none appearance-none text-center"
        >
          <option>Popularité</option>
          <option>Prix croissant</option>
          <option>Prix décroissant</option>
          <option>Nouveautés</option>
        </select>
      </div>

      <main className="max-w-[1600px] mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* 2. Barre de Filtres Latérale - Hidden on Mobile */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="bg-white p-10 rounded-[3rem] border border-dust-grey shadow-sm sticky top-32">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="w-5 h-5 text-racing-red" />
                  <h3 className="text-lg font-display font-bold text-taupe-grey uppercase">Filtres</h3>
                </div>
                <button 
                  onClick={() => {setSelectedCategory('Tous les produits'); setSearchQuery('');}}
                  className="text-[10px] font-bold text-racing-red uppercase tracking-widest hover:underline"
                >
                  Réinitialiser
                </button>
              </div>

              <div className="space-y-10">
                <div>
                  <h4 className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em] mb-6">Catégories</h4>
                  <div className="flex flex-col gap-2">
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left text-xs py-3 px-5 rounded-full transition-all ${selectedCategory === cat ? 'bg-racing-red text-white font-bold shadow-xl shadow-racing-red/20' : 'text-taupe-grey/60 hover:bg-soft-blush hover:text-racing-red'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em] mb-6">Disponibilité</h4>
                  <div className="space-y-4">
                    {['En stock', 'Sur commande'].map(status => (
                      <label key={status} className="flex items-center gap-4 cursor-pointer group">
                        <div className="relative flex items-center">
                          <input type="checkbox" className="peer appearance-none w-6 h-6 rounded-lg border border-dust-grey checked:bg-racing-red checked:border-racing-red transition-all" />
                          <CheckCircle2 className="absolute w-4 h-4 text-white left-1 opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-sm font-bold text-taupe-grey/60 group-hover:text-taupe-grey uppercase tracking-tight transition-colors">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em] mb-6">Certification</h4>
                  <div className="space-y-4">
                    {['ISO 9001', 'CE', 'RoHS', 'UL'].map(cert => (
                      <label key={cert} className="flex items-center gap-4 cursor-pointer group">
                        <div className="relative flex items-center">
                          <input type="checkbox" className="peer appearance-none w-6 h-6 rounded-lg border border-dust-grey checked:bg-racing-red checked:border-racing-red transition-all" />
                          <CheckCircle2 className="absolute w-4 h-4 text-white left-1 opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-sm font-bold text-taupe-grey/60 group-hover:text-taupe-grey uppercase tracking-tight transition-colors">{cert}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* 3. Section Catalogue Principale */}
          <div className="flex-grow">
            {/* Barre de Recherche & Tri - Simplified on Mobile */}
            <div className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-dust-grey shadow-sm mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe-grey/30" />
                <input 
                  type="text" 
                  placeholder="Rechercher un équipement..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-8 py-4 bg-soft-blush rounded-full border border-transparent focus:border-racing-red outline-none text-sm font-medium transition-all"
                />
              </div>
              
              <div className="hidden md:flex items-center gap-6 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-soft-blush p-1.5 rounded-full border border-dust-grey">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-3 rounded-full transition-all ${viewMode === 'grid' ? 'bg-white text-racing-red shadow-sm' : 'text-taupe-grey/30 hover:text-taupe-grey'}`}
                  >
                    <LayoutGrid className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-3 rounded-full transition-all ${viewMode === 'list' ? 'bg-white text-racing-red shadow-sm' : 'text-taupe-grey/30 hover:text-taupe-grey'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
                
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-soft-blush px-8 py-4 rounded-full border border-dust-grey focus:border-racing-red outline-none text-xs font-bold text-taupe-grey uppercase tracking-widest cursor-pointer transition-all"
                >
                  <option>Popularité</option>
                  <option>Prix croissant</option>
                  <option>Prix décroissant</option>
                  <option>Nouveautés</option>
                </select>
              </div>
            </div>

            {/* 4. Grille Produits */}
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-4 md:gap-6' : 'grid-cols-1 gap-8'}`}>
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`group bg-white rounded-[2.5rem] overflow-hidden border border-dust-grey hover:border-racing-red transition-all duration-500 shadow-sm hover:shadow-2xl flex ${viewMode === 'grid' ? 'flex-col' : 'flex-row items-center p-6 md:p-8'}`}
                  >
                    <div className={`relative overflow-hidden bg-soft-blush ${viewMode === 'grid' ? 'aspect-square w-full' : 'w-48 h-48 md:w-64 md:h-64 rounded-[2rem] flex-shrink-0'}`}>
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      {product.badge && (
                        <div className="absolute top-4 left-4 md:top-6 md:left-6">
                          <span className="px-3 py-1 bg-racing-red text-white text-[8px] md:text-[10px] font-bold uppercase tracking-widest rounded-full shadow-xl">
                            {product.badge}
                          </span>
                        </div>
                      )}
                      <div className="hidden md:flex absolute inset-0 bg-taupe-grey/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 items-center justify-center">
                        <Link 
                          to={`/boutique/produits/${product.name.toLowerCase().replace(/ /g, '-')}`}
                          className="px-8 py-4 bg-white text-taupe-grey text-[10px] font-bold rounded-full shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 uppercase tracking-widest"
                        >
                          Détails techniques
                        </Link>
                      </div>
                    </div>

                    <div className={`flex flex-col flex-grow ${viewMode === 'grid' ? 'p-5 md:p-6' : 'px-8 md:px-12 py-4'}`}>
                      <div className="mb-4">
                        <p className="text-[10px] font-bold text-racing-red uppercase tracking-[0.2em] mb-2">{product.category}</p>
                        <Link to={`/boutique/produits/${product.name.toLowerCase().replace(/ /g, '-')}`}>
                          <h4 className="text-sm md:text-base font-display font-bold text-taupe-grey line-clamp-2 group-hover:text-racing-red transition-colors leading-tight uppercase">{product.name}</h4>
                        </Link>
                      </div>
                      
                      <div className="mt-auto pt-6 border-t border-dust-grey flex flex-col gap-6">
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[8px] font-bold text-taupe-grey/30 uppercase tracking-widest mb-1">Prix indicatif</p>
                            <p className="text-lg md:text-xl font-display font-extrabold text-taupe-grey">{product.price}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-widest mb-1">MOQ</p>
                            <p className="text-sm font-bold text-taupe-grey uppercase">{product.moq}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <Link to="/contact" className="h-12 flex items-center justify-center bg-taupe-grey text-white text-[10px] font-bold rounded-full hover:bg-racing-red transition-all uppercase tracking-widest shadow-xl shadow-taupe-grey/10">
                            Devis
                          </Link>
                          <a href="https://wa.me/2250566982608" className="h-12 flex items-center justify-center bg-[#25D366] text-white text-[10px] font-bold rounded-full active:scale-95 transition-all gap-2 shadow-xl shadow-emerald-500/10 uppercase tracking-widest">
                            <MessageSquare className="w-4 h-4" /> WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* 5. Pagination */}
            <div className="mt-16 md:mt-24 flex flex-col md:flex-row items-center justify-between gap-8">
              <p className="text-xs text-taupe-grey/40 font-bold uppercase tracking-widest hidden md:block">
                Affichage de <span className="text-taupe-grey font-extrabold">1 - {filteredProducts.length}</span> sur <span className="text-taupe-grey font-extrabold">{filteredProducts.length}</span> produits
              </p>
              
              <div className="hidden md:flex items-center gap-3">
                <button className="w-12 h-12 rounded-full border border-dust-grey flex items-center justify-center text-taupe-grey/30 hover:text-racing-red hover:border-racing-red transition-all">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                {[1, 2, 3].map(page => (
                  <button 
                    key={page}
                    className={`w-12 h-12 rounded-full font-display font-bold text-sm transition-all ${currentPage === page ? 'bg-racing-red text-white shadow-2xl shadow-racing-red/20' : 'border border-dust-grey text-taupe-grey/40 hover:text-racing-red hover:border-racing-red'}`}
                  >
                    {page}
                  </button>
                ))}
                <button className="w-12 h-12 rounded-full border border-dust-grey flex items-center justify-center text-taupe-grey/30 hover:text-racing-red hover:border-racing-red transition-all">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <button className="w-full md:w-auto px-12 py-5 bg-white border border-dust-grey text-taupe-grey font-bold rounded-full active:bg-soft-blush transition-all uppercase tracking-widest text-xs">
                Charger plus de produits
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* 6. Section Produits Vedettes */}
      <section className="py-32 bg-white overflow-hidden border-t border-dust-grey">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div>
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Recommandations</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Best-sellers.</h3>
            </div>
            <div className="flex gap-4">
              <button className="w-14 h-14 rounded-full border border-dust-grey flex items-center justify-center text-taupe-grey/30 hover:text-racing-red hover:border-racing-red transition-all">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button className="w-14 h-14 rounded-full border border-dust-grey flex items-center justify-center text-taupe-grey/30 hover:text-racing-red hover:border-racing-red transition-all">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex gap-8 overflow-x-auto pb-12 no-scrollbar">
            {PRODUCTS.slice(0, 6).map((product) => (
              <div key={product.id} className="w-80 md:w-96 flex-shrink-0 group">
                <Link to={`/boutique/produits/${product.name.toLowerCase().replace(/ /g, '-')}`}>
                  <div className="bg-soft-blush rounded-[3rem] p-10 border border-dust-grey hover:border-racing-red transition-all duration-500 shadow-sm hover:shadow-2xl">
                    <div className="aspect-square mb-10 overflow-hidden rounded-[2rem] border border-dust-grey bg-white">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
                    </div>
                    <h4 className="text-xl font-display font-bold text-taupe-grey mb-6 line-clamp-1 uppercase leading-tight">{product.name}</h4>
                    <div className="flex justify-between items-center pt-6 border-t border-dust-grey">
                      <span className="text-2xl font-display font-extrabold text-taupe-grey">{product.price}</span>
                      <div className="w-12 h-12 bg-taupe-grey text-white rounded-2xl flex items-center justify-center hover:bg-racing-red transition-all shadow-xl">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Section Engagement Qualité */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-[1600px] mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Engagement Qualité</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-white uppercase leading-[1]">Pourquoi Rubis ?</h3>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { icon: <ShieldCheck className="w-8 h-8" />, title: 'Inspection qualité', desc: 'Contrôle rigoureux avant chaque expédition.' },
              { icon: <Cpu className="w-8 h-8" />, title: 'Support technique', desc: 'Assistance experte pour vos configurations.' },
              { icon: <Zap className="w-8 h-8" />, title: 'Livraison rapide', desc: 'Stock local à Abidjan pour une réactivité maximale.' },
              { icon: <Rocket className="w-8 h-8" />, title: 'Service après-vente', desc: 'Garantie et maintenance de vos équipements.' },
              { icon: <Award className="w-8 h-8" />, title: 'Partenaire B2B fiable', desc: '10+ ans d\'expertise en Afrique de l\'Ouest.' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center text-racing-red mx-auto mb-8 border border-white/10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="text-lg font-display font-bold text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Final */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-[1600px] mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Partenariat B2B</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Besoin d’un partenaire <span className="text-racing-red">fiable</span> ?
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Discutons de vos besoins en volume et obtenez des conditions préférentielles pour vos projets.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Demander un devis
              </Link>
              <Link to="/contact" className="px-12 py-6 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/10 uppercase tracking-widest text-xs backdrop-blur-sm">
                Service commercial
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Flottant */}
      <a 
        href="https://wa.me/2250566982608" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50 group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-full mr-4 px-6 py-3 bg-white text-taupe-grey text-[10px] font-bold rounded-full shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest border border-dust-grey">
          Besoin d'aide ? Discutez avec nous
        </span>
      </a>

      {/* Filter Drawer for Mobile */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-taupe-grey/60 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-[70] rounded-t-[3rem] max-h-[90vh] flex flex-col border-t border-dust-grey"
            >
              <div className="p-8 border-b border-dust-grey flex items-center justify-between">
                <h3 className="text-xl font-display font-bold text-taupe-grey uppercase">Filtres</h3>
                <button onClick={() => setIsFilterDrawerOpen(false)} className="w-12 h-12 flex items-center justify-center bg-soft-blush rounded-full border border-dust-grey">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-grow overflow-y-auto p-8 space-y-10 no-scrollbar">
                <div>
                  <h4 className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em] mb-6">Catégories</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left text-[10px] py-4 px-5 rounded-full transition-all uppercase font-bold tracking-tight ${selectedCategory === cat ? 'bg-racing-red text-white' : 'bg-soft-blush text-taupe-grey/60 border border-dust-grey'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em] mb-6">Disponibilité</h4>
                  <div className="space-y-4">
                    {['En stock', 'Sur commande'].map(status => (
                      <label key={status} className="flex items-center gap-4 cursor-pointer">
                        <input type="checkbox" className="w-6 h-6 rounded-lg border border-dust-grey accent-racing-red" />
                        <span className="text-sm font-bold text-taupe-grey uppercase tracking-tight">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-dust-grey grid grid-cols-2 gap-4">
                <button 
                  onClick={() => {setSelectedCategory('Tous les produits'); setIsFilterDrawerOpen(false);}}
                  className="py-5 bg-soft-blush text-taupe-grey font-bold rounded-full text-[10px] uppercase tracking-widest border border-dust-grey"
                >
                  Réinitialiser
                </button>
                <button 
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="py-5 bg-racing-red text-white font-bold rounded-full text-[10px] uppercase tracking-widest shadow-xl shadow-racing-red/20"
                >
                  Appliquer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Product Schema JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "itemListElement": PRODUCTS.map((p, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "item": {
              "@type": "Product",
              "name": p.name,
              "image": p.image,
              "category": p.category,
              "sku": p.ref,
              "offers": {
                "@type": "Offer",
                "priceCurrency": "XOF",
                "availability": "https://schema.org/InStock"
              }
            }
          }))
        })}
      </script>
    </div>
  );
};

export default ProductsPage;
