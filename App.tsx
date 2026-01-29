import React, { createContext, useState, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AIStudio from './pages/AIStudio';
import Services from './pages/Services';
import Book from './pages/Book';
import Contact from './pages/Contact';
import Offers from './pages/Offers';
import { Language } from './types';

// Language Context
interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
}
const LanguageContext = createContext<LanguageContextType>({ lang: 'ar', toggleLanguage: () => {} });
export const useLanguage = () => useContext(LanguageContext);

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
      document.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai-studio" element={<AIStudio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/book" element={<Book />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/offers" element={<Offers />} />
          </Routes>
        </Layout>
      </HashRouter>
    </LanguageContext.Provider>
  );
};

export default App;