import React from 'react';
import { UnitDefinition } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  ArrowLeft, 
  BookOpen, 
  Sparkles, 
  Atom, 
  CheckCircle2, 
  Ruler
} from 'lucide-react';

interface SingleUnitSpotlightProps {
  unit: UnitDefinition;
  inputValue: number;
  inputUnitName: string;
  convertedValue: number;
  showExactNumbers?: boolean;
  onBackToAll: () => void;
}

export const SingleUnitSpotlight: React.FC<SingleUnitSpotlightProps> = ({
  unit,
  inputValue,
  inputUnitName,
  convertedValue,
  onBackToAll,
}) => {
  const { t, getLocalizedUnit } = useLanguage();
  const localizedUnit = getLocalizedUnit(unit);

  const formatNumber = (val: number): string => {
    if (val === 0) return '0';
    if (val >= 10000000) return val.toExponential(4);
    if (val >= 100) return val.toLocaleString('en-IN', { maximumFractionDigits: 4 });
    if (val >= 1) return val.toFixed(4);
    if (val >= 0.0001) return val.toFixed(6);
    return val.toExponential(4);
  };

  return (
    <div className="bg-white border-2 border-[#B5651D] rounded-xl shadow-lg p-6 sm:p-8 space-y-6 animate-fade-in">
      {/* Top Action & Breadcrumb */}
      <div className="flex items-center justify-between border-b border-[#E2D7C3] pb-4">
        <button
          id="spotlight-back-btn"
          onClick={onBackToAll}
          className="flex items-center gap-2 text-sm font-bold text-[#5B2333] hover:text-[#B5651D] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{t.showAllUnitsBtn}</span>
        </button>

        <span className="text-xs font-mono font-bold text-[#B5651D] bg-[#F7F3E8] px-3 py-1 rounded-full border border-[#C9A227]">
          {t.focusViewTag}: {localizedUnit.name}
        </span>
      </div>

      {/* Hero Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-3xl font-serif font-bold text-[#5B2333]">
            {localizedUnit.name}
          </h2>
          <span className="text-sm px-2.5 py-0.5 rounded bg-[#C9A227] text-[#5B2333] font-bold">
            {localizedUnit.devanagari}
          </span>
          {localizedUnit.state && (
            <span className="text-xs px-2.5 py-0.5 rounded bg-[#B5651D]/15 text-[#5B2333] font-bold border border-[#B5651D]/30">
              {t.stateStandardBadge}: {localizedUnit.state}
            </span>
          )}
        </div>

        {/* 1. Plain Explanation FIRST */}
        <div className="p-4 rounded-lg bg-[#F7F3E8] border-l-4 border-l-[#B5651D] border-y border-r border-[#E2D7C3]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B5651D] block mb-1">
            {t.plainExplainerTag}
          </span>
          <p className="text-lg text-[#333333] font-medium leading-snug">
            {localizedUnit.plainExplanation}
          </p>
        </div>
      </div>

      {/* Primary Conversion Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Live Calculation Output */}
        <div className="p-5 rounded-lg bg-[#5B2333] text-white space-y-2 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
            {t.yourInputEquals}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#C9A227]">
              {formatNumber(convertedValue)}
            </span>
            <span className="text-sm font-bold text-white uppercase">
              {localizedUnit.name}
            </span>
          </div>
          <p className="text-xs text-[#F7F3E8]/80 font-mono">
            {inputValue} {inputUnitName} = {formatNumber(convertedValue)} {localizedUnit.name}
          </p>
        </div>

        {/* Everyday Comparison Box */}
        <div className="p-5 rounded-lg bg-[#F7F3E8] border-2 border-[#C9A227] space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C3F0D]">
            <Sparkles className="w-4 h-4 text-[#C9A227]" />
            <span>{t.pictureDailyLife}</span>
          </div>
          <p className="text-base font-semibold text-[#333333]">
            {localizedUnit.everydayComparison}
          </p>
          <div className="pt-2 border-t border-[#E2D7C3] flex items-center gap-2 text-xs font-mono font-bold text-[#5B2333]">
            <Ruler className="w-4 h-4 text-[#B5651D]" />
            <span>{localizedUnit.formulaDisplay}</span>
          </div>
        </div>
      </div>

      {/* Deep Dive Grid: Physics, Formulas & Historical Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        {/* Metrology & Physics Details */}
        <div className="p-4 rounded-lg bg-white border border-[#E2D7C3] space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-[#5B2333]">
            <Atom className="w-4 h-4 text-[#B5651D]" />
            <span>{t.physicsMetrologyTag}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
            {localizedUnit.teacherPrecision}
          </p>
        </div>

        {/* Ancient Source Citation */}
        <div className="p-4 rounded-lg bg-white border border-[#E2D7C3] space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-[#5B2333]">
            <BookOpen className="w-4 h-4 text-[#C9A227]" />
            <span>{t.ancientSourceTag}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
            {localizedUnit.historicalSource}
          </p>
          {localizedUnit.funFact && (
            <div className="mt-2 pt-2 border-t border-[#E2D7C3] text-xs text-[#8C3F0D] flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
              <span>{localizedUnit.funFact}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
