import React, { useState } from 'react';
import { NUMBER_SCALE_DATA } from '../data/unitsData';
import { useLanguage } from '../i18n/LanguageContext';
import { Hash, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

export const NumberScaleVisualizer: React.FC = () => {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number>(5); // Lakṣa (Lakh) default

  const items = t.numberScaleVisualizer.items || [];
  const activeRaw = NUMBER_SCALE_DATA[activeIdx] || NUMBER_SCALE_DATA[5];
  const activeTrans = items[activeIdx] || {
    modernEnglish: activeRaw.modernEnglish,
    dailyLifeHook: activeRaw.dailyLifeHook,
  };

  return (
    <div className="bg-white border-2 border-[#C9A227]/40 rounded-xl p-5 sm:p-7 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2D7C3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#F7F3E8] text-[#B5651D]">
              <Hash className="w-4 h-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#5B2333]">
              {t.numberScaleVisualizer.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] mt-1">
            {t.numberScaleVisualizer.subtitle}
          </p>
        </div>

        <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#C9A227] text-[#5B2333] self-start sm:self-center">
          Yajurveda 17.2
        </span>
      </div>

      {/* Living Tradition Callout */}
      <div className="p-4 rounded-lg bg-[#F7F3E8] border-l-4 border-l-[#B5651D] border-y border-r border-[#E2D7C3] flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-[#B5651D] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#333333] space-y-1">
          <strong className="font-bold text-[#5B2333] block">
            {t.numberScaleVisualizer.livingTraditionTitle}
          </strong>
          <p className="leading-relaxed">
            {t.numberScaleVisualizer.livingTraditionText}
          </p>
        </div>
      </div>

      {/* Scale Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
        {NUMBER_SCALE_DATA.map((item, idx) => {
          const itemTrans = items[idx] || { modernEnglish: item.modernEnglish };
          const isSelected = activeIdx === idx;
          return (
            <div
              key={item.id}
              id={`number-scale-box-${item.id}`}
              onClick={() => setActiveIdx(idx)}
              className={`p-3 rounded-lg border transition-all cursor-pointer relative ${
                isSelected
                  ? 'bg-[#5B2333] text-white border-[#5B2333] shadow-md ring-2 ring-[#C9A227]'
                  : 'bg-[#F7F3E8] hover:bg-[#E2D7C3] text-[#333333] border-[#E2D7C3]'
              }`}
            >
              {item.isCommonToday && (
                <span className={`absolute top-2 right-2 text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                  isSelected ? 'bg-[#C9A227] text-[#5B2333]' : 'bg-[#5B2333] text-white'
                }`}>
                  {t.numberScaleVisualizer.usedTodayBadge}
                </span>
              )}

              <span className={`font-mono text-xs font-bold block ${isSelected ? 'text-[#C9A227]' : 'text-[#B5651D]'}`}>
                {item.powerOfTen}
              </span>

              <h4 className="font-serif font-bold text-sm mt-1">
                {item.name}
              </h4>

              <p className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-[#F7F3E8]/80' : 'text-[#555555]'}`}>
                {item.devanagari}
              </p>

              <span className={`text-xs mt-1 block truncate font-medium ${isSelected ? 'text-[#F7F3E8]' : 'text-[#333333]'}`}>
                {itemTrans.modernEnglish}
              </span>
            </div>
          );
        })}
      </div>

      {/* In-depth selected item detail */}
      <div className="p-5 rounded-lg bg-[#F7F3E8] border-2 border-[#C9A227] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2D7C3] pb-3">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-serif font-bold text-[#5B2333]">
              {activeRaw.name} ({activeRaw.devanagari})
            </h3>
            <span className="font-mono text-base font-bold text-[#B5651D] px-2.5 py-0.5 bg-white rounded border border-[#C9A227]/40">
              {activeRaw.powerOfTen} = {activeRaw.numericalValue}
            </span>
          </div>

          <span className="text-xs font-mono font-bold text-[#5B2333] bg-[#C9A227]/20 px-2.5 py-1 rounded">
            {t.numberScaleVisualizer.indianNotationLabel}: {activeRaw.indianNotation}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#8C3F0D] uppercase tracking-wider block">
              {t.numberScaleVisualizer.modernEnglishLabel || 'Modern International English'}
            </span>
            <p className="text-base font-serif font-bold text-[#5B2333]">
              {activeTrans.modernEnglish}
            </p>
          </div>

          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#5B2333] uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227]" />
              {t.numberScaleVisualizer.dailyContextLabel || 'Real Life Daily Context'}
            </span>
            <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
              {activeTrans.dailyLifeHook}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
