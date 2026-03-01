import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, ChevronRight, ShieldCheck, Star,
  MessageSquare, ArrowLeft, Download, ShoppingBag,
  Zap, Cpu, Rocket, Shield, Globe, Award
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
  description?: string;
  specs?: { label: string; value: string }[];
}

// --- Data (Shared with Products.tsx) ---
const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: 'OLT GPON 16 Ports - Haute Densité', 
    category: 'OLT & ONU', 
    ref: 'RBS-OLT-16G', 
    image: 'https://picsum.photos/seed/olt1/800/800', 
    price: 'Sur devis', 
    moq: '1 unité', 
    stock: 'En stock', 
    rating: 5, 
    reviews: 12, 
    badge: 'BEST SELLER',
    description: 'L\'OLT GPON 16 ports de Rubis Entreprises est une solution de classe opérateur conçue pour les déploiements FTTH à grande échelle. Il offre une haute densité de ports, une fiabilité exceptionnelle et une gestion simplifiée pour les fournisseurs de services Internet.',
    specs: [
      { label: 'Ports PON', value: '16 ports GPON' },
      { label: 'Capacité de commutation', value: '208 Gbps' },
      { label: 'Uplink', value: '4*10GE SFP+, 4*GE SFP, 4*GE RJ45' },
      { label: 'Ratio de split', value: '1:128' },
      { label: 'Alimentation', value: 'Double AC/DC Redondante' }
    ]
  },
  { id: 2, name: 'Câble Fibre Optique ADSS 48 Fibres', category: 'Fibre Optique & Câbles', ref: 'RBS-FIB-ADSS48', image: 'https://picsum.photos/seed/fiber1/800/800', price: 'Sur devis', moq: '1000m', stock: 'En stock', rating: 4.8, reviews: 24, badge: 'CERTIFIED' },
  { id: 3, name: 'Routeur WiFi 6 Mesh Entreprise', category: 'Routeurs & WiFi', ref: 'RBS-WIFI6-MESH', image: 'https://picsum.photos/seed/router1/800/800', price: 'Sur devis', moq: '5 unités', stock: 'En stock', rating: 4.9, reviews: 8, badge: 'TOP' },
  { id: 4, name: 'Soudeuse Fibre Optique Haute Précision', category: 'Outils Fibre', ref: 'RBS-SPLICER-X1', image: 'https://picsum.photos/seed/splicer1/800/800', price: 'Sur devis', moq: '1 unité', stock: 'Sur commande', rating: 5, reviews: 15, badge: 'CERTIFIED' },
  { id: 5, name: 'ONU GPON WiFi AC Dual Band', category: 'OLT & ONU', ref: 'RBS-ONU-WAC', image: 'https://picsum.photos/seed/onu1/800/800', price: 'Sur devis', moq: '50 unités', stock: 'En stock', rating: 4.7, reviews: 32, badge: 'BEST SELLER' },
  { id: 6, name: 'Splitter Optique PLC 1:16', category: 'Composants Optiques', ref: 'RBS-SPL-116', image: 'https://picsum.photos/seed/splitter1/800/800', price: 'Sur devis', moq: '10 unités', stock: 'En stock', rating: 4.6, reviews: 18, badge: 'TOP' },
  { id: 7, name: 'Antenne 5G MIMO Extérieure', category: 'Équipements 5G', ref: 'RBS-5G-MIMO', image: 'https://picsum.photos/seed/5g1/800/800', price: 'Sur devis', moq: '2 unités', stock: 'Sur commande', rating: 4.9, reviews: 45, badge: 'CERTIFIED' },
  { id: 8, name: 'Onduleur Rackable 3kVA Online', category: 'Énergie & Onduleurs', ref: 'RBS-UPS-3K', image: 'https://picsum.photos/seed/ups2/800/800', price: 'Sur devis', moq: '1 unité', stock: 'En stock', rating: 4.8, reviews: 10, badge: 'TOP' },
];

