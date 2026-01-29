import React, { useState } from 'react';
import { useLanguage } from '../App';
import { translations } from '../data/i18n';
import { SERVICES } from '../data/services';

const Services: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(SERVICES.map(s => s.category)))];
  const filteredServices = filter === 'All' ? SERVICES : SERVICES.filter(s => s.category === filter);

  return (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-stone-900 mb-8">{t.services}</h1>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-queen-pink text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
                <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                    <div className="h-64 overflow-hidden relative">
                        <img src={service.image} alt={service.nameEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-queen-dark">
                            {service.category}
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-stone-900 mb-2">
                            {lang === 'en' ? service.nameEn : service.nameAr}
                        </h3>
                        <p className="text-gray-500 text-sm mb-6 min-h-[40px]">
                            {lang === 'en' ? service.descriptionEn : service.descriptionAr}
                        </p>
                        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                             <span className="text-queen-gold font-bold">{service.priceStart ? `From ${service.priceStart}` : 'Ask for price'}</span>
                             <a href="#/book" className="text-sm font-bold text-queen-pink hover:underline">Book Now</a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Services;