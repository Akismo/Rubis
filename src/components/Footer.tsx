import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-taupe-grey text-white pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(232,29,37,0.05),transparent)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-10">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-racing-red rounded-xl flex items-center justify-center shadow-2xl shadow-racing-red/20 group-hover:rotate-90 transition-transform duration-500">
                <div className="w-5 h-5 bg-white rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-extrabold tracking-tighter text-white uppercase leading-none">RUBIS</span>
                <span className="text-xs font-bold tracking-[0.4em] text-racing-red uppercase -mt-1">Entreprises</span>
              </div>
            </Link>
            <p className="text-white/40 text-base leading-relaxed font-medium">
              L'excellence technologique au service de la transformation digitale en Côte d'Ivoire. Une vision premium pour des performances mondiales.
            </p>
            <div className="flex gap-4">
              {['facebook', 'linkedin', 'twitter', 'instagram'].map(social => (
                <a key={social} href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-racing-red transition-all border border-white/10 group">
                  <Globe className="w-5 h-5 text-white/40 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Navigation</h4>
            <ul className="space-y-5 text-white/50 text-sm font-bold uppercase tracking-widest">
              <li><Link to="/" className="hover:text-racing-red transition-colors">Accueil</Link></li>
              <li><Link to="/about" className="hover:text-racing-red transition-colors">À propos</Link></li>
              <li><Link to="/services" className="hover:text-racing-red transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-racing-red transition-colors">Réalisations</Link></li>
              <li><Link to="/boutique" className="hover:text-racing-red transition-colors">Boutique</Link></li>
              <li><Link to="/contact" className="hover:text-racing-red transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Expertises</h4>
            <ul className="space-y-5 text-white/50 text-sm font-bold uppercase tracking-widest">
              <li><Link to="/services" className="hover:text-racing-red transition-colors">Infrastructure Réseau</Link></li>
              <li><Link to="/services" className="hover:text-racing-red transition-colors">Cloud & Sécurité</Link></li>
              <li><Link to="/services" className="hover:text-racing-red transition-colors">Web & Mobile</Link></li>
              <li><Link to="/services" className="hover:text-racing-red transition-colors">Énergie Intelligente</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-racing-red uppercase tracking-[0.4em] mb-10">Contact</h4>
            <ul className="space-y-6 text-white/50 text-sm font-bold uppercase tracking-widest">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <Mail className="w-4 h-4 text-racing-red" />
                </div>
                kkomenan@rbs.ci
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <Phone className="w-4 h-4 text-racing-red" />
                </div>
                +225 27 22 34 88 82
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <MapPin className="w-4 h-4 text-racing-red" />
                </div>
                Abidjan, Cocody Bonoumin
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Rubis Entreprises. Designed for Performance.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
