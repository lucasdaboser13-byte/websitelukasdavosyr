
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { PRODUCTS, IMAGES } from '../data';

interface StoreSectionProps {
  language: Language;
}

const StoreSection: React.FC<StoreSectionProps> = ({ language }) => {
  const t = translations[language].shop;
  const BANDCAMP_URL = 'https://lukasdavosyr.bandcamp.com/';

  return (
    <section className="py-20 bg-viking-dark/80 relative">
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: `url('${IMAGES.textures.wood}')` }}
        ></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-viking-gold mb-4">{t.title}</h2>
          <div className="h-1 w-24 bg-viking-accent mx-auto"></div>
          <p className="mt-4 text-viking-mist">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-slate-800 rounded-lg overflow-hidden hover:shadow-2xl hover:shadow-viking-gold/10 transition-all duration-300 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-[#629aa9] text-white text-xs font-bold px-2 py-1 rounded">
                  Bandcamp
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-lg text-white mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-viking-mist text-sm mb-4 line-clamp-3">{product.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700">
                  <span className="text-xl font-bold text-viking-gold">{product.price.toFixed(2)}{t.currency}</span>
                  <a 
                    href={BANDCAMP_URL}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#629aa9] hover:bg-[#4b7d8b] text-white rounded-md transition-colors text-sm font-bold"
                  >
                    <ShoppingCart size={16} />
                    {t.buyBtn}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <a 
                href={BANDCAMP_URL}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 border-2 border-[#629aa9] text-[#629aa9] hover:bg-[#629aa9] hover:text-white font-bold rounded transition-all uppercase tracking-wider"
            >
                Visitar Bandcamp Oficial
            </a>
        </div>
      </div>
    </section>
  );
};

export default StoreSection;
