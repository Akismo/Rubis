import React from 'react';
import { motion } from 'motion/react';
import { 
  Phone, Mail, MapPin, MessageSquare, Clock, 
  ChevronRight, Calendar, ExternalLink, ShieldCheck,
  Headphones, Globe
} from 'lucide-react';

const CONTACT_CARDS = [
  {
    title: 'Téléphone',
    icon: <Phone className="w-8 h-8" />,
    details: [
      { label: 'Standard', value: '+225 27 22 34 88 82', href: 'tel:+2252722348882' },
      { label: 'Mobile 1', value: '+225 05 66 98 26 08', href: 'tel:+2250566982608' },
      { label: 'Mobile 2', value: '+225 01 53 62 46 43', href: 'tel:+2250153624643' }
    ]
  },
  {
    title: 'Email',
    icon: <Mail className="w-8 h-8" />,
    details: [
      { label: 'Direction', value: 'kkomenan@rbs.ci', href: 'mailto:kkomenan@rbs.ci' },
      { label: 'Support', value: 'kouame@rbs.ci', href: 'mailto:kouame@rbs.ci' }
    ]
  },
  {
    title: 'WhatsApp',
    icon: <MessageSquare className="w-8 h-8" />,
    details: [
      { label: 'Direct', value: 'Discuter sur WhatsApp', href: 'https://wa.me/2250566982608', isButton: true }
    ]
  },
  {
    title: 'Adresse',
    icon: <MapPin className="w-8 h-8" />,
    details: [
      { label: 'Siège', value: 'Cocody Bonoumin Extension, Rond Point ADO - 25BP 1464 Abidjan 25', href: 'https://maps.app.goo.gl/sCPY5KGSVeswf3qn8', isExternal: true }
    ]
  }
];

