import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { AppLogo } from './AppLogo';
import { X, BookOpen, Info } from 'lucide-react';

interface SourcesNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourcesNotesModal: React.FC<SourcesNotesModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D231E]/60 backdrop-blur-xs animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="sources-title">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-2 border-[#B5651D]/40 rounded-xl shadow-2xl p-6 sm:p-8 text-[#333333]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#E2D7C3]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#FAF2DF] p-1 border border-[#D4AF37] shadow-sm shrink-0">
              <AppLogo className="w-full h-full" />
            </div>
            <div>
              <h2 id="sources-title" className="text-2xl font-serif font-bold text-[#5B2333]">
                {t.sourcesModal.title}
              </h2>
              <p className="text-sm text-[#555555] mt-0.5">
                {t.sourcesModal.subtitle}
              </p>
            </div>
          </div>
          <button
            id="close-sources-modal-btn"
            onClick={onClose}
            className="p-1.5 text-[#555555] hover:text-[#5B2333] hover:bg-[#F7F3E8] rounded-lg transition-colors cursor-pointer"
            aria-label="Close sources dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Friendly Kid Hook */}
        <div className="my-5 p-4 rounded-lg bg-[#F7F3E8] border border-[#C9A227]/50 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#B5651D] shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-[#333333] font-medium">
            <strong className="font-bold text-[#5B2333]">{t.sourcesModal.kidHookTitle}:</strong>{' '}
            {t.sourcesModal.kidHookText}
          </p>
        </div>

        {/* Source Cards Grid */}
        <div className="space-y-4 text-sm">
          {/* Source 1: Arthashastra */}
          <div className="p-4 rounded-lg border-l-4 border-l-[#B5651D] border-y border-r border-[#E2D7C3] bg-[#F7F3E8]/60 hover:bg-[#F7F3E8] transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-serif font-bold text-lg text-[#5B2333] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B5651D]"></span>
                {t.sourcesModal.source1Title}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-white text-[#B5651D] border border-[#B5651D]/30">
                {t.sourcesModal.source1Tag}
              </span>
            </div>
            <p className="text-[#333333] leading-relaxed">
              {t.sourcesModal.source1Text}
            </p>
          </div>

          {/* Source 2: Surya Siddhanta */}
          <div className="p-4 rounded-lg border-l-4 border-l-[#C9A227] border-y border-r border-[#E2D7C3] bg-[#F7F3E8]/60 hover:bg-[#F7F3E8] transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-serif font-bold text-lg text-[#5B2333] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>
                {t.sourcesModal.source2Title}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-white text-[#8C3F0D] border border-[#C9A227]/40">
                {t.sourcesModal.source2Tag}
              </span>
            </div>
            <p className="text-[#333333] leading-relaxed">
              {t.sourcesModal.source2Text}
            </p>
          </div>

          {/* Source 3: Sulba Sutras */}
          <div className="p-4 rounded-lg border-l-4 border-l-[#5B2333] border-y border-r border-[#E2D7C3] bg-[#F7F3E8]/60 hover:bg-[#F7F3E8] transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-serif font-bold text-lg text-[#5B2333] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5B2333]"></span>
                {t.sourcesModal.source3Title}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-white text-[#5B2333] border border-[#5B2333]/30">
                {t.sourcesModal.source3Tag}
              </span>
            </div>
            <p className="text-[#333333] leading-relaxed">
              {t.sourcesModal.source3Text}
            </p>
          </div>

          {/* Source 4: BIS Standards */}
          <div className="p-4 rounded-lg border-l-4 border-l-[#333333] border-y border-r border-[#E2D7C3] bg-[#F7F3E8]/60 hover:bg-[#F7F3E8] transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-serif font-bold text-lg text-[#5B2333] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#333333]"></span>
                {t.sourcesModal.source4Title}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-white text-[#333333] border border-[#E2D7C3]">
                {t.sourcesModal.source4Tag}
              </span>
            </div>
            <p className="text-[#333333] leading-relaxed">
              {t.sourcesModal.source4Text}
            </p>
          </div>

          {/* Source 5: Manusmriti & Purana variations */}
          <div className="p-4 rounded-lg border-l-4 border-l-[#B5651D] border-y border-r border-[#E2D7C3] bg-[#F7F3E8]/60 hover:bg-[#F7F3E8] transition-colors">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-serif font-bold text-lg text-[#5B2333] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B5651D]"></span>
                {t.sourcesModal.source5Title}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-white text-[#555555] border border-[#E2D7C3]">
                {t.sourcesModal.source5Tag}
              </span>
            </div>
            <p className="text-[#333333] leading-relaxed">
              {t.sourcesModal.source5Text}
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-[#E2D7C3] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#555555]">
            {t.sourcesModal.footerText}
          </p>
          <button
            id="sources-got-it-btn"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#B5651D] hover:bg-[#8C3F0D] text-white font-bold text-sm transition-colors cursor-pointer shadow-xs"
          >
            {t.sourcesModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
