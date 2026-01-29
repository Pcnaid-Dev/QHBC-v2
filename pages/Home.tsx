import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../App';
import { translations } from '../data/i18n';
import { SERVICES } from '../data/services';

const Home: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
          alt="Salon Interior"
        />
        <div className="container mx-auto px-4 z-20 relative text-center md:text-left">
           <div className={`max-w-2xl ${lang === 'ar' ? 'md:mr-auto md:text-right' : ''}`}>
             <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
               <span className="text-queen-pink block mb-2">{t.heroTitle}</span>
             </h1>
             <p className="text-xl text-gray-100 mb-8 font-light max-w-lg leading-relaxed">
               {t.heroSubtitle}
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
               <Link to="/book" className="bg-queen-pink hover:bg-queen-dark text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-queen-pink/30 transition-all hover:-translate-y-1">
                 {t.ctaBook}
               </Link>
               <Link to="/ai-studio" className="bg-white/90 hover:bg-white text-queen-dark px-8 py-4 rounded-full font-bold text-lg backdrop-blur shadow-lg transition-all hover:-translate-y-1">
                 {t.tryAi} ✨
               </Link>
             </div>
           </div>
        </div>
      </section>

      {/* AI Teaser */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50 relative overflow-hidden">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className={`flex-1 ${lang === 'ar' ? 'text-right' : ''}`}>
                    <span className="text-queen-pink font-bold uppercase tracking-wider text-sm">New Feature</span>
                    <h2 className="text-4xl font-bold text-gray-900 mb-6 mt-2">{t.aiStudio}</h2>
                    <p className="text-gray-600 mb-8 text-lg">
                        Unsure about a new hair color or nail style? Use our advanced AI mirror to try on looks instantly before you book. Powered by Gemini.
                    </p>
                    <Link to="/ai-studio" className="inline-flex items-center text-queen-dark font-bold hover:underline">
                        Enter the Studio &rarr;
                    </Link>
                </div>
                <div className="flex-1 relative">
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white">
                         <img src="https://images.unsplash.com/photo-1596472537366-51537bb67eac?q=80&w=1000&auto=format&fit=crop" alt="AI Demo" className="w-full h-auto" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                            <span className="text-white font-mono text-sm">Simulating: Blonde Highlights...</span>
                         </div>
                    </div>
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-queen-gold/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-queen-pink/20 rounded-full blur-3xl"></div>
                </div>
            </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-stone-900 mb-4">{t.services}</h2>
                <div className="w-20 h-1 bg-queen-gold mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.slice(0, 3).map((service) => (
                    <div key={service.id} className="group relative rounded-t-full rounded-b-2xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="aspect-[4/5] overflow-hidden">
                            <img 
                                src={service.image} 
                                alt={service.nameEn} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center">
                             <h3 className="text-xl font-bold mb-2">{lang === 'en' ? service.nameEn : service.nameAr}</h3>
                             <p className="text-sm opacity-90 mb-4">{lang === 'en' ? service.descriptionEn : service.descriptionAr}</p>
                             <Link to="/services" className="inline-block px-6 py-2 border border-white/50 rounded-full hover:bg-white hover:text-stone-900 transition-colors text-sm">
                                View Details
                             </Link>
                        </div>
                    </div>
                ))}
            </div>
            
             <div className="text-center mt-12">
                 <Link to="/services" className="text-queen-dark font-medium hover:text-queen-pink underline decoration-wavy underline-offset-4">
                    View All Services
                 </Link>
             </div>
        </div>
      </section>
    </div>
  );
};

export default Home;