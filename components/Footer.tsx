import React from 'react';
import { BUSINESS_INFO } from '../data/business';
import { translations } from '../data/i18n';
import { useLanguage } from '../App';

const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <footer className="bg-stone-900 text-stone-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className={`text-2xl font-bold text-queen-pink mb-4 ${lang === 'ar' ? 'font-arabic' : ''}`}>
              {lang === 'en' ? BUSINESS_INFO.nameEn : BUSINESS_INFO.nameAr}
            </h3>
            <p className="text-sm opacity-80 mb-4 leading-relaxed">
              Your destination for luxury, beauty, and relaxation.
            </p>
            <div className="flex gap-4">
                {/* Social Icons */}
                <a href={BUSINESS_INFO.socials.instagram} target="_blank" rel="noreferrer" className="text-white hover:text-queen-pink transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href={BUSINESS_INFO.socials.facebook} target="_blank" rel="noreferrer" className="text-white hover:text-queen-pink transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
            </div>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-1">
            <h4 className={`text-lg font-semibold text-white mb-4 ${lang === 'ar' ? 'font-arabic' : ''}`}>{t.contact}</h4>
            <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                    <span className="text-queen-pink">📍</span>
                    <span>{lang === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressAr}</span>
                </li>
                <li className="flex items-center gap-2">
                    <span className="text-queen-pink">📞</span>
                    <a href={`tel:${BUSINESS_INFO.phone1}`} className="hover:text-queen-pink">{BUSINESS_INFO.phone1}</a>
                </li>
                 <li className="flex items-center gap-2">
                    <span className="text-queen-pink">📞</span>
                    <a href={`tel:${BUSINESS_INFO.phone2}`} className="hover:text-queen-pink">{BUSINESS_INFO.phone2}</a>
                </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="col-span-1 md:col-span-1">
            <h4 className={`text-lg font-semibold text-white mb-4 ${lang === 'ar' ? 'font-arabic' : ''}`}>Hours</h4>
            <ul className="space-y-2 text-sm">
                <li className="flex justify-between"><span>Sun - Thu</span> <span>10:00 AM - 8:00 PM</span></li>
                <li className="flex justify-between"><span>Fri</span> <span>Closed</span></li>
                <li className="flex justify-between"><span>Sat</span> <span>10:00 AM - 8:00 PM</span></li>
            </ul>
          </div>

          {/* Links */}
          <div className="col-span-1 md:col-span-1">
            <h4 className={`text-lg font-semibold text-white mb-4 ${lang === 'ar' ? 'font-arabic' : ''}`}>Quick Links</h4>
             <ul className="space-y-2 text-sm">
                <li><a href="#/services" className="hover:text-queen-pink">Services</a></li>
                <li><a href="#/ai-studio" className="hover:text-queen-pink">AI Studio</a></li>
                <li><a href="#/book" className="hover:text-queen-pink">Book Appointment</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-6 text-center text-xs opacity-50">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;