import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { STATE_BIGHA_DATA } from '../data/unitsData';
import { MapPin, Info, ArrowRight, Lightbulb } from 'lucide-react';

export const StateBighaVisualizer: React.FC = () => {
  const { t } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const states = t.bighaVisualizer.states || [];
  const selectedStateRaw = STATE_BIGHA_DATA[selectedIdx] || STATE_BIGHA_DATA[0];
  const selectedStateTrans = states[selectedIdx] || {
    state: selectedStateRaw.state,
    fractionOfAcre: selectedStateRaw.fractionOfAcre,
    comparison: selectedStateRaw.comparison,
    historicalRod: selectedStateRaw.historicalRod,
  };

  const MAX_SQ_FT = 30000;

  return (
    <div className="bg-white border-2 border-[#C9A227]/40 rounded-xl p-5 sm:p-7 shadow-sm space-y-6">
      {/* Title & Explainer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2D7C3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-[#F7F3E8] text-[#B5651D]">
              <MapPin className="w-4 h-4" />
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#5B2333]">
              {t.bighaVisualizer.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#555555] mt-1">
            {t.bighaVisualizer.subtitle}
          </p>
        </div>

        <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#F7F3E8] text-[#B5651D] border border-[#C9A227] self-start sm:self-center">
          {t.bighaVisualizer.noticeBadge}
        </span>
      </div>

      {/* Aha Science Lesson Callout */}
      <div className="p-4 rounded-lg bg-[#F7F3E8] border-l-4 border-l-[#B5651D] border-y border-r border-[#E2D7C3] flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-[#B5651D] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#333333] space-y-1">
          <strong className="font-bold text-[#5B2333] block">
            {t.bighaVisualizer.ahaTitle}
          </strong>
          <p className="leading-relaxed">
            {t.bighaVisualizer.ahaText}
          </p>
        </div>
      </div>

      {/* State Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {STATE_BIGHA_DATA.map((item, idx) => {
          const itemTrans = states[idx] || { state: item.state };
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={item.id}
              id={`state-bigha-btn-${item.id}`}
              onClick={() => setSelectedIdx(idx)}
              className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-[#5B2333] text-white border-[#5B2333] shadow-md scale-102'
                  : 'bg-[#F7F3E8] hover:bg-[#E2D7C3] text-[#333333] border-[#E2D7C3]'
              }`}
            >
              <span className="block text-xs font-bold truncate">
                {itemTrans.state.split(' ')[0]}
              </span>
              <span className={`block font-mono text-[11px] mt-0.5 font-semibold ${isSelected ? 'text-[#C9A227]' : 'text-[#8C3F0D]'}`}>
                {item.sqFt.toLocaleString()} sq ft
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected State Visual Comparison Card */}
      <div className="p-5 rounded-lg bg-[#F7F3E8] border border-[#C9A227] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2D7C3] pb-3">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#5B2333]">
              {t.bighaVisualizer.bighaInState || '1 Bigha in:'} {selectedStateTrans.state}
            </h3>
            <span className="text-xs text-[#555555] font-mono">
              {selectedStateTrans.fractionOfAcre}
            </span>
          </div>
          <div className="text-right">
            <span className="font-mono text-2xl font-bold text-[#B5651D]">
              {selectedStateRaw.sqFt.toLocaleString()}
            </span>
            <span className="text-xs text-[#555555] font-bold block sm:inline sm:ml-1">
              sq ft ({selectedStateRaw.sqMeters.toLocaleString()} m²)
            </span>
          </div>
        </div>

        {/* Visual Relative Scale Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] text-[#555555]">
            <span>{t.bighaVisualizer.relativeAreaLabel || 'Relative Area (Max 30,000 sq ft):'}</span>
            <span className="font-mono font-bold text-[#5B2333]">
              {((selectedStateRaw.sqFt / MAX_SQ_FT) * 100).toFixed(0)}{t.bighaVisualizer.percentOfMaxLabel || '% of Max'}
            </span>
          </div>
          <div className="w-full h-5 bg-[#E2D7C3] rounded-full overflow-hidden p-0.5 border border-[#B5651D]/30">
            <div
              className="h-full bg-gradient-to-r from-[#B5651D] to-[#C9A227] rounded-full transition-all duration-300"
              style={{ width: `${(selectedStateRaw.sqFt / MAX_SQ_FT) * 100}%` }}
            />
          </div>
        </div>

        {/* Comparison & Historical Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#8C3F0D] uppercase tracking-wider block">
              {t.bighaVisualizer.everydayScaleLabel || 'Everyday Scale'}
            </span>
            <p className="text-[#333333]">
              {selectedStateTrans.comparison}
            </p>
          </div>

          <div className="p-3 bg-white rounded border border-[#E2D7C3] space-y-1">
            <span className="font-bold text-[#5B2333] uppercase tracking-wider block">
              {t.bighaVisualizer.historicalRodLabel || 'Historical Measuring Rod / Pole'}
            </span>
            <p className="text-[#333333]">
              {selectedStateTrans.historicalRod}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
