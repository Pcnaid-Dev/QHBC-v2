import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/business';
import { translations } from '../data/i18n';
import { useLanguage } from '../App';

const Header: React.FC = () => {
  const { lang, toggleLanguage } = useLanguage();
  const t = translations[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: t.home, path: '/' },
    { name: t.services, path: '/services' },
    { name: t.aiStudio, path: '/ai-studio' },
    { name: t.offers, path: '/offers' },
    { name: t.contact, path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md border-b border-queen-gold/20 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-queen-pink text-white flex items-center justify-center font-bold border-2 border-queen-gold">
            Q
          </div>
          <div className="flex flex-col">
            <span className={`font-bold text-lg leading-tight ${lang === 'ar' ? 'font-arabic' : ''}`}>
              {lang === 'en' ? BUSINESS_INFO.nameEn : BUSINESS_INFO.nameAr}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium hover:text-queen-pink transition-colors ${
                isActive(link.path) ? 'text-queen-pink font-semibold' : 'text-gray-600'
              } ${lang === 'ar' ? 'font-arabic' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="text-xs font-bold px-3 py-1 rounded-full border border-gray-200 hover:bg-gray-50 uppercase tracking-wider"
          >
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          
          <Link
            to="/book"
            className="hidden sm:block bg-queen-pink hover:bg-queen-dark text-white px-5 py-2 rounded-full text-sm font-medium transition-transform transform hover:scale-105 shadow-md shadow-queen-pink/20"
          >
            {t.book}
          </Link>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 animate-fade-in shadow-lg">
          <div className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 px-4 rounded-lg hover:bg-pink-50 ${
                  isActive(link.path) ? 'bg-pink-50 text-queen-pink font-semibold' : 'text-gray-600'
                } ${lang === 'ar' ? 'font-arabic text-right' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setIsMenuOpen(false)}
              className="block mt-2 text-center bg-queen-pink text-white py-3 rounded-xl font-bold shadow-md"
            >
              {t.book}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;