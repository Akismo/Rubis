import React from 'react';
import { motion } from 'motion/react';
import { 
  Network, Zap, Phone, Video, Shield, Layout, Smartphone, Cloud, 
  Search, Cpu, CheckCircle2, ArrowRight, BarChart3, Users, Rocket,
  ShieldCheck, ZapOff, Globe, MessageSquare, ChevronRight
} from 'lucide-react';

const SERVICES_DETAIL = [
  {
    title: 'Infrastructures Réseau',
    description: 'Bâtissez le socle de votre performance numérique avec des réseaux agiles, scalables et ultra-sécurisés.',
    icon: <Network className="w-10 h-10" />,
    features: ['Audit de performance', 'Câblage structuré', 'WiFi Haute Densité', 'Switching & Routing'],
    benefit: 'Garantissez une connectivité sans faille pour vos collaborateurs.'
  },
  {
    title: 'Énergie Intelligente',
    description: 'Optimisez votre consommation énergétique grâce à des solutions de monitoring et de gestion intelligente.',
    icon: <Zap className="w-10 h-10" />,
    features: ['Monitoring temps réel', 'Solutions solaires', 'Onduleurs intelligents', 'Audit énergétique'],
    benefit: 'Réduisez vos coûts opérationnels de manière significative.'
  },
  {
    title: 'Téléphonie IP & Communications',
    description: 'Unifiez vos communications pour une collaboration fluide, quel que soit l\'endroit où se trouvent vos équipes.',
    icon: <Phone className="w-10 h-10" />,
    features: ['Standard IP-PBX', 'Communications unifiées', 'Softphones mobiles', 'Intégration CRM'],
    benefit: 'Améliorez la réactivité de votre service client.'
  },
  {
    title: 'Solutions de Vidéoconférence',
    description: 'Transformez vos réunions en expériences immersives avec des systèmes audio et vidéo de classe mondiale.',
    icon: <Video className="w-10 h-10" />,
    features: ['Salles Microsoft Teams/Zoom', 'Écrans interactifs', 'Audio haute fidélité', 'Installation clé en main'],
    benefit: 'Réduisez vos frais de déplacement et boostez la collaboration.'
  },
  {
    title: 'Sécurité & Surveillance',
    description: 'Protégez vos actifs physiques et numériques avec des systèmes de surveillance intelligents et proactifs.',
    icon: <Shield className="w-10 h-10" />,
    features: ['Vidéosurveillance IP', 'Contrôle d\'accès bio', 'Détection intrusion', 'Analyse vidéo IA'],
    benefit: 'Dormez sur vos deux oreilles avec une protection 24/7.'
  },
  {
    title: 'Web Design & Identité',
    description: 'Créez une présence digitale qui reflète l\'excellence de votre marque et convertit vos visiteurs.',
    icon: <Layout className="w-10 h-10" />,
    features: ['Design UI/UX Premium', 'Branding stratégique', 'Sites vitrines & E-commerce', 'Optimisation SEO'],
    benefit: 'Renforcez votre crédibilité et votre image de marque.'
  },
  {
    title: 'Applications Web & Mobile',
    description: 'Développez des outils métiers sur mesure pour automatiser vos processus et engager vos utilisateurs.',
    icon: <Smartphone className="w-10 h-10" />,
    features: ['Apps iOS & Android', 'Plateformes SaaS', 'Progressive Web Apps', 'Maintenance évolutive'],
    benefit: 'Gagnez en productivité grâce à des outils adaptés.'
  },
  {
    title: 'Solutions Cloud',
    description: 'Migrez vers le futur avec des infrastructures cloud flexibles, sécurisées et hautement disponibles.',
    icon: <Cloud className="w-10 h-10" />,
    features: ['Migration Cloud', 'Sauvegarde & DR', 'Cloud Hybride', 'Gestion Azure/AWS/GCP'],
    benefit: 'Accédez à vos données partout, tout le temps, en sécurité.'
  },
  {
    title: 'Accompagnement Stratégique',
    description: 'Bénéficiez d\'un conseil d\'expert pour aligner votre technologie sur vos objectifs business.',
    icon: <Rocket className="w-10 h-10" />,
    features: ['Schéma Directeur IT', 'Conseil en Innovation', 'Gestion de projet', 'Formation équipes'],
    benefit: 'Prenez les meilleures décisions technologiques pour votre futur.'
  }
];

