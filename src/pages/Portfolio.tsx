import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, ArrowRight, Star, CheckCircle2, 
  Network, Shield, Cloud, Zap, Layout, Smartphone,
  X, ExternalLink, BarChart3, Users, Rocket
} from 'lucide-react';

interface ProjectDetail {
  id: number;
  title: string;
  category: string;
  image: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  tech: string[];
  results: string[];
  testimonial?: {
    text: string;
    author: string;
    role: string;
  };
}

const PROJECTS_DATA: ProjectDetail[] = [
  {
    id: 1,
    title: 'Modernisation Réseau Bancaire',
    category: 'Réseau',
    image: 'https://picsum.photos/seed/bank-net/800/600',
    summary: 'Refonte complète de l\'infrastructure réseau d\'une banque panafricaine.',
    context: 'Une institution bancaire majeure en Côte d\'Ivoire avec plus de 20 agences.',
    problem: 'Latences critiques, déconnexions fréquentes et manque de visibilité sur le trafic réseau.',
    solution: 'Déploiement d\'une architecture SD-WAN sécurisée avec redondance fibre et satellite.',
    tech: ['Cisco Meraki', 'Fortinet', 'SD-WAN', 'Fibre Optique'],
    results: ['Disponibilité de 99.99%', 'Réduction de 40% des coûts de maintenance', 'Sécurisation totale des flux'],
    testimonial: {
      text: "Rubis Entreprises a su répondre à nos exigences de sécurité les plus strictes tout en améliorant notre agilité opérationnelle.",
      author: "Jean-Marc K.",
      role: "DSI, Banque Atlantique"
    }
  },
  {
    id: 2,
    title: 'Plateforme E-commerce Premium',
    category: 'Web & Applications',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    summary: 'Design et développement d\'une marketplace haut de gamme pour le secteur du luxe.',
    context: 'Une startup ivoirienne souhaitant digitaliser l\'artisanat de luxe local.',
    problem: 'Absence de plateforme adaptée aux standards internationaux de l\'UX/UI.',
    solution: 'Création d\'une PWA (Progressive Web App) ultra-rapide avec un design minimaliste.',
    tech: ['React', 'Node.js', 'Tailwind CSS', 'Stripe API'],
    results: ['+150% de taux de conversion', 'Temps de chargement < 1s', 'Design primé'],
    testimonial: {
      text: "L'approche design de Rubis est unique. Ils ont capturé l'essence de notre marque dès le premier prototype.",
      author: "Awa D.",
      role: "Fondatrice, LuxeCI"
    }
  },
  {
    id: 3,
    title: 'Sécurisation Cloud Industriel',
    category: 'Cloud',
    image: 'https://picsum.photos/seed/cloud-ind/800/600',
    summary: 'Migration et sécurisation des données critiques d\'un groupe agro-industriel.',
    context: 'Un leader de la transformation de cacao avec des sites de production multiples.',
    problem: 'Risques élevés de perte de données et vulnérabilités face aux cyberattaques.',
    solution: 'Migration vers un Cloud Hybride avec chiffrement de bout en bout et backup immuable.',
    tech: ['AWS', 'Azure AD', 'Veeam', 'Encryption'],
    results: ['Zéro perte de données', 'Conformité RGPD/RGPD-CI', 'Accès distant sécurisé'],
  },
  {
    id: 4,
    title: 'Smart Energy Monitoring',
    category: 'Énergie',
    image: 'https://picsum.photos/seed/smart-energy/800/600',
    summary: 'Système de gestion intelligente de l\'énergie pour un complexe immobilier.',
    context: 'Un nouveau quartier résidentiel intelligent à Abidjan.',
    problem: 'Factures énergétiques imprévisibles et gaspillage important dans les parties communes.',
    solution: 'Installation de capteurs IoT et d\'un dashboard de monitoring en temps réel.',
    tech: ['IoT Sensors', 'Python', 'Grafana', 'MQTT'],
    results: ['-25% de consommation électrique', 'Détection proactive des fuites', 'Facturation automatisée'],
  },
  {
    id: 5,
    title: 'Vidéosurveillance IA',
    category: 'Sécurité',
    image: 'https://picsum.photos/seed/security-ia/800/600',
    summary: 'Déploiement d\'un système de surveillance par intelligence artificielle.',
    context: 'Une zone industrielle de 50 hectares.',
    problem: 'Difficulté à surveiller manuellement de vastes zones, intrusions nocturnes.',
    solution: 'Caméras thermiques avec analyse vidéo IA pour détection humaine et périmétrique.',
    tech: ['Hikvision IA', 'Milestone VMS', 'Deep Learning', 'Thermal Imaging'],
    results: ['Réduction de 90% des intrusions', 'Alertes temps réel sur mobile', 'Preuves HD exploitables'],
  },
  {
    id: 6,
    title: 'App Mobile Fintech',
    category: 'Web & Applications',
    image: 'https://picsum.photos/seed/fintech-app/800/600',
    summary: 'Application mobile de micro-crédit et épargne solidaire.',
    context: 'Une coopérative agricole souhaitant bancariser ses membres.',
    problem: 'Accès limité aux services bancaires traditionnels pour les agriculteurs.',
    solution: 'Application mobile offline-first avec intégration Mobile Money.',
    tech: ['Flutter', 'Firebase', 'CinetPay API', 'Offline Sync'],
    results: ['50,000 utilisateurs actifs', 'Plus de 1M€ de transactions', 'Inclusion financière'],
  }
];

