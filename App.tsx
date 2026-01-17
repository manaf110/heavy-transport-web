
import React, { useState, useEffect } from 'react';
import WhatsAppButton from './components/WhatsAppButton';
import { PRODUCT_DATA, SERVICE_IMAGES } from './constants';

type Lang = 'en' | 'ur' | 'ar';

const App: React.FC = () => {
  // Arabic is default
  const [lang, setLang] = useState<Lang>('ar');
  const content = PRODUCT_DATA.localized[lang];
  const isRtl = lang === 'ur' || lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  const cycleLanguage = () => {
    const langs: Lang[] = ['ar', 'en', 'ur'];
    const currentIndex = langs.indexOf(lang);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLang(langs[nextIndex]);
  };

  const getFontClass = () => {
    if (lang === 'ur') return 'font-urdu';
    if (lang === 'ar') return 'font-arabic';
    return '';
  };

  const getLangLabel = () => {
    if (lang === 'en') return 'English';
    if (lang === 'ar') return 'العربية';
    return 'اردو';
  };

  return (
    <div className={`min-h-screen bg-white flex flex-col ${getFontClass()}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-slate-900 uppercase">
                {lang === 'ar' ? 'لوبد للنقل' : (lang === 'ur' ? 'لوبڈ ٹرانسپورٹ' : 'LOWBED TRANSPORT')}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4 rtl:space-x-reverse">
              <button 
                onClick={cycleLanguage}
                className="px-4 py-2 text-xs md:text-sm font-semibold border border-slate-200 rounded-full hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <i className="fas fa-globe text-indigo-600"></i>
                <span>{getLangLabel()}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-28 pb-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-x-16 items-start">
            
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-lg">
                <img 
                  src={PRODUCT_DATA.imageUrl} 
                  alt={content.name}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'}`}>
                  <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase shadow-lg">
                    {content.ui.limited}
                  </span>
                </div>
              </div>
              
              {/* 4 Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {SERVICE_IMAGES.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-md bg-slate-100 border border-slate-100">
                    <img src={img} alt="service type" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>

            {/* Content Body */}
            <div className="mt-10 lg:mt-0 text-start">
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
                {content.name}
              </h1>
              <p className="text-xl md:text-2xl text-indigo-600 font-medium mb-6">
                {content.tagline}
              </p>
              
              <p className="text-slate-600 leading-relaxed mb-8 text-lg md:text-xl border-l-4 rtl:border-l-0 rtl:border-r-4 border-indigo-500 pl-6 rtl:pl-0 rtl:pr-6">
                {content.description}
              </p>

              <div className="space-y-4 mb-10">
                {content.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="flex-shrink-0 text-indigo-500 text-xl">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="mx-4 text-lg text-slate-700 font-medium">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              <div id="contact" className="w-full">
                 <WhatsAppButton 
                  phoneNumber={PRODUCT_DATA.whatsappNumber} 
                  message={content.whatsappMessage} 
                  label={content.ui.contact}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-400 text-xs">
            {lang === 'ar' ? 'جميع الحقوق محفوظة © ٢٠٢٤' : (lang === 'ur' ? 'تمام حقوق محفوظ ہیں © 2024' : 'All rights reserved © 2024')}
          </p>
        </div>
      </footer>

      <WhatsAppButton 
        phoneNumber={PRODUCT_DATA.whatsappNumber} 
        message={content.whatsappMessage} 
        variant="floating" 
      />
    </div>
  );
};

export default App;
