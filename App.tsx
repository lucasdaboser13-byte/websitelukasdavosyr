
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import MusicSection from './components/MusicSection';
import StoreSection from './components/StoreSection';
import ContactSection from './components/ContactSection';
import MuseAssistant from './components/MuseAssistant';
import Footer from './components/Footer';
import { Language } from './types';
import { IMAGES } from './data';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState<Language>('es');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <>
            <Hero onExplore={() => setActiveSection('music')} language={language} />
            {/* Forest Background Wrapper for the rest of the home page */}
            <div 
              className="relative bg-viking-dark"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(2,18,8,1), rgba(2,18,8,0.8)), url('${IMAGES.general.forest}')`,
                backgroundAttachment: 'fixed',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
               <MusicSection language={language} />
               <MuseAssistant language={language} />
            </div>
          </>
        );
      case 'music':
        return (
          <div className="pt-20 min-h-screen bg-viking-dark">
             <MusicSection language={language} />
          </div>
        );
      case 'shop':
        return (
          <div className="pt-20 min-h-screen bg-viking-dark">
            <StoreSection language={language} />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-20 min-h-screen bg-viking-dark">
            <ContactSection language={language} />
          </div>
        );
      case 'muse':
        return (
          <div className="pt-20 min-h-screen bg-viking-dark flex items-center">
            <MuseAssistant language={language} />
          </div>
        );
      default:
        return <Hero onExplore={() => setActiveSection('music')} language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-viking-dark text-slate-200 selection:bg-viking-gold selection:text-viking-dark">
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        language={language}
        setLanguage={setLanguage}
      />
      <main className="transition-opacity duration-500 ease-in-out">
        {renderSection()}
      </main>
      <Footer language={language} />
    </div>
  );
};

export default App;
