import React from 'react';
import { PageView } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/types';
import { AppLogo } from './AppLogo';
import {
  BookOpen,
  Languages,
  Sparkles,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  onOpenSources: () => void;
}

const LANGUAGES: { code: Language; label: string; full: string }[] = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'hi', label: 'हिं', full: 'हिन्दी' },
  { code: 'mr', label: 'मरा', full: 'मराठी' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  onOpenSources,
}) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 shadow-md">
      <div className="bm-navbar-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Class Title */}
          <div className="flex items-center gap-3.5">
            <button 
              id="brand-home-btn"
              onClick={() => {
                setCurrentPage('converter');
              }}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <div className="bm-brand-logo group-hover:scale-105 transition-transform shrink-0">
                <AppLogo className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-xl sm:text-2xl text-[#5B2333] tracking-tight">
                    {t.appTitle}
                  </span>
                </div>
                <p className="text-[11px] font-sans tracking-wider text-[#7A6658] -mt-0.5">
                  {t.appSubtitle}
                </p>
              </div>
            </button>
          </div>

          {/* Right Controls: View Switcher, Sources, and Language Switcher */}
          <div className="bm-nav-actions flex items-center flex-wrap gap-2.5">
            {/* View Mode: Converter vs Instruments */}
            <div className="bm-view-switch flex items-center p-1 rounded-xl border">
              <button
                id="nav-view-converter"
                onClick={() => setCurrentPage('converter')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  currentPage === 'converter'
                    ? 'bg-[#5B2333] text-white shadow-sm'
                    : 'text-[#6B5B52] hover:text-[#5B2333]'
                }`}
              >
                {t.navConverter}
              </button>
              <button
                id="nav-view-instruments"
                onClick={() => setCurrentPage('instruments')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  currentPage === 'instruments'
                    ? 'bg-[#5B2333] text-white shadow-sm'
                    : 'text-[#6B5B52] hover:text-[#5B2333]'
                }`}
              >
                Yantras
              </button>
            </div>


            <button
              onClick={() => setCurrentPage('modern-tools')}
              className={`bm-nav-button px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${currentPage === 'modern-tools' ? 'active' : ''}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Modern Tools</span>
            </button>

            {/* Sources & Historical Texts */}
            <button
              id="open-sources-nav-btn"
              onClick={onOpenSources}
              className="bm-nav-button px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C9A227]" />
              <span className="hidden md:inline">{t.navSources}</span>
            </button>

            {/* 3-Way Language Switcher (EN / हिं / मरा) */}
            <div 
              id="language-switcher"
              className="bm-language flex items-center p-1 rounded-xl border shadow-xs"
              role="group"
              aria-label="Language Switcher"
            >
              <Languages className="w-3.5 h-3.5 text-[#C9A227] mx-1 shrink-0 hidden sm:block" />
              {LANGUAGES.map((lang) => {
                const isActive = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    id={`lang-btn-${lang.code}`}
                    onClick={() => setLanguage(lang.code)}
                    title={lang.full}
                    aria-pressed={isActive}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#5B2333] text-white shadow-xs scale-105'
                        : 'text-[#6B5B52] hover:text-[#5B2333] hover:bg-[#F3E5AB]/50'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>


    </header>
  );
};
