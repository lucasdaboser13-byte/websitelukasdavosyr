
import React, { useState } from 'react';
import { Mail, Instagram, Youtube, Music, Link as LinkIcon, Send } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { IMAGES } from '../data';

interface ContactSectionProps {
  language: Language;
}

const ContactSection: React.FC<ContactSectionProps> = ({ language }) => {
  const t = translations[language].contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Constructs a mailto link to open user's email client
    const mailtoLink = `mailto:contactlukasdavosyr@protonmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-20 relative min-h-screen flex items-center justify-center">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: `url('${IMAGES.textures.wood}')` }}
      ></div>

      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-viking-gold mb-4 drop-shadow-md">{t.title}</h2>
          <div className="h-px w-24 bg-viking-gold mx-auto mb-4"></div>
          <p className="text-viking-mist text-lg">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-viking-dark/50 border border-viking-gold/20 p-8 rounded-lg shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6 text-viking-gold">
              <Mail className="w-6 h-6" />
              <h3 className="font-serif text-xl font-bold">{t.formTitle}</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-viking-mist mb-1">{t.name}</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-800/80 border border-slate-600 rounded p-3 text-white focus:border-viking-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-viking-mist mb-1">{t.email}</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-800/80 border border-slate-600 rounded p-3 text-white focus:border-viking-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-viking-mist mb-1">{t.subject}</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-800/80 border border-slate-600 rounded p-3 text-white focus:border-viking-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-viking-mist mb-1">{t.message}</label>
                <textarea 
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-800/80 border border-slate-600 rounded p-3 text-white focus:border-viking-gold focus:outline-none transition-colors"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-viking-gold text-viking-dark font-bold py-3 px-4 rounded hover:bg-white transition-colors flex items-center justify-center gap-2 mt-4"
              >
                <Send size={18} />
                {t.send}
              </button>
            </form>
          </div>

          {/* Social Links */}
          <div className="flex flex-col justify-center">
             <div className="bg-viking-green/20 border border-viking-leaf/30 p-8 rounded-lg">
                <h3 className="font-serif text-2xl text-white mb-8 text-center border-b border-viking-gold/30 pb-4">
                  {t.socialTitle}
                </h3>
                
                <div className="grid grid-cols-1 gap-4">
                  <a href="https://linktr.ee/lukasdavosyr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-800/50 hover:bg-viking-gold hover:text-viking-dark rounded-lg transition-all group border border-viking-gold/10">
                    <div className="bg-green-500/20 p-2 rounded-full group-hover:bg-viking-dark/20">
                      <LinkIcon size={24} />
                    </div>
                    <span className="font-bold">Linktree</span>
                  </a>

                  <a href="https://www.instagram.com/lukasdavosyr/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-800/50 hover:bg-viking-gold hover:text-viking-dark rounded-lg transition-all group border border-viking-gold/10">
                    <div className="bg-pink-500/20 p-2 rounded-full group-hover:bg-viking-dark/20">
                      <Instagram size={24} />
                    </div>
                    <span className="font-bold">Instagram</span>
                  </a>

                  <a href="https://www.youtube.com/@LukasDavosyr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-800/50 hover:bg-viking-gold hover:text-viking-dark rounded-lg transition-all group border border-viking-gold/10">
                    <div className="bg-red-500/20 p-2 rounded-full group-hover:bg-viking-dark/20">
                      <Youtube size={24} />
                    </div>
                    <span className="font-bold">YouTube</span>
                  </a>

                  <a href="https://open.spotify.com/intl-es/artist/5dfaBI6zzGt8feJmf0d3Pl?si=epTBpYtNSkWBomxB9m90FQ" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-800/50 hover:bg-viking-gold hover:text-viking-dark rounded-lg transition-all group border border-viking-gold/10">
                    <div className="bg-green-400/20 p-2 rounded-full group-hover:bg-viking-dark/20">
                      <Music size={24} />
                    </div>
                    <span className="font-bold">Spotify</span>
                  </a>
                </div>

                <div className="mt-8 text-center text-viking-mist text-sm">
                   <p className="mb-2 font-bold text-viking-gold">Direct Email:</p>
                   <p>contactlukasdavosyr@protonmail.com</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