const METHODOLOGY = [
  { step: '01', title: 'Audit & Analyse', desc: 'Nous plongeons dans votre environnement actuel pour identifier les opportunités d\'optimisation.' },
  { step: '02', title: 'Conception & Architecture', desc: 'Nos experts dessinent une solution sur mesure, alignée sur vos objectifs de performance.' },
  { step: '03', title: 'Déploiement', desc: 'Une mise en œuvre rigoureuse, minimisant les interruptions et garantissant la qualité.' },
  { step: '04', title: 'Support & Optimisation', desc: 'Un accompagnement continu pour faire évoluer vos solutions avec votre croissance.' }
];

const ServicesPage = () => {
  return (
    <div className="pt-20 bg-white">
      {/* 1. Hero Section - Matching About Page Style */}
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
                Expertise Technologique
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight mb-12 uppercase">
                L'excellence <span className="text-racing-red">technologique</span> <br />
                au service de votre performance.
              </h1>
              <p className="text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed mb-16 font-medium">
                Nous transformons la complexité en levier de croissance. Audit, architecture et déploiement de solutions critiques pour votre organisation.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="/contact" className="px-12 py-6 bg-racing-red text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/20 group">
                  Démarrer un projet
                </a>
                <div className="flex items-center gap-4 px-8 py-6 bg-white/5 border border-white/10 rounded-full text-white/70 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                  <div className="w-2 h-2 bg-racing-red rounded-full animate-pulse" />
                  Solutions Sur Mesure
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800" 
                  alt="Tech Infrastructure" 
                  className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Logo */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-12 -left-12 w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl z-20"
              >
                <div className="w-16 h-16 bg-taupe-grey rounded-2xl flex items-center justify-center shadow-xl">
                  <div className="w-6 h-6 bg-white rotate-45" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Grille Services - Technical Dashboard Style */}
      <section className="border-t border-dust-grey">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DETAIL.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group p-12 md:p-16 border-b border-r border-dust-grey hover:bg-taupe-grey transition-all duration-700 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="font-mono text-6xl font-bold text-taupe-grey group-hover:text-white">0{idx + 1}</span>
              </div>
              
              <div className="w-14 h-14 bg-soft-blush text-racing-red rounded-xl flex items-center justify-center mb-12 group-hover:bg-racing-red group-hover:text-white transition-all duration-500 shadow-sm">
                {service.icon}
              </div>
              
              <h4 className="text-2xl md:text-3xl font-display font-bold text-taupe-grey mb-8 group-hover:text-white transition-colors uppercase leading-tight">
                {service.title}
              </h4>
              
              <p className="text-base text-taupe-grey/60 mb-10 leading-relaxed font-medium group-hover:text-white/60 transition-colors">
                {service.description}
              </p>
              
              <ul className="space-y-4 mb-12">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-xs font-bold text-taupe-grey/40 group-hover:text-white/40 uppercase tracking-widest transition-colors">
                    <div className="w-1.5 h-1.5 bg-racing-red rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-8 border-t border-dust-grey/50 group-hover:border-white/10">
                <p className="text-[10px] font-bold text-racing-red uppercase tracking-[0.3em]">{service.benefit}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Méthodologie - Refined Style */}
      <section className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-8">Notre Processus</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">
                De la vision à la <span className="text-racing-red">réalité</span>.
              </h3>
            </div>
            <p className="text-taupe-grey/50 font-medium text-sm max-w-xs">
              Une approche rigoureuse en 4 étapes pour garantir l'excellence opérationnelle.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {METHODOLOGY.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-dust-grey hover:border-racing-red transition-all group shadow-sm hover:shadow-2xl"
              >
                <div className="text-5xl font-display font-extrabold text-racing-red/10 mb-8 group-hover:text-racing-red/20 transition-colors">{m.step}</div>
                <h4 className="text-xl font-display font-bold text-taupe-grey mb-6 uppercase">{m.title}</h4>
                <p className="text-taupe-grey/60 text-sm leading-relaxed font-medium">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA Final */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Une question ?</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Parlons de votre projet <span className="text-racing-red">technologique</span>.
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Prêt à passer à la vitesse supérieure ? Nos experts sont là pour vous accompagner.
            </p>
            <div className="flex justify-center">
              <a href="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Nous contacter
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* JSON-LD Services Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Transformation Digitale & IT Services",
          "provider": {
            "@type": "Organization",
            "name": "Rubis Entreprises",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Abidjan",
              "addressCountry": "CI"
            }
          },
          "areaServed": "CI",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Services Technologiques",
            "itemListElement": SERVICES_DETAIL.map(s => ({
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": s.title,
                "description": s.description
              }
            }))
          }
        })}
      </script>
    </div>
  );
};

export default ServicesPage;
