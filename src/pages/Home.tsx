import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, Network, Cloud, Shield, Layout, Smartphone, 
  Video, Phone, MessageSquare, Award, Rocket, 
  CheckCircle2, Globe, Zap, Play, ArrowRight, Star
} from 'lucide-react';

// --- Types ---
interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Value {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

// --- Data ---
const SERVICES: Service[] = [
  { id: 1, title: 'Infrastructures Réseau', description: 'Conception et déploiement de réseaux robustes et sécurisés pour votre entreprise.', icon: <Network className="w-8 h-8" /> },
  { id: 2, title: 'Énergie Intelligente', description: 'Solutions énergétiques durables et monitoring intelligent pour optimiser vos coûts.', icon: <Zap className="w-8 h-8" /> },
  { id: 3, title: 'Téléphonie IP', description: 'Communications unifiées et solutions VoIP haute performance.', icon: <Phone className="w-8 h-8" /> },
  { id: 4, title: 'Vidéoconférence', description: 'Systèmes de collaboration à distance immersifs et fluides.', icon: <Video className="w-8 h-8" /> },
  { id: 5, title: 'Sécurité & Surveillance', description: 'Protection physique et numérique de vos actifs critiques.', icon: <Shield className="w-8 h-8" /> },
  { id: 6, title: 'Web Design & Identité', description: 'Création d\'expériences digitales mémorables et d\'identités de marque fortes.', icon: <Layout className="w-8 h-8" /> },
  { id: 7, title: 'Applications Web & Mobile', description: 'Développement sur mesure de solutions logicielles innovantes.', icon: <Smartphone className="w-8 h-8" /> },
  { id: 8, title: 'Solutions Cloud', description: 'Migration et gestion de vos infrastructures dans le cloud.', icon: <Cloud className="w-8 h-8" /> },
  { id: 9, title: 'Accompagnement Stratégique', description: 'Conseil en transformation digitale pour booster votre croissance.', icon: <Rocket className="w-8 h-8" /> },
];

const VALUES: Value[] = [
  { title: 'Mission', description: 'Propulser les entreprises ivoiriennes vers l\'excellence technologique.', icon: <Rocket className="w-6 h-6" /> },
  { title: 'Vision', description: 'Devenir le leader de l\'innovation durable en Afrique de l\'Ouest.', icon: <Globe className="w-6 h-6" /> },
  { title: 'Excellence', description: 'Une rigueur absolue dans chaque ligne de code et chaque déploiement.', icon: <Award className="w-6 h-6" /> },
  { title: 'Innovation', description: 'Anticiper les besoins de demain grâce à une veille technologique constante.', icon: <Zap className="w-6 h-6" /> },
];

const PROJECTS: Project[] = [
  { id: 1, title: 'Modernisation Réseau', category: 'Réseau', image: 'https://picsum.photos/seed/net1/800/600', description: 'Refonte complète de l\'infrastructure réseau d\'une banque locale.' },
  { id: 2, title: 'Plateforme E-commerce', category: 'Design', image: 'https://picsum.photos/seed/web1/800/600', description: 'Design et développement d\'une marketplace premium.' },
  { id: 3, title: 'Sécurisation Cloud', category: 'Cloud', image: 'https://picsum.photos/seed/cloud1/800/600', description: 'Migration sécurisée vers AWS pour un grand groupe industriel.' },
  { id: 4, title: 'Smart Energy Dashboard', category: 'Énergie', image: 'https://picsum.photos/seed/energy1/800/600', description: 'Système de monitoring énergétique en temps réel.' },
  { id: 5, title: 'App Mobile Fintech', category: 'Applications', image: 'https://picsum.photos/seed/app1/800/600', description: 'Application de paiement mobile sécurisée.' },
  { id: 6, title: 'Vidéosurveillance IA', category: 'Sécurité', image: 'https://picsum.photos/seed/sec1/800/600', description: 'Déploiement de caméras intelligentes avec détection de mouvement.' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Jean-Marc Koffi', role: 'CTO, Banque Atlantique', content: 'Rubis Entreprises a transformé notre infrastructure réseau avec une efficacité remarquable. Un partenaire de confiance.', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Awa Diop', role: 'Directrice Innovation, CinetPay', content: 'Leur expertise en design et développement d\'applications est tout simplement au-dessus du lot. Je recommande vivement.', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Moussa Traoré', role: 'CEO, Notiline', content: 'Une équipe réactive et des solutions sur mesure qui ont boosté notre productivité dès le premier mois.', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Sarah Koné', role: 'Marketing Manager', content: 'Leur vision de l\'identité de marque a donné un nouveau souffle à notre entreprise.', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'Patrick Yao', role: 'IT Manager', content: 'Le support technique est exceptionnel. Ils sont toujours là quand on a besoin d\'eux.', avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: 6, name: 'Isabelle Touré', role: 'Fondatrice, TechHub', content: 'L\'innovation est au cœur de leur démarche. Travailler avec Rubis est un plaisir.', avatar: 'https://i.pravatar.cc/150?u=6' },
];

const PARTNERS = [
  { name: 'CinetPay', logo: 'https://picsum.photos/seed/cp/200/100?grayscale' },
  { name: 'Notiline', logo: 'https://picsum.photos/seed/nl/200/100?grayscale' },
  { name: 'Partner 3', logo: 'https://picsum.photos/seed/p3/200/100?grayscale' },
  { name: 'Partner 4', logo: 'https://picsum.photos/seed/p4/200/100?grayscale' },
  { name: 'Partner 5', logo: 'https://picsum.photos/seed/p5/200/100?grayscale' },
];

const AnimatedCounter = ({ value, label }: { value: number, label: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMiliseconds = 2000;
    let incrementTime = (totalMiliseconds / end);

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-display font-extrabold text-racing-red mb-2 tracking-tighter">{count}+</div>
      <div className="text-[11px] font-bold text-taupe-grey/40 uppercase tracking-[0.2em]">{label}</div>
    </div>
  );
};

const HomePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="relative">
      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-racing-red/5 via-transparent to-taupe-grey/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-racing-red/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-soft-blush border border-dust-grey rounded-full text-racing-red text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-6">
                Transformation Digitale Premium
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey leading-[0.9] mb-6 md:mb-8 uppercase">
                Donnons vie à vos <span className="text-racing-red">idées</span> ensemble.
              </h1>
              <p className="text-base md:text-xl text-taupe-grey/70 leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto lg:mx-0 font-medium">
                Rubis Entreprises accompagne les organisations en Côte d’Ivoire dans leur transformation digitale, leurs infrastructures technologiques et leur image de marque.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12 md:mb-16 justify-center lg:justify-start">
                <a href="#services" className="px-10 py-5 bg-racing-red text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/20 group touch-target uppercase tracking-widest text-xs">
                  🚀 Découvrir nos services
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2 md:gap-4 justify-center lg:justify-start">
                {['Réseau', 'Cloud', 'Sécurité', 'Design', 'Applications', 'Énergie'].map((badge) => (
                  <span key={badge} className="px-4 py-2 bg-white border border-dust-grey rounded-md text-[9px] md:text-[10px] font-bold text-taupe-grey/40 uppercase tracking-[0.2em]">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute right-[-5%] top-1/2 -translate-y-1/2 hidden lg:block w-1/2"
        >
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/tech/1200/1200" 
              alt="Technology" 
              className="rounded-[4rem] shadow-2xl border border-dust-grey"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-white via-transparent to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="py-32 bg-soft-blush">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center gap-4 mb-6 justify-center lg:justify-start">
                <div className="w-12 h-[1px] bg-racing-red" />
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em]">À propos de nous</h2>
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-extrabold text-taupe-grey mb-6 md:mb-10 leading-tight uppercase">
                L'innovation technologique au service de la Côte d'Ivoire.
              </h3>
              <div className="space-y-6 text-taupe-grey/70 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                <p>
                  Rubis Entreprises est née d'une vision claire : devenir le catalyseur de la transformation digitale en Afrique de l'Ouest. Basés à Abidjan, nous combinons expertise locale et standards internationaux pour offrir des solutions technologiques de pointe.
                </p>
                <p>
                  Notre approche repose sur l'excellence opérationnelle et l'innovation durable. Nous ne nous contentons pas de fournir des services ; nous bâtissons des partenariats stratégiques pour propulser votre croissance.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
              {VALUES.map((value, idx) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 md:p-10 bg-white rounded-[2.5rem] border border-dust-grey hover:border-racing-red transition-all group text-center sm:text-left"
                >
                  <div className="w-14 h-14 bg-soft-blush rounded-2xl flex items-center justify-center text-racing-red mb-8 group-hover:scale-110 transition-transform mx-auto sm:mx-0 border border-dust-grey">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-display font-bold text-taupe-grey mb-4 uppercase">{value.title}</h4>
                  <p className="text-sm text-taupe-grey/60 leading-relaxed font-medium">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 py-16 border-y border-dust-grey">
            <AnimatedCounter value={25} label="Clients satisfaits" />
            <AnimatedCounter value={78} label="Projets réalisés" />
            <AnimatedCounter value={10} label="Ans d'expertise" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Nos Services</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-8 uppercase leading-[1]">Un écosystème de solutions complet.</h3>
            <p className="text-taupe-grey/60 font-medium text-lg">
              De l'infrastructure réseau à l'intelligence artificielle, nous couvrons tous les aspects de votre environnement technologique.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group relative p-10 md:p-12 bg-white rounded-[3rem] border border-dust-grey hover:border-racing-red transition-all duration-500 overflow-hidden text-center sm:text-left"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-racing-red/5 rounded-bl-[5rem] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-taupe-grey text-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-racing-red transition-colors duration-300 shadow-xl mx-auto sm:mx-0">
                    {service.icon}
                  </div>
                  <h4 className="text-xl md:text-3xl font-display font-bold text-taupe-grey mb-6 group-hover:text-racing-red transition-colors uppercase">{service.title}</h4>
                  <p className="text-sm md:text-base text-taupe-grey/60 leading-relaxed font-medium">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-32 bg-taupe-grey overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border border-white/10"
              >
                <img 
                  src="https://picsum.photos/seed/team/800/1000" 
                  alt="Our Team" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-taupe-grey via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 p-10 bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-racing-red rounded-full flex items-center justify-center">
                      <CheckCircle2 className="text-white w-6 h-6" />
                    </div>
                    <div className="text-white font-display font-bold text-2xl uppercase">Qualité Certifiée</div>
                  </div>
                  <p className="text-white/70 text-sm font-medium">Nous appliquons les standards internationaux les plus stricts pour garantir votre succès.</p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Pourquoi nous choisir</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-12 leading-[1] uppercase">
                L'expertise locale avec une vision internationale.
              </h3>
              
              <div className="space-y-10">
                {[
                  { title: 'Solutions sur mesure', desc: 'Chaque entreprise est unique, nos solutions le sont aussi.', icon: <Layout className="w-6 h-6" /> },
                  { title: 'Accompagnement stratégique', desc: 'Nous vous conseillons à chaque étape de votre croissance.', icon: <Rocket className="w-6 h-6" /> },
                  { title: 'Support réactif 24/7', desc: 'Une équipe dédiée pour répondre à vos besoins en temps réel.', icon: <MessageSquare className="w-6 h-6" /> },
                  { title: 'Sécurité & Performance', desc: 'Le cœur de nos préoccupations pour vos infrastructures.', icon: <Shield className="w-6 h-6" /> },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-racing-red border border-white/10 group-hover:bg-racing-red group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold text-white mb-3 uppercase tracking-tight">{item.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Nos Réalisations</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Des projets qui parlent d'eux-mêmes.</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Tous', 'Réseau', 'Sécurité', 'Cloud', 'Énergie', 'Design', 'Applications'].map(cat => (
                <button
                  key={cat}
                  className={`px-8 py-3 rounded-full text-[10px] font-bold transition-all bg-soft-blush text-taupe-grey/60 hover:bg-taupe-grey/10 border border-dust-grey uppercase tracking-widest`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                className="group relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-dust-grey"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-taupe-grey via-taupe-grey/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <span className="text-racing-red text-[10px] font-bold uppercase tracking-[0.3em] mb-4">0{project.id} / {project.category}</span>
                  <h4 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4 uppercase leading-tight">{project.title}</h4>
                  <p className="text-white/70 text-sm mb-8 line-clamp-2 font-medium">{project.description}</p>
                  <button className="w-fit px-8 py-3 bg-white text-taupe-grey text-[10px] font-bold rounded-full hover:bg-racing-red hover:text-white transition-all uppercase tracking-widest">
                    Voir le projet
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-soft-blush overflow-hidden border-t border-dust-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Témoignages</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Ce que disent nos clients.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-white rounded-[3rem] border border-dust-grey relative group"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-racing-red text-racing-red" />
                  ))}
                </div>
                <p className="text-lg text-taupe-grey/80 font-medium mb-10 italic leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full grayscale border-2 border-dust-grey" />
                  <div>
                    <div className="font-display font-bold text-taupe-grey uppercase tracking-tight">{t.name}</div>
                    <div className="text-[10px] font-bold text-racing-red uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24">
            <p className="text-center text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.5em] mb-16">Ils nous font confiance</p>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              {PARTNERS.map((p, idx) => (
                <img key={idx} src={p.logo} alt={p.name} className="h-8 md:h-10 object-contain" referrerPolicy="no-referrer" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Prêt à démarrer ?</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Propulsez votre <span className="text-racing-red">business</span> au niveau supérieur.
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Rejoignez les entreprises qui ont choisi l'excellence technologique avec Rubis Entreprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Démarrer un projet
              </Link>
              <Link to="/portfolio" className="px-12 py-6 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/10 uppercase tracking-widest text-xs backdrop-blur-sm">
                Voir nos réalisations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
