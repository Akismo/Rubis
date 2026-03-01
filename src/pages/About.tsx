import React from 'react';
import { motion } from 'motion/react';
import { 
  Rocket, Globe, Award, Zap, Target, Users, Shield, CheckCircle2, 
  ChevronRight, ArrowRight, Star, Clock, Heart, Briefcase
} from 'lucide-react';

const VALUES = [
  { title: 'Mission', description: 'Propulser les entreprises ivoiriennes vers l\'excellence technologique en fournissant des solutions innovantes et durables.', icon: <Target className="w-8 h-8" /> },
  { title: 'Vision', description: 'Devenir le leader incontesté de la transformation digitale en Afrique de l\'Ouest d\'ici 2030.', icon: <Globe className="w-8 h-8" /> },
  { title: 'Excellence', description: 'Une rigueur absolue dans chaque ligne de code, chaque déploiement et chaque interaction client.', icon: <Award className="w-8 h-8" /> },
  { title: 'Innovation', description: 'Anticiper les besoins futurs grâce à une veille technologique constante et une créativité sans limites.', icon: <Zap className="w-8 h-8" /> },
];

const TIMELINE = [
  { year: '2014', title: 'Fondation', description: 'Création de Rubis Entreprises à Abidjan avec une équipe de 3 passionnés.' },
  { year: '2017', title: 'Expansion Réseau', description: 'Lancement du pôle Infrastructures Réseau et Téléphonie IP.' },
  { year: '2020', title: 'Transformation Cloud', description: 'Accompagnement des premiers grands comptes vers le Cloud hybride.' },
  { year: '2023', title: 'Leadership Digital', description: 'Consolidation de notre position de leader en design et développement d\'applications.' },
  { year: '2025', title: 'Vision 2030', description: 'Lancement de notre pôle Énergie Intelligente et IA appliquée.' },
];

const TEAM = [
  { name: 'K. Komenan', role: 'Directeur Général', specialty: 'Stratégie & Innovation', image: 'https://i.pravatar.cc/300?u=dg' },
  { name: 'A. Kouamé', role: 'Directeur Technique', specialty: 'Infrastructures & Cloud', image: 'https://i.pravatar.cc/300?u=cto' },
  { name: 'S. Koné', role: 'Directrice Design', specialty: 'UX/UI & Branding', image: 'https://i.pravatar.cc/300?u=design' },
  { name: 'M. Traoré', role: 'Chef de Projet Senior', specialty: 'Gestion de la Performance', image: 'https://i.pravatar.cc/300?u=pm' },
];

