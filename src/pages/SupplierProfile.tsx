import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Award, Globe, Rocket, Zap, 
  CheckCircle2, Download, Star, MessageSquare, 
  Clock, Truck, BarChart3, Users, Building2, 
  Search, FileCheck, Shield, Cpu, ChevronRight,
  Camera, Eye, Factory, PackageCheck, Headphones,
  Quote
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SupplierProfile = () => {
  React.useEffect(() => {
    document.title = "Profil Fournisseur Vérifié | Rubis Entreprises";
  }, []);

  return (
    <div className="bg-soft-blush min-h-screen font-sans overflow-x-hidden">
      {/* 1. HERO PROFIL ENTREPRISE */}
      <section className="relative py-24 md:py-32 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-racing-red/5 via-transparent to-taupe-grey/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-racing-red/5 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap justify-center gap-3 mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-2 bg-racing-red text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] rounded-full shadow-2xl shadow-racing-red/20 border border-racing-red/30">
                  <ShieldCheck className="w-4 h-4" /> Fournisseur Vérifié
                </span>
                <span className="inline-flex items-center gap-2 px-5 py-2 bg-white text-taupe-grey text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] rounded-full border border-dust-grey">
                  <Award className="w-4 h-4" /> 10+ ans d’expérience
                </span>
                <span className="inline-flex items-center gap-2 px-5 py-2 bg-white text-taupe-grey text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] rounded-full border border-dust-grey">
                  <CheckCircle2 className="w-4 h-4" /> Produits certifiés
                </span>
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-10">
                <div className="relative group">
                  <div className="absolute inset-0 bg-racing-red rounded-[2rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
                  <img 
                    src="https://picsum.photos/seed/rubis-logo/200/200" 
                    alt="Rubis Entreprises Logo" 
                    className="relative w-24 h-24 md:w-32 md:h-32 rounded-[2rem] border border-dust-grey shadow-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey leading-[0.9] text-center md:text-left uppercase">
                  Profil de <span className="text-racing-red">l’Entreprise</span>
                </h1>
              </div>
              <p className="text-base md:text-xl text-taupe-grey/70 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
                Votre partenaire technologique fiable en Afrique. Nous fournissons des solutions d'infrastructure de classe mondiale.
              </p>
              
              <button className="w-full sm:w-auto px-10 py-5 bg-taupe-grey text-white font-bold rounded-full flex items-center justify-center gap-3 active:scale-95 transition-all shadow-2xl shadow-taupe-grey/20 uppercase tracking-widest text-xs">
                <Download className="w-5 h-5" />
                Télécharger le profil entreprise (PDF)
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SECTION APERÇU ENTREPRISE */}
      <section className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-racing-red" />
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em]">Aperçu institutionnel</h2>
              </div>
              <h3 className="text-3xl md:text-6xl font-display font-extrabold text-taupe-grey mb-10 uppercase leading-[1]">Expertise & Spécialisation.</h3>
              <p className="text-taupe-grey/60 leading-relaxed mb-10 font-medium text-lg">
                Rubis Entreprises s'est imposée comme un leader incontournable dans la distribution et l'intégration de solutions technologiques avancées. Notre engagement envers l'excellence nous permet d'accompagner les entreprises dans leur transformation numérique avec des équipements certifiés.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Équipements réseau', 'Fibre optique', 
                  'Solutions WiFi', 'Sécurité & vidéosurveillance',
                  'Énergie & onduleurs', 'Solutions IT'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-dust-grey shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-racing-red" />
                    <span className="text-sm font-bold text-taupe-grey uppercase tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Année de création', value: '2014', icon: <Building2 className="w-6 h-6" /> },
                { label: 'Années d’expérience', value: '10+', icon: <Award className="w-6 h-6" /> },
                { label: 'Projets livrés', value: '500+', icon: <Rocket className="w-6 h-6" /> },
                { label: 'Clients satisfaits', value: '250+', icon: <Users className="w-6 h-6" /> },
                { label: 'Partenaires', value: '15+', icon: <Globe className="w-6 h-6" /> },
                { label: 'Pays couverts', value: '5', icon: <Zap className="w-6 h-6" /> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-dust-grey hover:border-racing-red transition-all group">
                  <div className="text-racing-red mb-6 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-display font-extrabold text-taupe-grey mb-2 tracking-tighter">{stat.value}</div>
                  <div className="text-[11px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION MOT DU DIRECTEUR */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-32 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-racing-red/5 rounded-full blur-3xl" />
                <div className="relative w-72 h-72 md:w-[500px] md:h-[500px] rounded-full p-3 border border-dust-grey shadow-2xl overflow-hidden bg-white">
                  <img 
                    src="https://picsum.photos/seed/director/600/600" 
                    alt="Directeur Général" 
                    className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-3 text-racing-red font-bold uppercase tracking-[0.4em] text-xs mb-8">
                <div className="w-12 h-[1px] bg-racing-red" />
                Mot du Directeur
              </div>
              <h3 className="text-3xl md:text-6xl font-display font-extrabold text-taupe-grey mb-4 uppercase leading-[1]">Ibrahim Koné</h3>
              <p className="text-racing-red font-bold text-xs md:text-sm uppercase tracking-[0.3em] mb-12">Directeur Général – Rubis Entreprises</p>
              
              <div className="relative mb-12">
                <Quote className="absolute -top-12 -left-12 w-24 h-24 text-racing-red/5 -z-10" />
                <p className="text-xl md:text-2xl text-taupe-grey/80 leading-relaxed italic font-medium">
                  "Chez Rubis Entreprises, notre vision dépasse la simple fourniture d'équipements. Nous nous engageons à bâtir des infrastructures technologiques résilientes qui soutiennent la croissance de l'Afrique. La fiabilité, l'innovation et l'engagement qualité sont les piliers de chaque partenariat que nous nouons. Ensemble, connectons l'avenir avec excellence."
                </p>
              </div>
              
              <div className="flex flex-col items-center lg:items-start">
                <div className="w-24 h-[1px] bg-dust-grey mb-6" />
                <p className="font-display font-bold text-taupe-grey uppercase text-lg">Ibrahim Koné</p>
                <p className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-widest">Directeur Général</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SECTION PERFORMANCE FOURNISSEUR */}
      <section className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Performance</h2>
            <h3 className="text-4xl md:text-7xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Indicateurs de fiabilité.</h3>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Star className="w-8 h-8" />, label: 'Note moyenne', value: '4.9/5', color: 'text-racing-red' },
              { icon: <Clock className="w-8 h-8" />, label: 'Temps de réponse', value: '< 2h', color: 'text-taupe-grey' },
              { icon: <Truck className="w-8 h-8" />, label: 'Taux de livraison', value: '98.5%', color: 'text-racing-red' },
              { icon: <BarChart3 className="w-8 h-8" />, label: 'Volume d’activité', value: 'Élevé', color: 'text-taupe-grey' },
            ].map((perf, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] text-center border border-dust-grey hover:border-racing-red transition-all">
                <div className={`${perf.color} mb-8 flex justify-center`}>
                  {perf.icon}
                </div>
                <div className="text-3xl md:text-5xl font-display font-extrabold text-taupe-grey mb-4">{perf.value}</div>
                <div className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.2em]">{perf.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION CAPACITÉS & INFRASTRUCTURE */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-24">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-racing-red" />
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em]">Infrastructure</h2>
              </div>
              <h3 className="text-3xl md:text-6xl font-display font-extrabold text-taupe-grey mb-8 uppercase leading-[1]">Capacités & Logistique.</h3>
              <p className="text-taupe-grey/60 leading-relaxed font-medium text-lg">
                Nous disposons d'une infrastructure robuste pour répondre aux demandes les plus exigeantes du marché africain.
              </p>
            </div>
            
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {[
                { icon: <Rocket className="w-6 h-6" />, title: 'R&D & Innovation', desc: 'Veille technologique constante pour proposer les dernières innovations.' },
                { icon: <Factory className="w-6 h-6" />, title: 'Capacité logistique', desc: 'Entrepôts sécurisés à Abidjan pour un stock permanent.' },
                { icon: <Globe className="w-6 h-6" />, title: 'Service export', desc: 'Livraison rapide dans toute la sous-région Ouest-Africaine.' },
                { icon: <Headphones className="w-6 h-6" />, title: 'Support technique dédié', desc: 'Ingénieurs certifiés disponibles pour vos configurations.' },
                { icon: <PackageCheck className="w-6 h-6" />, title: 'Inspection qualité', desc: 'Chaque produit est testé avant expédition finale.' },
              ].map((cap, idx) => (
                <div key={idx} className="p-8 bg-soft-blush rounded-[2.5rem] border border-dust-grey shadow-sm flex gap-6">
                  <div className="w-14 h-14 bg-white border border-dust-grey text-racing-red rounded-2xl flex items-center justify-center flex-shrink-0">
                    {cap.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-taupe-grey mb-3 uppercase tracking-tight">{cap.title}</h4>
                    <p className="text-sm text-taupe-grey/50 leading-relaxed font-medium">{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION CERTIFICATIONS */}
      <section id="certifications" className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Conformité</h2>
            <h3 className="text-4xl md:text-7xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Certifications Internationales.</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16">
            {[
              { name: 'ISO 9001', img: 'https://picsum.photos/seed/iso-cert/300/300' },
              { name: 'CE', img: 'https://picsum.photos/seed/ce-cert/300/300' },
              { name: 'RoHS', img: 'https://picsum.photos/seed/rohs-cert/300/300' },
              { name: 'Inspection Qualité', img: 'https://picsum.photos/seed/quality-cert/300/300' },
              { name: 'Traçabilité', img: 'https://picsum.photos/seed/trace-cert/300/300' }
            ].map((cert, idx) => (
              <div key={idx} className="flex flex-col items-center gap-6 group">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2.5rem] border border-dust-grey flex items-center justify-center p-6 bg-white shadow-2xl group-hover:border-racing-red transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-racing-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img 
                    src={cert.img} 
                    alt={cert.name} 
                    className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center">
                  <p className="text-[10px] md:text-xs font-bold text-taupe-grey uppercase tracking-[0.2em] mb-2">{cert.name}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-racing-red/10 rounded text-[8px] font-bold text-racing-red uppercase tracking-widest border border-racing-red/20">
                    <ShieldCheck className="w-3 h-3" /> Officiel
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="px-12 py-5 bg-taupe-grey text-white font-bold rounded-full active:scale-95 transition-all shadow-2xl uppercase tracking-widest text-xs">
              Voir les certificats
            </button>
          </div>
        </div>
      </section>

      {/* 7. SECTION CONTRÔLE QUALITÉ */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(232,29,37,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">Engagement</h2>
            <h3 className="text-4xl md:text-7xl font-display font-extrabold text-white mb-16 uppercase leading-[1]">Notre engagement qualité.</h3>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: 'Inspection de tous les produits', desc: 'Vérification physique et technique systématique.' },
                { title: 'Tests techniques', desc: 'Bancs d\'essais pour les équipements actifs et passifs.' },
                { title: 'Conformité internationale', desc: 'Respect strict des normes IEEE et ITU-T.' },
                { title: 'Suivi post-livraison', desc: 'Garantie constructeur et support local réactif.' },
              ].map((item, idx) => (
                <div key={idx} className="p-10 bg-white/5 border border-white/10 rounded-[3rem] text-left">
                  <CheckCircle2 className="w-10 h-10 text-racing-red mb-8" />
                  <h4 className="text-xl font-display font-bold text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION MARCHÉS & CLIENTS */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-soft-blush p-12 rounded-[4rem] border border-dust-grey shadow-sm">
              <h3 className="text-3xl font-display font-extrabold text-taupe-grey mb-10 flex items-center gap-4 uppercase">
                <Globe className="w-8 h-8 text-racing-red" /> Marchés principaux
              </h3>
              <div className="space-y-8">
                {[
                  { region: 'Afrique de l’Ouest', share: '75%', countries: 'Côte d\'Ivoire, Sénégal, Mali, Burkina Faso' },
                  { region: 'Afrique Centrale', share: '15%', countries: 'Cameroun, Gabon, Congo' },
                  { region: 'Partenaires internationaux', share: '10%', countries: 'Europe, Asie' },
                ].map((market, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-display font-bold text-taupe-grey uppercase">{market.region}</span>
                      <span className="text-racing-red font-display font-extrabold">{market.share}</span>
                    </div>
                    <div className="w-full h-3 bg-white border border-dust-grey rounded-full overflow-hidden mb-3">
                      <div className="h-full bg-racing-red" style={{ width: market.share }} />
                    </div>
                    <p className="text-[10px] font-bold text-taupe-grey/40 uppercase tracking-widest">{market.countries}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-taupe-grey p-12 rounded-[4rem] text-white">
              <h3 className="text-3xl font-display font-extrabold mb-10 flex items-center gap-4 uppercase">
                <Users className="w-8 h-8 text-racing-red" /> Types de clients
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  'Distributeurs', 'Entreprises', 'Ingénieurs réseaux', 
                  'Administrations', 'Grossistes', 'Opérateurs Télécom'
                ].map((client, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10">
                    <CheckCircle2 className="w-5 h-5 text-racing-red" />
                    <span className="text-sm font-bold uppercase tracking-tight">{client}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SECTION ÉQUIPE DIRIGEANTE */}
      <section className="py-32 bg-soft-blush border-y border-dust-grey">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-24">
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-6">L'équipe</h2>
            <h3 className="text-4xl md:text-7xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Direction & Support.</h3>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-12">
            {[
              { role: 'Responsable Commercial', name: 'Jean-Marc Kouadio', image: 'https://picsum.photos/seed/p1/400/400' },
              { role: 'Support Technique', name: 'Drissa Traoré', image: 'https://picsum.photos/seed/p2/400/400' },
              { role: 'Responsable Logistique', name: 'Marie-Laure N\'Guessan', image: 'https://picsum.photos/seed/p3/400/400' },
            ].map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <div className="absolute inset-0 bg-racing-red rounded-full scale-105 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <img src={member.image} alt={member.name} className="relative w-full h-full object-cover rounded-full border border-dust-grey shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h4 className="text-2xl font-display font-bold text-taupe-grey mb-2 uppercase">{member.name}</h4>
                <p className="text-[10px] font-bold text-racing-red uppercase tracking-[0.2em] mb-8">{member.role}</p>
                <button className="px-8 py-3 border border-taupe-grey/20 rounded-full text-[10px] font-bold text-taupe-grey uppercase tracking-widest hover:bg-racing-red hover:text-white hover:border-racing-red transition-all">
                  Contacter
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SECTION VISITE & MÉDIAS */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-racing-red" />
                <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em]">Média</h2>
              </div>
              <h3 className="text-3xl md:text-6xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Visite & Installations.</h3>
            </div>
            <button className="flex items-center gap-3 px-8 py-4 bg-soft-blush border border-dust-grey rounded-full text-[10px] font-bold text-taupe-grey uppercase tracking-widest hover:bg-taupe-grey/5 transition-all">
              <Eye className="w-4 h-4 text-racing-red" /> Voir toute la galerie
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'Entrepôt Abidjan', image: 'https://picsum.photos/seed/m1/800/600' },
              { title: 'Inspection Qualité', image: 'https://picsum.photos/seed/m2/800/600' },
              { title: 'Showroom', image: 'https://picsum.photos/seed/m3/800/600' },
              { title: 'Tests Techniques', image: 'https://picsum.photos/seed/m4/800/600' },
            ].map((media, idx) => (
              <div key={idx} className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden group cursor-pointer border border-dust-grey">
                <img src={media.image} alt={media.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-taupe-grey/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <div className="text-white">
                    <p className="text-[10px] font-bold text-racing-red uppercase tracking-[0.3em] mb-2">Média 0{idx + 1}</p>
                    <p className="font-display font-bold uppercase text-lg">{media.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA FINAL */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Partenariat Durable</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Besoin d’un fournisseur <span className="text-racing-red">fiable</span> pour vos projets ?
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Rejoignez les centaines d'entreprises qui font confiance à Rubis Entreprises pour leurs infrastructures critiques.
            </p>
            <div className="flex justify-center">
              <Link to="/contact" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Demander un devis maintenant
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEO Schema Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Rubis Entreprises",
          "url": "https://rubis-entreprises.com",
          "logo": "https://rubis-entreprises.com/logo.png",
          "description": "Fournisseur B2B premium d'équipements technologiques en Afrique de l'Ouest.",
          "foundingDate": "2014",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Abidjan",
            "addressCountry": "CI"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+2252722348882",
            "contactType": "customer service"
          }
        })}
      </script>
    </div>
  );
};

export default SupplierProfile;
