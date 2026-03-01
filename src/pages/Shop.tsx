import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, ChevronRight, 
  ShieldCheck, Globe, Rocket, FileCheck,
  Zap, Cpu
} from 'lucide-react';

// --- Data ---
const TEAM_SALES = [
  { name: 'Responsable Commercial B2B', role: 'Grands Comptes & Projets', image: 'https://i.pravatar.cc/150?u=sales1' },
  { name: 'Support Technique', role: 'Expertise & Déploiement', image: 'https://i.pravatar.cc/150?u=tech1' },
  { name: 'Service Export', role: 'Logistique Afrique de l\'Ouest', image: 'https://i.pravatar.cc/150?u=export1' },
];

const ShopPage = () => {
  React.useEffect(() => {
    document.title = "Fournisseur Technologique en Afrique | Rubis Entreprises";
  }, []);

  return (
    <div className="bg-soft-blush min-h-screen font-sans overflow-x-hidden">
      {/* 1. Hero Section Premium */}
      <section className="relative py-24 md:py-48 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-racing-red/5 via-transparent to-taupe-grey/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-racing-red/5 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-wrap gap-3 mb-10">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-racing-red text-white text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-2xl shadow-racing-red/20 border border-racing-red/30">
                  <ShieldCheck className="w-3 h-3" /> Fournisseur Vérifié
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-taupe-grey text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-dust-grey">
                  10+ ans d’expérience
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-taupe-grey text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-dust-grey">
                  95% satisfaction
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-taupe-grey leading-tight mb-10 uppercase">
                Votre Fournisseur <span className="text-racing-red">Technologique</span> de Confiance.
              </h1>
              <p className="text-base md:text-xl text-taupe-grey/70 leading-relaxed mb-12 font-medium">
                Spécialiste en équipements réseau, fibre optique, ONU/OLT, solutions WiFi, sécurité et infrastructures IT. Nous fournissons l'excellence technologique pour vos projets B2B.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/boutique/produits" className="px-10 py-5 bg-taupe-grey text-white font-bold rounded-full flex items-center justify-center gap-3 hover:bg-racing-red transition-all shadow-2xl shadow-taupe-grey/20 uppercase tracking-widest text-xs">
                  Voir tous les produits
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link to="/contact" className="px-10 py-5 bg-white border border-dust-grey text-taupe-grey font-bold rounded-full flex items-center justify-center gap-3 hover:bg-soft-blush transition-all uppercase tracking-widest text-xs">
                  Contacter le fournisseur
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-racing-red/10 rounded-[4rem] blur-3xl" />
                <img 
                  src="https://picsum.photos/seed/supplier/800/800" 
                  alt="Rubis Supplier" 
                  className="relative rounded-[4rem] shadow-2xl border border-dust-grey grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -left-10 p-10 bg-white rounded-[3rem] shadow-2xl border border-dust-grey max-w-xs">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-racing-red rounded-2xl flex items-center justify-center text-white shadow-xl">
                      <FileCheck className="w-7 h-7" />
                    </div>
                    <div className="text-taupe-grey font-display font-bold uppercase">Qualité Certifiée</div>
                  </div>
                  <p className="text-taupe-grey/50 text-xs font-medium leading-relaxed uppercase tracking-tight">Inspection systématique avant chaque export.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Section Équipe Commerciale */}
      <section className="py-32 bg-white border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Notre Équipe</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Des experts à votre écoute.</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-24">
            {TEAM_SALES.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-soft-blush p-12 md:p-16 rounded-[4rem] text-center group hover:bg-white hover:shadow-2xl transition-all duration-500 border border-dust-grey hover:border-racing-red"
              >
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mx-auto mb-10 border border-dust-grey shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-2xl md:text-3xl font-display font-bold text-taupe-grey mb-3 uppercase">{member.name}</h4>
                <p className="text-racing-red font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-10">{member.role}</p>
                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-taupe-grey text-white text-[10px] md:text-xs font-bold rounded-full hover:bg-racing-red transition-all uppercase tracking-widest shadow-xl">
                  Contacter maintenant
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. Pourquoi choisir Rubis */}
      <section className="py-32 bg-taupe-grey overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Pourquoi nous choisir</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-16 leading-[1] uppercase">
                Votre partenaire B2B fiable en Afrique.
              </h3>
              <div className="space-y-12">
                {[
                  { title: 'Produits certifiés et testés', desc: 'Chaque équipement subit une batterie de tests rigoureux avant expédition.', icon: <ShieldCheck className="w-8 h-8" /> },
                  { title: 'Stock disponible & Livraison rapide', desc: 'Nous maintenons un inventaire stratégique à Abidjan pour une réactivité maximale.', icon: <Zap className="w-8 h-8" /> },
                  { title: 'Support technique dédié', desc: 'Nos ingénieurs vous accompagnent dans le choix et le déploiement de vos solutions.', icon: <Cpu className="w-8 h-8" /> },
                  { title: 'Service après-vente réactif', desc: 'Un engagement de maintenance et de remplacement rapide pour vos actifs critiques.', icon: <Rocket className="w-8 h-8" /> },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 bg-white/5 rounded-[2rem] flex items-center justify-center text-racing-red border border-white/10 group-hover:bg-racing-red group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-2xl font-display font-bold text-white mb-3 uppercase tracking-tight">{item.title}</h4>
                      <p className="text-white/40 text-sm leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-8">
                  <div className="p-12 bg-white/5 backdrop-blur-md rounded-[4rem] border border-white/10 text-center">
                    <div className="text-4xl font-display font-extrabold text-racing-red mb-4 tracking-tighter">100%</div>
                    <div className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Conformité</div>
                  </div>
                  <div className="p-12 bg-racing-red rounded-[4rem] text-center shadow-2xl shadow-racing-red/20">
                    <div className="text-4xl font-display font-extrabold text-white mb-4 tracking-tighter">24h</div>
                    <div className="text-[11px] font-bold text-white/60 uppercase tracking-[0.2em]">Réponse Devis</div>
                  </div>
                </div>
                <div className="pt-16">
                  <div className="p-12 bg-white/10 rounded-[4rem] text-center h-full flex flex-col justify-center border border-white/10">
                    <div className="text-4xl font-display font-extrabold text-white mb-4 tracking-tighter">95%</div>
                    <div className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em]">Export Afrique</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Capacités Entreprise */}
      <section className="py-32 bg-white border-b border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="p-12 bg-soft-blush rounded-[4rem] border border-dust-grey group hover:border-racing-red transition-all duration-500">
              <div className="w-16 h-16 bg-racing-red/10 rounded-[2rem] flex items-center justify-center text-racing-red mb-10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500">
                <Cpu className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">R&D & Innovation</h4>
              <ul className="space-y-4 text-taupe-grey/60 text-sm font-medium uppercase tracking-tight">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Solutions personnalisées</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> OEM & ODM</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Veille technologique</li>
              </ul>
            </div>
            <div className="p-12 bg-soft-blush rounded-[4rem] border border-dust-grey group hover:border-racing-red transition-all duration-500">
              <div className="w-16 h-16 bg-racing-red/10 rounded-[2rem] flex items-center justify-center text-racing-red mb-10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500">
                <Globe className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">Capacité Commerciale</h4>
              <ul className="space-y-4 text-taupe-grey/60 text-sm font-medium uppercase tracking-tight">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> 95% export Afrique</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Partenaires régionaux</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Logistique intégrée</li>
              </ul>
            </div>
            <div className="p-12 bg-soft-blush rounded-[4rem] border border-dust-grey group hover:border-racing-red transition-all duration-500">
              <div className="w-16 h-16 bg-racing-red/10 rounded-[2rem] flex items-center justify-center text-racing-red mb-10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">Contrôle Qualité</h4>
              <ul className="space-y-4 text-taupe-grey/60 text-sm font-medium uppercase tracking-tight">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Inspection systématique</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Produits certifiés CE/ISO</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-racing-red" /> Traçabilité complète</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Événements & Projets */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Actualités</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Événements & Projets.</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: 'Participation au Salon Tech Africa', date: 'Janvier 2026', type: 'Événement', image: 'https://picsum.photos/seed/event1/600/400' },
              { title: 'Déploiement Fibre Optique - Zone Industrielle', date: 'Décembre 2025', type: 'Projet', image: 'https://picsum.photos/seed/project1/600/400' },
              { title: 'Nouveau Partenariat avec Cisco', date: 'Novembre 2025', type: 'Partenariat', image: 'https://picsum.photos/seed/partner1/600/400' },
            ].map((item, idx) => (
              <div key={idx} className="bg-soft-blush rounded-[3rem] overflow-hidden border border-dust-grey hover:border-racing-red transition-all duration-500 group">
                <div className="aspect-video overflow-hidden border-b border-dust-grey">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-bold text-racing-red uppercase tracking-[0.2em]">{item.type}</span>
                    <span className="text-[10px] text-taupe-grey/30 font-bold uppercase tracking-widest">{item.date}</span>
                  </div>
                  <h4 className="text-2xl font-display font-bold text-taupe-grey mb-8 uppercase leading-tight group-hover:text-racing-red transition-colors">{item.title}</h4>
                  <button className="text-[10px] font-bold text-taupe-grey hover:text-racing-red transition-colors flex items-center gap-3 uppercase tracking-widest">
                    Lire la suite <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA Final Premium */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Partenariat B2B</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-8 uppercase leading-tight">
              Besoin d’un fournisseur <span className="text-racing-red">fiable</span> ?
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-12 max-w-2xl mx-auto font-medium">
              Accédez à l'excellence technologique et sécurisez vos approvisionnements avec Rubis Entreprises.
            </p>
            <div className="flex justify-center">
              <Link to="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full text-xs hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest">
                Demander un devis maintenant
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product & Organization Schema JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Rubis Entreprises",
          "url": "https://rbs.ci",
          "logo": "https://rbs.ci/logo.png",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+2252722348882",
            "contactType": "customer service",
            "areaServed": "CI",
            "availableLanguage": ["French", "English"]
          }
        })}
      </script>
    </div>
  );
};

export default ShopPage;