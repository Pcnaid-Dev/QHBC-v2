import React from 'react';
import { useLanguage } from '../App';
import { translations } from '../data/i18n';
import { OFFERS } from '../data/services';

const Offers: React.FC = () => {
    const { lang } = useLanguage();
    const t = translations[lang];

    return (
        <div className="min-h-screen bg-stone-50 py-12">
             <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center text-stone-900 mb-2">{t.offers}</h1>
                <p className="text-center text-gray-500 mb-12">Limited time exclusive deals for our Queens</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {OFFERS.map(offer => (
                        <div key={offer.id} className="bg-gradient-to-br from-pink-50 to-white border border-pink-100 rounded-2xl p-8 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <div className="absolute -right-6 -top-6 bg-queen-pink text-white w-24 h-24 flex items-end justify-center pb-2 transform rotate-45 font-bold text-sm shadow-lg">
                                DEAL
                            </div>
                            <h3 className="text-2xl font-bold text-queen-dark mb-2">
                                {lang === 'en' ? offer.titleEn : offer.titleAr}
                            </h3>
                            <div className="text-3xl font-bold text-stone-800 mb-4">{offer.price}</div>
                            <p className="text-gray-600 mb-6">
                                {lang === 'en' ? offer.descriptionEn : offer.descriptionAr}
                            </p>
                            <a href="#/book" className="block w-full text-center bg-stone-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors">
                                {t.book}
                            </a>
                        </div>
                    ))}
                </div>
             </div>
        </div>
    )
}
export default Offers;