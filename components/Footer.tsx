
import React from 'react';
import { Instagram, Youtube, Music, Mail, Link as LinkIcon, Copy } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { IMAGES } from '../data';

interface FooterProps {
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = translations[language].footer;
  const email = "contactlukasdavosyr@protonmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    alert("Email copiado / copied: " + email);
  };

  return (
    <footer className="bg-black border-t border-viking-gold/20 py-16 px-4 relative overflow-hidden">
      {/* Forest texture overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `url('${IMAGES.textures.cubes}')` }}
      ></div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative z-10">
        <div className="text-center md:text-left max-w-md">
          <h3 className="font-serif text-3xl text-viking-gold font-bold mb-3">LUKAS DAVOSYR</h3>
          <p className="text-viking-mist text-sm leading-relaxed">
            {t.desc}
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex gap-6">
            <a href="https://linktr.ee/lukasdavosyr" target="_blank" rel="noopener noreferrer" className="group p-3 bg-viking-green/30 rounded-full hover:bg-viking-gold hover:text-viking-dark transition-all duration-300 border border-viking-leaf/50" title="Linktree">
              <LinkIcon size={24} className="text-viking-mist group-hover:text-viking-dark" />
            </a>
            <a href="https://www.instagram.com/lukasdavosyr/" target="_blank" rel="noopener noreferrer" className="group p-3 bg-viking-green/30 rounded-full hover:bg-viking-gold hover:text-viking-dark transition-all duration-300 border border-viking-leaf/50">
              <Instagram size={24} className="text-viking-mist group-hover:text-viking-dark" />
            </a>
            <a href="https://www.youtube.com/@LukasDavosyr" target="_blank" rel="noopener noreferrer" className="group p-3 bg-viking-green/30 rounded-full hover:bg-viking-gold hover:text-viking-dark transition-all duration-300 border border-viking-leaf/50">
              <Youtube size={24} className="text-viking-mist group-hover:text-viking-dark" />
            </a>
            <a href="https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl?si=epTBpYtNSkWBomxB9m90FQ" target="_blank" rel="noopener noreferrer" className="group p-3 bg-viking-green/30 rounded-full hover:bg-viking-gold hover:text-viking-dark transition-all duration-300 border border-viking-leaf/50">
              <Music size={24} className="text-viking-mist group-hover:text-viking-dark" />
            </a>
          </div>
          
          <div className="flex flex-col items-end gap-2">
             <div className="flex items-center gap-2 text-viking-gold text-sm font-bold tracking-wide">
                <Mail size={16} />
                {t.contact}
             </div>
             <button 
               onClick={copyEmail}
               className="text-gray-400 hover:text-white text-xs flex items-center gap-2 transition-colors"
               title="Copiar email"
             >
               {email} <Copy size={12} />
             </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-viking-green/30 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
        <p className="text-gray-600 text-xs text-center md:text-left">&copy; {new Date().getFullYear()} Lukas Davosyr. {t.rights}</p>
        <div className="flex gap-4 text-xs text-gray-600 uppercase tracking-wider">
           <span className="hover:text-viking-mist cursor-pointer">Bandcamp</span>
           <span className="hover:text-viking-mist cursor-pointer">Spotify</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
