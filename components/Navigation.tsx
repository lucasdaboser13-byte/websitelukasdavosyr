
import React, { useState, useEffect } from 'react';
import { Menu, X, Music, ShoppingBag, Feather, Home, Globe, Mail } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection, language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, id: 'home', icon: <Home size={18} /> },
    { name: t.music, id: 'music', icon: <Music size={18} /> },
    { name: t.shop, id: 'shop', icon: <ShoppingBag size={18} /> },
    { name: t.contact, id: 'contact', icon: <Mail size={18} /> },
    { name: t.muse, id: 'muse', icon: <Feather size={18} /> },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'no', label: 'NO' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-viking-dark/95 shadow-lg border-b border-viking-gold/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => setActiveSection('home')}>
            <span className="font-serif text-2xl text-viking-gold font-bold tracking-wider drop-shadow-md">LUKAS DAVOSYR</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActiveSection(link.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 
                    ${activeSection === link.id 
                      ? 'text-viking-gold border-b-2 border-viking-gold' 
                      : 'text-viking-mist hover:text-white hover:border-b-2 hover:border-viking-mist'
                    }`}
                >
                  {link.icon}
                  {link.name}
                </button>
              ))}
              
              {/* Language Selector Desktop */}
              <div className="flex items-center gap-2 border-l border-viking-gold/30 pl-6">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`text-xs font-bold px-2 py-1 rounded transition-all ${language === lang.code ? 'bg-viking-gold text-viking-dark' : 'text-viking-mist hover:text-white'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-viking-green/20 inline-flex items-center justify-center p-2 rounded-md text-viking-gold hover:text-white hover:bg-viking-green/40 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-viking-dark border-b border-viking-gold/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveSection(link.id);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 w-full text-left px-3 py-3 rounded-md text-base font-medium
                  ${activeSection === link.id ? 'text-viking-gold bg-viking-green/10' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
              >
                {link.icon}
                {link.name}
              </button>
            ))}
            
            {/* Mobile Language Selector */}
            <div className="flex gap-4 p-4 border-t border-viking-gold/10 mt-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`text-sm font-bold px-3 py-2 rounded transition-all ${language === lang.code ? 'bg-viking-gold text-viking-dark' : 'text-viking-mist bg-viking-green/20'}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
