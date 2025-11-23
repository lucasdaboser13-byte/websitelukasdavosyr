
import React, { useState } from 'react';
import { Sparkles, Loader2, Music, Feather, ScrollText } from 'lucide-react';
import { generateSongConcept } from '../services/geminiService';
import { MuseResponse, Language } from '../types';
import { translations } from '../translations';

interface MuseAssistantProps {
  language: Language;
}

const MuseAssistant: React.FC<MuseAssistantProps> = ({ language }) => {
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MuseResponse | null>(null);
  
  const t = translations[language].muse;

  const handleGenerate = async () => {
    if (!theme.trim()) return;
    setLoading(true);
    setResult(null);
    
    const response = await generateSongConcept(theme, language);
    setResult(response);
    setLoading(false);
  };

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="bg-slate-900/80 border border-viking-gold/30 rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 p-32 bg-viking-green/20 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 p-32 bg-viking-accent/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-viking-gold/10 rounded-full mb-4 ring-1 ring-viking-gold/40">
              <Sparkles className="text-viking-gold" size={32} />
            </div>
            <h2 className="font-serif text-4xl text-white mb-4">{t.title}</h2>
            <p className="text-viking-mist max-w-xl mx-auto">
              {t.desc}
            </p>
          </div>

          <div className="max-w-xl mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 bg-slate-800 border border-slate-600 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-viking-gold focus:ring-1 focus:ring-viking-gold transition-all"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
              <button 
                onClick={handleGenerate}
                disabled={loading || !theme}
                className="bg-viking-gold hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 min-w-[160px]"
              >
                {loading ? <><Loader2 className="animate-spin" size={20} /> {t.loading}</> : t.btn}
              </button>
            </div>
          </div>

          {result && (
            <div className="animate-fade-in-up bg-black/40 border border-viking-gold/20 rounded-xl p-8 backdrop-blur-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-viking-gold text-sm uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                      <Music size={16} /> {t.resultTitle}
                    </h3>
                    <p className="font-serif text-3xl text-white">{result.title}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-viking-mist text-sm uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                      <Feather size={16} /> {t.resultConcept}
                    </h3>
                    <p className="text-gray-300 italic">"{result.concept}"</p>
                  </div>

                  <div>
                    <h3 className="text-viking-mist text-sm uppercase tracking-widest font-bold mb-2">{t.resultInstr}</h3>
                    <p className="text-gray-400 text-sm">{result.instrumentation}</p>
                  </div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-viking-accent relative">
                  <h3 className="text-viking-accent text-sm uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                    <ScrollText size={16} /> {t.resultLyrics}
                  </h3>
                  <p className="font-serif text-xl leading-relaxed text-gray-200 whitespace-pre-line">
                    {result.lyrics}
                  </p>
                  <div className="absolute -bottom-4 -right-4 opacity-10">
                    <Feather size={100} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MuseAssistant;
