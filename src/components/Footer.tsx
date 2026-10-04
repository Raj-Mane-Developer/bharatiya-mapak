import React from 'react';
import { CategoryId, PageView } from '../types';
import { CATEGORIES } from '../data/unitsData';
import { useLanguage } from '../i18n/LanguageContext';
import { AppLogo } from './AppLogo';
import { BookOpen } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onSelectPage: (page: PageView) => void;
  onOpenSources: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectPage,
  onOpenSources,
}) => {
  const { t, getLocalizedCategory } = useLanguage();

  return (
    <footer className="bg-[#5B2333] text-white border-t-4 border-[#C9A227] mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FAF2DF] rounded-xl flex items-center justify-center p-1 border-2 border-[#D4AF37] shadow-sm shrink-0">
                <AppLogo className="w-full h-full" />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                {t.appTitle}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F7F3E8]/80 leading-relaxed font-sans max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-4 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
              {t.footer.categoriesHeader}
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {CATEGORIES.map((cat) => {
                const localizedCat = getLocalizedCategory(cat);
                return (
                  <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-left text-[#F7F3E8]/80 hover:text-[#C9A227] transition-colors py-0.5 cursor-pointer"
                  >
                    {localizedCat.shortLabel || localizedCat.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ancient Science & Instruments */}
          <div className="md:col-span-3 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
              {t.footer.referencesHeader}
            </span>
            <div className="space-y-1.5 text-xs text-[#F7F3E8]/80">
              <button
                onClick={() => onSelectPage('instruments')}
                className="block text-left hover:text-[#C9A227] transition-colors cursor-pointer"
              >
                &bull; {t.footer.yantrasLink}
              </button>
              <button
                onClick={onOpenSources}
                className="flex items-center gap-1.5 hover:text-[#C9A227] transition-colors cursor-pointer text-[#C9A227] font-semibold"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.footer.historicalSourcesLink}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F7F3E8]/60">
          <p>
            {t.footer.bottomCredits}
          </p>
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#C9A227]">
            <span>{t.footer.bottomClassProject}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