const PortfolioPage = () => {
  const [filter, setFilter] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  const categories = ['Tous', 'Réseau', 'Sécurité', 'Cloud', 'Énergie', 'Web & Applications'];

  const filteredProjects = filter === 'Tous' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter);

  return (
    <div className="pt-20 bg-white">
      {/* 1. Hero Section */}
      <section className="relative py-40 bg-taupe-grey overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl"
            >
              <span className="inline-block px-6 py-2 bg-racing-red text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-10 rounded-full">
                Rubis Showcase
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight mb-12 uppercase">
                Nos réalisations, <span className="text-racing-red">votre future</span> réussite.
              </h1>
              <p className="text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed mb-16 font-medium">
                Découvrez comment nous transformons les défis technologiques en opportunités de croissance pour nos clients à travers l'Afrique de l'Ouest.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="/contact" className="px-12 py-6 bg-racing-red text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/20 group">
                  Démarrer votre projet
                </a>
                <div className="flex items-center gap-4 px-8 py-6 bg-white/5 border border-white/10 rounded-full text-white/70 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                  <BarChart3 className="w-4 h-4 text-racing-red" />
                  Performance Certifiée
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                  alt="Rubis Team Collaboration" 
                  className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Logo */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -right-12 w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl z-20"
              >
                <div className="w-16 h-16 bg-taupe-grey rounded-2xl flex items-center justify-center shadow-xl">
                  <div className="w-6 h-6 bg-white rotate-45" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Introduction Stratégique */}
      <section className="py-32 bg-white border-b border-dust-grey">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-12 uppercase leading-[1]">L'excellence au cœur de chaque projet.</h2>
            <p className="text-xl text-taupe-grey/60 leading-relaxed font-medium">
              Chaque réalisation est pour nous une occasion de démontrer notre engagement envers la performance, la sécurité et le design. Nous ne livrons pas seulement des systèmes, nous créons de la valeur mesurable pour votre organisation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Filtres & 4. Grille Portfolio */}
      <section className="py-32 bg-soft-blush">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3 mb-20">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-4 rounded-full text-[10px] font-bold transition-all uppercase tracking-widest border ${filter === cat ? 'bg-racing-red text-white border-racing-red shadow-2xl shadow-racing-red/20' : 'bg-white text-taupe-grey/40 border-dust-grey hover:border-racing-red hover:text-racing-red'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-dust-grey cursor-pointer bg-taupe-grey"
                  onClick={() => setSelectedProject(project)}
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-taupe-grey via-taupe-grey/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                    <span className="text-racing-red text-[10px] font-bold uppercase tracking-[0.4em] mb-4">0{project.id} / {project.category}</span>
                    <h4 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4 uppercase leading-tight">{project.title}</h4>
                    <p className="text-white/70 text-sm mb-8 line-clamp-2 font-medium">{project.summary}</p>
                    <button className="w-fit px-8 py-3 bg-white text-taupe-grey text-[10px] font-bold rounded-full hover:bg-racing-red hover:text-white transition-all uppercase tracking-widest">
                      Voir le projet
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Modal Détail Projet */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12"
          >
            <div className="absolute inset-0 bg-taupe-grey/95 backdrop-blur-xl" onClick={() => setSelectedProject(null)} />
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-6xl bg-white rounded-[4rem] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto border border-dust-grey"
            >
              <button 
                className="absolute top-8 right-8 z-10 w-14 h-14 bg-soft-blush rounded-full flex items-center justify-center text-taupe-grey hover:bg-racing-red hover:text-white transition-all border border-dust-grey"
                onClick={() => setSelectedProject(null)}
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid lg:grid-cols-2">
                <div className="h-64 lg:h-auto relative">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
                </div>
                <div className="p-10 md:p-20">
                  <span className="text-racing-red text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">{selectedProject.category}</span>
                  <h3 className="text-3xl md:text-5xl font-display font-extrabold text-taupe-grey mb-10 uppercase leading-[1]">{selectedProject.title}</h3>
                  
                  <div className="space-y-10">
                    <div>
                      <h4 className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.4em] mb-4">Contexte</h4>
                      <p className="text-lg text-taupe-grey/70 leading-relaxed font-medium">{selectedProject.context}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.4em] mb-4">Problématique</h4>
                      <p className="text-lg text-taupe-grey/70 leading-relaxed font-medium">{selectedProject.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.4em] mb-4">Solution</h4>
                      <p className="text-lg text-taupe-grey/70 leading-relaxed font-medium">{selectedProject.solution}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-10 border-t border-dust-grey">
                      <div>
                        <h4 className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.4em] mb-6">Technologies</h4>
                        <div className="flex flex-wrap gap-3">
                          {selectedProject.tech.map(t => (
                            <span key={t} className="px-4 py-2 bg-soft-blush border border-dust-grey rounded-lg text-[10px] font-bold text-taupe-grey/60 uppercase tracking-widest">{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.4em] mb-6">Résultats</h4>
                        <ul className="space-y-4">
                          {selectedProject.results.map(r => (
                            <li key={r} className="flex items-center gap-3 text-[10px] font-bold text-racing-red uppercase tracking-widest">
                              <CheckCircle2 className="w-4 h-4" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {selectedProject.testimonial && (
                      <div className="p-10 bg-soft-blush rounded-[3rem] border border-dust-grey relative">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-racing-red/5 rounded-bl-[5rem] -mr-12 -mt-12" />
                        <p className="text-xl text-taupe-grey/80 italic mb-8 font-medium leading-relaxed">"{selectedProject.testimonial.text}"</p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-taupe-grey rounded-xl border border-white/10" />
                          <div>
                            <div className="font-display font-bold text-taupe-grey uppercase tracking-tight">{selectedProject.testimonial.author}</div>
                            <div className="text-[10px] font-bold text-racing-red uppercase tracking-widest">{selectedProject.testimonial.role}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Section Impact & Résultats */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { val: 40, label: 'Amélioration Performance', suffix: '%' },
              { val: 30, label: 'Réduction Coûts', suffix: '%' },
              { val: 95, label: 'Satisfaction Client', suffix: '%' },
              { val: 100, label: 'Projets Sécurisés', suffix: '%' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-extrabold text-racing-red mb-4 leading-none tracking-tighter">{stat.val}{stat.suffix}</div>
                <div className="text-[11px] font-bold text-white/40 uppercase tracking-[0.3em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Section Partenaires */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.5em] mb-20">Ils ont choisi l'excellence</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {[
              { name: 'CinetPay', logo: 'https://picsum.photos/seed/cinetpay/200/80?grayscale' },
              { name: 'Notiline', logo: 'https://picsum.photos/seed/notiline/200/80?grayscale' },
              { name: 'Banque Atlantique', logo: 'https://picsum.photos/seed/atlantique/200/80?grayscale' },
              { name: 'LuxeCI', logo: 'https://picsum.photos/seed/luxeci/200/80?grayscale' },
              { name: 'AgroGroup', logo: 'https://picsum.photos/seed/agro/200/80?grayscale' }
            ].map((p, idx) => (
              <div key={idx} className="group flex flex-col items-center gap-6">
                <img 
                  src={p.logo} 
                  alt={p.name} 
                  className="h-10 md:h-12 object-contain filter transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Final */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Votre futur projet</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Et si votre projet était le <span className="text-racing-red">prochain</span> ?
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Discutons de vos ambitions et construisons ensemble la solution technologique qui fera la différence.
            </p>
            <div className="flex justify-center">
              <a href="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Discutons de votre projet
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* JSON-LD Project Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "itemListElement": PROJECTS_DATA.map((p, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "item": {
              "@type": "CreativeWork",
              "name": p.title,
              "description": p.summary,
              "image": p.image,
              "category": p.category
            }
          }))
        })}
      </script>
    </div>
  );
};

export default PortfolioPage;
