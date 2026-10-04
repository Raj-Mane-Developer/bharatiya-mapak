import React, { useState } from 'react';
import { TIME_LADDER_DATA } from '../data/unitsData';
import { useLanguage } from '../i18n/LanguageContext';
import { Clock, ChevronRight, Sparkles } from 'lucide-react';

export const TimeLadderVisualizer: React.FC = () => {
  const { t } = useLanguage();
  const [activeRungIdx, setActiveRungIdx] = useState<number>(3); // Ghatika default

  const rungs = t.timeLadderVisualizer.rungs || [];
  const activeRaw = TIME_LADDER_DATA[activeRungIdx] || TIME_LADDER_DATA[3];
  const activeTrans = rungs[activeRungIdx] || {
    durationPlain: activeRaw.durationPlain,
    everydayComparison: activeRaw.everydayComparison,
    multiplier: activeRaw.multiplier,
    funDetail: activeRaw.funDetail,
  };

  return (
    <div className="bg-white border-2 border-[#C9A227]/40 rounded-xl p-5 sm:p-7 shadow-sm space-y-6">
      {/* Title & Explainer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2D7C3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#F7F3E8] text-[#B5651D]">
              <Clock className="w-4 h-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#5B2333]">
              {t.timeLadderVisualizer.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] mt-1">
            {t.timeLadderVisualizer.subtitle}
          </p>
        </div>


      </div>

      {/* Interactive Time Ladder */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#5B2333]">
          {t.timeLadderVisualizer.clickToInspect}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {TIME_LADDER_DATA.map((rung, idx) => {
            const rungTrans = rungs[idx] || {
              durationPlain: rung.durationPlain,
              everydayComparison: rung.everydayComparison,
              multiplier: rung.multiplier,
            };
            const isSelected = activeRungIdx === idx;
            return (
              <div
                key={rung.id}
                id={`time-rung-${rung.id}`}
                onClick={() => setActiveRungIdx(idx)}
                className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#5B2333] text-white border-[#5B2333] shadow-md ring-2 ring-[#C9A227]'
                    : 'bg-[#F7F3E8] hover:bg-[#E2D7C3] text-[#333333] border-[#E2D7C3]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm">
                      {rung.name}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold uppercase ${
                      isSelected ? 'bg-[#C9A227] text-[#5B2333]' : 'bg-white text-[#B5651D] border border-[#B5651D]/20'
                    }`}>
                      {rung.devanagari}
                    </span>
                  </div>
                  <p className={`text-xs mt-0.5 truncate ${isSelected ? 'text-[#F7F3E8]' : 'text-[#555555]'}`}>
                    {rungTrans.durationPlain}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className={`font-mono text-xs font-bold block ${isSelected ? 'text-[#C9A227]' : 'text-[#B5651D]'}`}>
                    {rungTrans.everydayComparison}
                  </span>
                  <span className={`text-[10px] font-mono block ${isSelected ? 'text-white/70' : 'text-[#8C3F0D]'}`}>
                    {rungTrans.multiplier}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Rung In-Depth Card */}
      <div className="p-5 rounded-lg bg-[#F7F3E8] border-2 border-[#C9A227] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2D7C3] pb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-serif font-bold text-[#5B2333]">
              {activeRaw.name} ({activeRaw.devanagari})
            </h3>
            <span className="text-xs px-2 py-0.5 rounded bg-[#5B2333] text-white font-mono">
              {activeTrans.multiplier}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs text-[#555555] block">{t.timeLadderVisualizer.siEquivalent}</span>
            <span className="font-mono text-lg font-bold text-[#B5651D]">
              {activeRaw.siSeconds}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#8C3F0D] uppercase tracking-wider block">
              {t.timeLadderVisualizer.everydayIntuitionLabel || 'Everyday Intuition'}
            </span>
            <p className="text-sm font-semibold text-[#333333]">
              {activeTrans.durationPlain} &bull; {activeTrans.everydayComparison}
            </p>
          </div>

          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#5B2333] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
              {t.timeLadderVisualizer.historicalDetailLabel || 'Historical Text Detail'}
            </span>
            <p className="text-[#333333]">
              {activeTrans.funDetail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