const ContactPage = () => {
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
                Connect with Rubis
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight mb-12 uppercase">
                Entrons en <span className="text-racing-red">contact</span>.
              </h1>
              <p className="text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed mb-16 font-medium">
                Notre équipe d'experts est prête à vous accompagner dans vos défis technologiques les plus ambitieux. Une réponse sous 24h garantie.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="tel:+2252722348882" className="px-12 py-6 bg-racing-red text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/20 group">
                  Appeler maintenant
                </a>
                <div className="flex items-center gap-4 px-8 py-6 bg-white/5 border border-white/10 rounded-full text-white/70 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                  <Clock className="w-4 h-4 text-racing-red" />
                  Disponibilité 08:00 - 18:00
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                  alt="Customer Support" 
                  className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Logo */}
              <motion.div 
                animate={{ x: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-12 -right-12 w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl z-20"
              >
                <div className="w-16 h-16 bg-taupe-grey rounded-2xl flex items-center justify-center shadow-xl">
                  <div className="w-6 h-6 bg-white rotate-45" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Section Contact Direct */}
      <section className="py-32 bg-soft-blush border-b border-dust-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CONTACT_CARDS.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-12 bg-white rounded-[3rem] border border-dust-grey hover:border-racing-red transition-all duration-700 flex flex-col items-center text-center shadow-sm hover:shadow-2xl"
              >
                <div className="w-20 h-20 bg-soft-blush text-racing-red rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-racing-red group-hover:text-white transition-all duration-500 border border-dust-grey group-hover:border-racing-red shadow-lg">
                  {card.icon}
                </div>
                <h4 className="text-2xl font-display font-extrabold text-taupe-grey mb-8 uppercase tracking-tight">{card.title}</h4>
                
                <div className="space-y-6 w-full">
                  {card.details.map((detail, dIdx) => (
                    detail.isButton ? (
                      <a 
                        key={dIdx}
                        href={detail.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white text-[10px] font-bold rounded-full hover:bg-[#25D366]/90 transition-all uppercase tracking-widest shadow-xl shadow-[#25D366]/20"
                      >
                        <MessageSquare className="w-4 h-4" />
                        {detail.value}
                      </a>
                    ) : (
                      <div key={dIdx} className="group/item">
                        <p className="text-[10px] font-bold text-taupe-grey/30 uppercase tracking-[0.3em] mb-2">{detail.label}</p>
                        <a 
                          href={detail.href}
                          target={detail.isExternal ? "_blank" : undefined}
                          rel={detail.isExternal ? "noopener noreferrer" : undefined}
                          className="text-sm font-bold text-taupe-grey/70 hover:text-racing-red transition-colors break-words uppercase tracking-tight"
                        >
                          {detail.value}
                          {detail.isExternal && <ExternalLink className="w-3 h-3 inline ml-2" />}
                        </a>
                      </div>
                    )
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Google Maps */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[10px] font-bold text-racing-red uppercase tracking-[0.5em] mb-6">Localisation</h2>
              <h3 className="text-4xl md:text-5xl font-display font-extrabold text-taupe-grey uppercase leading-[1]">Retrouvez-nous à <span className="text-racing-red">Abidjan</span>.</h3>
            </div>
            <p className="text-xl text-taupe-grey/50 max-w-sm font-medium">
              Situé au cœur de Cocody, notre siège social est le centre névralgique de nos opérations technologiques.
            </p>
          </div>
          <div className="rounded-[4rem] overflow-hidden h-[400px] md:h-[600px] shadow-2xl border border-dust-grey grayscale hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.365313434684!2d-3.9786!3d5.365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMjEnNTQuMCJOIDPCsDU4JzQzLjAiVw!5e0!3m2!1sfr!2sci!4v1645454545454" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Rubis Entreprises Location"
            />
          </div>
        </div>
      </section>

      {/* 4. Horaires & Disponibilité */}
      <section className="py-32 bg-soft-blush">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 md:p-20 rounded-[4rem] border border-dust-grey shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-16 h-16 bg-soft-blush rounded-[1.5rem] flex items-center justify-center text-racing-red border border-dust-grey">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-display font-extrabold text-taupe-grey uppercase">Horaires</h3>
                </div>
                <div className="space-y-8">
                  <div className="flex justify-between items-center py-6 border-b border-dust-grey">
                    <span className="font-bold text-taupe-grey uppercase tracking-widest text-sm">Lundi - Vendredi</span>
                    <span className="text-taupe-grey/60 font-bold text-sm">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center py-6 border-b border-dust-grey">
                    <span className="font-bold text-taupe-grey uppercase tracking-widest text-sm">Samedi</span>
                    <span className="text-racing-red font-bold text-sm uppercase">Sur rendez-vous</span>
                  </div>
                  <div className="flex justify-between items-center py-6">
                    <span className="font-bold text-taupe-grey uppercase tracking-widest text-sm">Dimanche</span>
                    <span className="text-taupe-grey/30 font-bold text-sm uppercase">Fermé</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-taupe-grey p-12 md:p-20 rounded-[4rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-racing-red/10 rounded-bl-[10rem] -mr-24 -mt-24" />
              <div className="relative z-10">
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center text-racing-red">
                    <Headphones className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-display font-extrabold uppercase">Assistance</h3>
                </div>
                <p className="text-white/50 text-xl mb-12 leading-relaxed font-medium">
                  Nos clients sous contrat de maintenance bénéficient d'une assistance prioritaire 24/7. Pour toute urgence critique, veuillez utiliser votre ligne directe dédiée.
                </p>
                <div className="flex items-center gap-4 text-racing-red font-bold text-sm uppercase tracking-[0.2em]">
                  <ShieldCheck className="w-6 h-6" />
                  Réactivité &lt; 2h Garantie
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* 6. CTA Final */}
      <section className="py-32 bg-taupe-grey relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(232,29,37,0.15),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-xs font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Expertise & Conseil</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white uppercase leading-tight mb-12">
              Votre projet mérite une expertise <span className="text-racing-red">d’excellence</span>.
            </h3>
            <p className="text-xl md:text-2xl text-white/50 mb-16 font-medium max-w-2xl mx-auto">
              Ne laissez pas votre avenir technologique au hasard. Contactez Rubis Entreprises dès aujourd'hui pour une étude personnalisée.
            </p>
            <div className="flex justify-center">
              <a href="tel:+2252722348882" className="px-12 py-6 bg-racing-red text-white font-bold rounded-full hover:bg-racing-red/90 transition-all shadow-2xl shadow-racing-red/30 uppercase tracking-widest text-xs">
                Contactez-nous maintenant
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LocalBusiness JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Rubis Entreprises",
          "image": "https://rbs.ci/logo.png",
          "@id": "https://rbs.ci",
          "url": "https://rbs.ci",
          "telephone": "+2252722348882",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Cocody Bonoumin Extension, Rond Point ADO",
            "addressLocality": "Abidjan",
            "postalCode": "25BP 1464",
            "addressCountry": "CI"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 5.365,
            "longitude": -3.9786
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "08:00",
            "closes": "18:00"
          },
          "sameAs": [
            "https://www.facebook.com/rubisentreprises",
            "https://www.linkedin.com/company/rubis-entreprises"
          ]
        })}
      </script>
    </div>
  );
};

export default ContactPage;
