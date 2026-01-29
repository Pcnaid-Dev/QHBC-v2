import React from 'react';
import { useLanguage } from '../App';
import { translations } from '../data/i18n';
import { BUSINESS_INFO } from '../data/business';

const Contact: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="container mx-auto px-4">
         <h1 className="text-4xl font-bold text-center text-stone-900 mb-12">{t.contact}</h1>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Map */}
             <div className="h-96 bg-gray-200 rounded-3xl overflow-hidden shadow-lg border border-white">
                <iframe 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    loading="lazy" 
                    allowFullScreen 
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3385.961057448598!2d35.972203!3d31.932459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDU1JzU2LjkiTiAzNcKwNTgnMTkuOSJF!5e0!3m2!1sen!2sjo!4v1625680000000!5m2!1sen!2sjo`}
                ></iframe>
             </div>

             {/* Info */}
             <div className="space-y-8">
                 <div className="bg-white p-8 rounded-3xl shadow-sm">
                     <h3 className="text-xl font-bold mb-4 text-queen-dark">Address</h3>
                     <p className="text-gray-600 leading-relaxed mb-4">
                        {lang === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressAr}
                     </p>
                     <a href={BUSINESS_INFO.locationLink} target="_blank" className="text-queen-pink font-bold hover:underline">Get Directions</a>
                 </div>

                 <div className="bg-white p-8 rounded-3xl shadow-sm">
                     <h3 className="text-xl font-bold mb-4 text-queen-dark">Contact</h3>
                     <div className="space-y-4">
                         <a href={`tel:${BUSINESS_INFO.phone1}`} className="flex items-center gap-4 p-4 border rounded-xl hover:bg-stone-50 transition-colors">
                            <span className="text-2xl">📞</span>
                            <span className="font-bold text-lg">{BUSINESS_INFO.phone1}</span>
                         </a>
                         <a href={BUSINESS_INFO.socials.instagram} target="_blank" className="flex items-center gap-4 p-4 border rounded-xl hover:bg-pink-50 transition-colors group">
                            <span className="text-2xl text-pink-600">📸</span>
                            <span className="font-bold text-lg group-hover:text-pink-600">Instagram DM</span>
                         </a>
                     </div>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};

export default Contact;