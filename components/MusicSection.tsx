
import React from 'react';
import { Play, ShoppingBag } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { ALBUMS, IMAGES } from '../data';

interface MusicSectionProps {
  language: Language;
}

const MusicSection: React.FC<MusicSectionProps> = ({ language }) => {
  const t = translations[language].music;

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative">
       {/* Background nuances */}
      <div 
        className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none"
        style={{ backgroundImage: `url('${IMAGES.textures.wood}')` }}
      ></div>
      
      <div className="text-center mb-16 relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl text-viking-gold mb-4 drop-shadow-md">{t.title}</h2>
        <div className="flex items-center justify-center gap-2 opacity-60">
             <div className="h-px w-12 bg-viking-gold"></div>
             <span className="text-viking-mist text-2xl">❖</span>
             <div className="h-px w-12 bg-viking-gold"></div>
        </div>
        <p className="mt-4 text-viking-mist font-light tracking-wide">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10">
        {ALBUMS.map((album) => (
          <div key={album.id} className="group bg-viking-green/20 border border-viking-gold/10 p-5 rounded-sm hover:border-viking-gold/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(20,83,45,0.3)]">
            <div className="relative aspect-square overflow-hidden mb-6 rounded-sm shadow-black shadow-lg">
              <img 
                src={album.coverUrl} 
                alt={album.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
                <a 
                  href={album.spotifyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#1DB954] text-white rounded-full hover:scale-110 transition-transform shadow-lg"
                  title="Spotify"
                >
                  <Play fill="currentColor" size={24} className="ml-1" />
                </a>
                
                {album.bandcampLink && (
                  <a 
                    href={album.bandcampLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-[#629aa9] text-white rounded-full hover:scale-110 transition-transform shadow-lg"
                    title="Bandcamp"
                  >
                    <ShoppingBag size={24} />
                  </a>
                )}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="font-serif text-2xl text-gray-100 mb-1 group-hover:text-viking-gold transition-colors">{album.title}</h3>
              <p className="text-viking-mist text-sm mb-4 font-bold tracking-widest opacity-70">{album.year}</p>
              
              <div className="text-left bg-black/30 p-4 rounded mb-4 border border-viking-leaf/30">
                <p className="text-xs text-viking-gold uppercase tracking-widest mb-3 border-b border-viking-leaf/30 pb-2">{t.songs}</p>
                <ul className="space-y-2">
                  {album.tracks.map((track, idx) => (
                    <li key={idx} className="flex justify-between text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      <span className="italic">{track}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {album.bandcampLink && (
                <a 
                  href={album.bandcampLink}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full py-2 border border-viking-gold/30 text-viking-gold hover:bg-viking-gold hover:text-viking-dark transition-all text-xs uppercase tracking-widest font-bold"
                >
                  Bandcamp
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MusicSection;