const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const product = useMemo(() => {
    return PRODUCTS.find(p => p.name.toLowerCase().replace(/ /g, '-') === slug);
  }, [slug]);

  React.useEffect(() => {
    if (product) {
      document.title = `${product.name} | Rubis Entreprises`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Produit non trouvé</h1>
        <Link to="/boutique/produits" className="text-ruby font-bold hover:underline">Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <div className="bg-soft-blush min-h-screen font-sans">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-dust-grey py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-taupe-grey/40">
            <Link to="/" className="hover:text-racing-red transition-colors">Accueil</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/boutique" className="hover:text-racing-red transition-colors">Boutique</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/boutique/produits" className="hover:text-racing-red transition-colors">Produits</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-taupe-grey">{product.name}</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <Link to="/boutique/produits" className="inline-flex items-center gap-3 text-[10px] font-bold text-taupe-grey/60 hover:text-racing-red transition-colors mb-12 uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Retour au catalogue
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[4rem] border border-dust-grey shadow-2xl"
          >
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-soft-blush border border-dust-grey">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <div className="absolute top-8 left-8">
                  <span className="px-5 py-2 bg-racing-red text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-2xl shadow-racing-red/20">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-bold text-racing-red uppercase tracking-[0.3em]">{product.category}</span>
              <span className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-widest">REF: {product.ref}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-8 leading-[1] uppercase">{product.name}</h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-racing-red fill-current' : 'text-dust-grey'}`} />
                ))}
              </div>
              <span className="text-xs text-taupe-grey/40 font-bold uppercase tracking-widest">({product.reviews} avis)</span>
              <span className="hidden sm:block w-px h-4 bg-dust-grey" />
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-racing-red" />
                <span className="text-[10px] font-bold text-racing-red uppercase tracking-widest">Certifié</span>
              </div>
            </div>

            <div className="bg-white p-10 md:p-16 rounded-[4rem] border border-dust-grey shadow-2xl mb-12">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mb-10">
                <div>
                  <p className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-widest mb-3">Prix indicatif</p>
                  <p className="text-4xl md:text-5xl font-display font-extrabold text-racing-red">{product.price}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-widest mb-3">Quantité Min. (MOQ)</p>
                  <p className="text-xl font-display font-bold text-taupe-grey uppercase">{product.moq}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-10">
                <div className={`w-3 h-3 rounded-full ${product.stock === 'En stock' ? 'bg-racing-red' : 'bg-taupe-grey'}`} />
                <span className="text-[10px] font-bold text-taupe-grey/60 uppercase tracking-widest">{product.stock}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link to="/contact" className="px-10 py-5 bg-taupe-grey text-white font-bold rounded-full hover:bg-racing-red transition-all text-center shadow-2xl shadow-taupe-grey/20 uppercase tracking-widest text-[10px]">
                  Demander un devis
                </Link>
                <a href="https://wa.me/2250566982608" className="px-10 py-5 bg-[#25D366] text-white font-bold rounded-full hover:bg-[#25D366]/90 transition-all text-center flex items-center justify-center gap-3 shadow-2xl shadow-emerald-500/10 uppercase tracking-widest text-[10px]">
                  <MessageSquare className="w-5 h-5" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">Description</h3>
                <p className="text-base text-taupe-grey/60 leading-relaxed font-medium">
                  {product.description || "Ce produit de haute qualité est conçu pour répondre aux exigences les plus strictes des infrastructures réseau modernes. Fiabilité, performance et durabilité sont au cœur de sa conception."}
                </p>
              </div>

              {product.specs && (
                <div>
                  <h3 className="text-xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">Spécifications Techniques</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="flex justify-between py-4 border-b border-dust-grey group">
                        <span className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-widest group-hover:text-racing-red transition-colors">{spec.label}</span>
                        <span className="text-[10px] font-bold text-taupe-grey uppercase tracking-widest">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      {/* Garantie Section */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: <ShieldCheck className="w-10 h-10" />, title: 'Qualité Garantie', desc: 'Inspection rigoureuse.' },
              { icon: <Zap className="w-10 h-10" />, title: 'Livraison Rapide', desc: 'Stock local Abidjan.' },
              { icon: <Cpu className="w-10 h-10" />, title: 'Support Expert', desc: 'Assistance technique.' },
              { icon: <Globe className="w-10 h-10" />, title: 'Export Afrique', desc: 'Logistique intégrée.' },
            ].map((item, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center text-racing-red mx-auto mb-8 border border-white/10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="text-white font-display font-bold mb-3 uppercase tracking-tight">{item.title}</h4>
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": product.name,
          "image": product.image,
          "description": product.description,
          "sku": product.ref,
          "brand": {
            "@type": "Brand",
            "name": "Rubis Entreprises"
          },
          "offers": {
            "@type": "Offer",
            "priceCurrency": "XOF",
            "availability": "https://schema.org/InStock"
          }
        })}
      </script>
    </div>
  );
};

export default ProductDetailPage;
