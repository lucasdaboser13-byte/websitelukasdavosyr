
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { IMAGES } from '../data';

interface HeroProps {
  onExplore: () => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onExplore, language }) => {
  const t = translations[language].hero;

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay - User Photo */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-pulse-slow"
        style={{ 
          // Using image from data.ts (User's photo)
          backgroundImage: `url('${IMAGES.hero.background}')`,
          // Adjusted filter to make text readable over a portrait photo
          filter: 'brightness(0.4) sepia(0.1)' 
        }}
      ></div>
      
      {/* Gradient overlay to blend bottom into the rest of the page */}
      <div className="absolute inset-0 bg-gradient-to-t from-viking-dark via-viking-dark/20 to-black/30 z-10"></div>
      <div 
        className="absolute inset-0 opacity-20 z-10"
        style={{ backgroundImage: `url('${IMAGES.textures.stardust}')` }}
      ></div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-12">
        <div className="mb-6 inline-flex items-center gap-3 border-y border-viking-gold/50 py-2 px-6 text-viking-gold tracking-[0.3em] text-sm uppercase backdrop-blur-sm bg-black/20">
           {t.role}
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
          LUKAS <br/>
          <span className="text-viking-gold bg-clip-text text-transparent bg-gradient-to-r from-viking-gold via-yellow-200 to-amber-600">DAVOSYR</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed font-light tracking-wide text-shadow-lg bg-black/10 p-2 rounded backdrop-blur-sm">
          {t.desc}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onExplore}
            className="group relative px-8 py-4 bg-viking-gold text-viking-dark hover:bg-white transition-all duration-300 font-serif tracking-wider uppercase text-sm font-bold overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t.discography} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <a 
            href="https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl?si=epTBpYtNSkWBomxB9m90FQ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 border border-viking-gold/50 text-viking-gold hover:bg-viking-gold/10 transition-all duration-300 font-serif tracking-wider uppercase text-sm font-bold backdrop-blur-sm"
          >
            {t.spotify}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