const AboutPage = () => {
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
                L'ADN Rubis Entreprises
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight mb-12 uppercase">
                L’excellence <span className="text-racing-red">technologique</span> au service de la performance.
              </h1>
              <p className="text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed mb-16 font-medium">
                Nous ne sommes pas seulement une société technologique. Nous sommes votre partenaire stratégique pour bâtir l’avenir numérique de la Côte d’Ivoire.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="/services" className="px-12 py-6 bg-racing-red text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/20 group">
                  Découvrir nos services
                </a>
                <div className="flex items-center gap-4 px-8 py-6 bg-white/5 border border-white/10 rounded-full text-white/70 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                  <div className="w-2 h-2 bg-racing-red rounded-full animate-pulse" />
                  Vision 2030
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="Rubis Office" 
                  className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Logo */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -left-12 w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl z-20"
              >
                <div className="w-16 h-16 bg-taupe-grey rounded-2xl flex items-center justify-center shadow-xl">
                  <div className="w-6 h-6 bg-white rotate-45" />
                </div>
              </motion.div>
              {/* Decorative element */}
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-racing-red/20 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Notre Histoire */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-40"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-racing-red" />
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em]">Notre Histoire</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-12 leading-[1] uppercase">
                Une ambition ivoirienne, une vision africaine.
              </h3>
              <div className="space-y-8 text-taupe-grey/70 leading-relaxed text-lg font-medium max-w-xl">
                <p>
                  Fondée à Abidjan, Rubis Entreprises est née de la volonté de combler le fossé technologique entre les standards internationaux et les besoins locaux.
                </p>
                <p>
                  Depuis plus de 10 ans, nous accompagnons les leaders de l'économie ivoirienne dans leurs défis les plus complexes. Notre parcours est marqué par une quête incessante de l'excellence.
                </p>
              </div>
            </motion.div>
            
            <div className="space-y-16">
              {TIMELINE.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-12 group"
                >
                  <div className="flex flex-col items-center">
                    <div className="text-5xl md:text-7xl font-display font-extrabold text-dust-grey group-hover:text-racing-red transition-colors duration-500 leading-none">
                      {item.year.slice(2)}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-dust-grey w-full">
                    <h4 className="text-xl font-display font-bold text-taupe-grey mb-4 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-sm text-taupe-grey/50 leading-relaxed font-medium">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission / Vision / Valeurs */}
      <section className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Nos Piliers</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Ce qui nous définit.</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-white rounded-[3rem] border border-dust-grey hover:border-racing-red transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-taupe-grey text-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-racing-red transition-colors duration-300 shadow-xl">
                  {value.icon}
                </div>
                <h4 className="text-xl font-display font-bold text-taupe-grey mb-6 uppercase tracking-tight">{value.title}</h4>
                <p className="text-sm text-taupe-grey/60 leading-relaxed font-medium">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Notre Expertise */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-[4rem] overflow-hidden shadow-2xl border border-dust-grey"
              >
                <img src="https://picsum.photos/seed/expertise/800/1000" alt="Expertise" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-racing-red/10 rounded-full blur-3xl animate-pulse" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-8">Notre Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-12 leading-[1] uppercase">
                Une méthodologie centrée sur la performance.
              </h3>
              <div className="space-y-12">
                {[
                  { title: 'Approche orientée performance', desc: 'Chaque solution est conçue pour maximiser votre ROI et l\'efficacité de vos processus.', icon: <Zap className="w-6 h-6" /> },
                  { title: 'Méthodologie centrée utilisateur', desc: 'Nous plaçons l\'expérience humaine au cœur de nos développements technologiques.', icon: <Users className="w-6 h-6" /> },
                  { title: 'Sécurité Native', desc: 'La protection de vos données et de vos infrastructures est intégrée dès la conception.', icon: <Shield className="w-6 h-6" /> },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="w-16 h-16 bg-soft-blush border border-dust-grey rounded-2xl flex items-center justify-center text-racing-red flex-shrink-0 group-hover:bg-racing-red group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold text-taupe-grey mb-3 uppercase tracking-tight">{item.title}</h4>
                      <p className="text-sm text-taupe-grey/60 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Chiffres Clés */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { val: 25, label: 'Clients Premium' },
              { val: 78, label: 'Projets Réalisés' },
              { val: 10, label: 'Ans d\'Expertise' },
              { val: 95, label: 'Satisfaction Client', suffix: '%' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-extrabold text-racing-red mb-4 leading-none tracking-tighter">{stat.val}{stat.suffix || '+'}</div>
                <div className="text-[11px] font-bold text-white/40 uppercase tracking-[0.3em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Notre Équipe */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Notre Équipe</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Les visages de l'excellence.</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {TEAM.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-10 inline-block">
                  <div className="w-56 h-56 md:w-64 md:h-64 rounded-[3rem] overflow-hidden border border-dust-grey group-hover:border-racing-red transition-all duration-500">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" loading="lazy" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-racing-red rounded-2xl flex items-center justify-center text-white shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                </div>
                <h4 className="text-2xl font-display font-extrabold text-taupe-grey mb-2 uppercase tracking-tight">{member.name}</h4>
                <p className="text-racing-red font-bold text-[10px] mb-3 uppercase tracking-widest">{member.role}</p>
                <p className="text-taupe-grey/40 text-[10px] font-bold uppercase tracking-[0.2em]">{member.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Pourquoi nous faire confiance */}
      <section className="py-32 bg-soft-blush border-t border-dust-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[4rem] p-16 md:p-24 border border-dust-grey relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-racing-red/5 rounded-bl-[10rem] -mr-32 -mt-32" />
            <div className="grid lg:grid-cols-2 gap-24 items-center relative z-10">
              <div>
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-8">Engagement</h2>
                <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey mb-12 leading-[1] uppercase">
                  Pourquoi Rubis Entreprises est votre meilleur choix.
                </h3>
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    'Expertise locale & vision globale',
                    'Solutions 100% sur mesure',
                    'Support technique réactif',
                    'Engagement qualité certifié',
                    'Innovation constante',
                    'Sécurité des données garantie'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <CheckCircle2 className="text-racing-red w-5 h-5 flex-shrink-0" />
                      <span className="text-taupe-grey/70 font-bold text-xs uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="p-12 bg-taupe-grey rounded-[3rem] text-white border border-white/10 shadow-2xl">
                  <div className="flex gap-1 text-racing-red mb-8">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-2xl italic leading-relaxed mb-10 font-medium">
                    "Travailler avec Rubis Entreprises a été un tournant pour notre organisation. Leur professionnalisme et leur vision technologique sont incomparables en Côte d'Ivoire."
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl border border-white/10" />
                    <div>
                      <div className="font-display font-bold text-xl uppercase tracking-tight">Directeur Innovation</div>
                      <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Grand Groupe Industriel</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA Finale */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Prêt à collaborer ?</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Prêt à collaborer avec <span className="text-racing-red">l'excellence</span> ?
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Discutons de vos ambitions et construisons ensemble la solution qui propulsera votre entreprise.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Démarrer un projet
              </a>
              <a href="/services" className="px-12 py-6 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/10 uppercase tracking-widest text-xs backdrop-blur-sm">
                Nos services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
