import React, { useState } from 'react';
import { CategoryId, UnitDefinition } from '../types';
import { 
  UNITS_DATA, 
  MODERN_UNIT_OPTIONS, 
  ANCIENT_UNIT_OPTIONS,
  ConversionUnitOption 
} from '../data/unitsData';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  Copy, 
  Check, 
  Sparkles, 
  Info, 
  ArrowUpRight, 
  Search,
  Filter
} from 'lucide-react';

interface AllUnitsViewProps {
  category: CategoryId;
  inputValue: number;
  inputUnit: ConversionUnitOption;
  totalBaseSI: number;
  onSelectSpotlightUnit: (unit: UnitDefinition) => void;
}

export const AllUnitsView: React.FC<AllUnitsViewProps> = ({
  category,
  inputValue,
  inputUnit,
  totalBaseSI,
  onSelectSpotlightUnit,
}) => {
  const { t, getLocalizedUnit } = useLanguage();
  const [filterType, setFilterType] = useState<'all' | 'ancient' | 'modern'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Modern and Ancient units combined for this category
  const modernList = MODERN_UNIT_OPTIONS[category] || [];
  const ancientDefList = UNITS_DATA.filter((u) => u.category === category);

  // Map to unified display items
  interface UnifiedUnitRow {
    id: string;
    name: string;
    devanagari?: string;
    symbol: string;
    baseInSI: number;
    isAncient: boolean;
    convertedValue: number;
    everydayComparison?: string;
    plainExplanation?: string;
    historicalSource?: string;
    state?: string;
    formula?: string;
    originalUnitDef?: UnitDefinition;
  }

  const allUnitRows: UnifiedUnitRow[] = [
    // Ancient Units
    ...ancientDefList.map((unit) => {
      const localized = getLocalizedUnit(unit);
      const val = localized.baseInSI > 0 ? totalBaseSI / localized.baseInSI : 0;
      return {
        id: localized.id,
        name: localized.name,
        devanagari: localized.devanagari,
        symbol: localized.baseUnitSymbol || localized.name.split(' ')[0],
        baseInSI: localized.baseInSI,
        isAncient: true,
        convertedValue: val,
        everydayComparison: localized.everydayComparison,
        plainExplanation: localized.plainExplanation,
        historicalSource: localized.historicalSource,
        state: localized.state,
        formula: localized.formulaDisplay,
        originalUnitDef: localized,
      };
    }),
    // Modern Units
    ...modernList.map((mOpt) => {
      const val = mOpt.baseInSI > 0 ? totalBaseSI / mOpt.baseInSI : 0;
      return {
        id: mOpt.id,
        name: t.modernUnits?.[mOpt.id] || mOpt.name,
        symbol: mOpt.symbol,
        baseInSI: mOpt.baseInSI,
        isAncient: false,
        convertedValue: val,
        everydayComparison: mOpt.hint || `Standard metric / international unit (${mOpt.symbol})`,
        plainExplanation: `Modern measurement standard`,
        historicalSource: 'International System of Units (SI) / Legal Metrology',
      };
    }),
  ];

  // Filtering
  const filteredRows = allUnitRows.filter((row) => {
    if (filterType === 'ancient' && !row.isAncient) return false;
    if (filterType === 'modern' && row.isAncient) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = row.name.toLowerCase().includes(q);
      const matchDev = row.devanagari?.toLowerCase().includes(q);
      const matchSymbol = row.symbol.toLowerCase().includes(q);
      const matchExp = row.plainExplanation?.toLowerCase().includes(q);
      return matchName || matchDev || matchSymbol || matchExp;
    }
    return true;
  });

  const formatValue = (val: number): string => {
    if (val === 0) return '0';
    if (val >= 10000000 || (val > 0 && val < 0.00001)) return val.toExponential(4);
    if (val >= 100) return val.toLocaleString('en-IN', { maximumFractionDigits: 4 });
    if (val >= 1) return parseFloat(val.toFixed(4)).toString();
    return parseFloat(val.toFixed(6)).toString();
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="all-units-view-container" className="space-y-4 animate-fade-in">
      {/* View Header & Filter Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E2D7C3] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5B2333] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C9A227]" />
              <span>{t.allUnitsTableTitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5B52]">
              {t.displayingConvertedAcross}: <strong className="text-[#B5651D] font-mono">{inputValue} {inputUnit.name}</strong> &bull; {filteredRows.length} {t.totalUnitsLabel || 'units'}
            </p>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F3E8] p-1 rounded-lg border border-[#C9A227]/30 self-start sm:self-auto">
            <button
              id="filter-all-btn"
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                filterType === 'all'
                  ? 'bg-[#5B2333] text-white shadow-xs'
                  : 'text-[#6B5B52] hover:text-[#5B2333]'
              }`}
            >
              {t.filterAllUnits} ({allUnitRows.length})
            </button>
            <button
              id="filter-ancient-btn"
              onClick={() => setFilterType('ancient')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                filterType === 'ancient'
                  ? 'bg-[#B5651D] text-white shadow-xs'
                  : 'text-[#6B5B52] hover:text-[#B5651D]'
              }`}
            >
              🏛️ {t.filterAncientUnits} ({allUnitRows.filter((r) => r.isAncient).length})
            </button>
            <button
              id="filter-modern-btn"
              onClick={() => setFilterType('modern')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                filterType === 'modern'
                  ? 'bg-[#8C3F0D] text-white shadow-xs'
                  : 'text-[#6B5B52] hover:text-[#8C3F0D]'
              }`}
            >
              📏 {t.filterModernUnits} ({allUnitRows.filter((r) => !r.isAncient).length})
            </button>
          </div>
        </div>

        {/* Search filter input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#8C3F0D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="all-units-search"
            type="text"
            placeholder={t.searchPlaceholder || 'Search unit...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg bg-[#FCFAF2] border border-[#E2D7C3] focus:ring-2 focus:ring-[#C9A227] text-[#5B2333] outline-none placeholder:text-[#999999]"
          />
        </div>
      </div>

      {/* Grid of All Units Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {filteredRows.map((row) => {
          const valFormatted = formatValue(row.convertedValue);
          const copyContent = `${valFormatted} ${row.name}`;
          const isCopied = copiedId === row.id;

          return (
            <div
              key={row.id}
              id={`all-unit-card-${row.id}`}
              className={`group bg-white p-4 rounded-xl border transition-all duration-200 shadow-xs flex flex-col justify-between gap-3 ${
                row.isAncient
                  ? 'border-l-4 border-l-[#B5651D] border-y-[#E2D7C3] border-r-[#E2D7C3] hover:border-l-[#5B2333] hover:shadow-sm'
                  : 'border-l-4 border-l-[#C9A227] border-y-[#E2D7C3] border-r-[#E2D7C3] hover:border-l-[#B5651D] hover:shadow-sm'
              }`}
            >
              <div>
                {/* Top Bar: Tags + Copy */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap ${
                        row.isAncient
                          ? 'bg-[#B5651D]/15 text-[#5B2333] border border-[#B5651D]/30'
                          : 'bg-[#C9A227]/20 text-[#5B2333] border border-[#C9A227]/40'
                      }`}
                    >
                      {row.isAncient ? `🏛️ ${t.unitTypeTagAncient}` : `📏 ${t.unitTypeTagModern}`}
                    </span>
                    {row.state && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E2D7C3]/60 text-[#8C3F0D] border border-[#B5651D]/20 whitespace-nowrap">
                        {row.state}
                      </span>
                    )}
                  </div>

                  <button
                    id={`copy-btn-${row.id}`}
                    onClick={() => handleCopy(copyContent, row.id)}
                    title={t.copyValue}
                    className="p-1.5 rounded-md hover:bg-[#F7F3E8] text-[#8C3F0D] transition-colors cursor-pointer shrink-0"
                  >
                    {isCopied ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-300">
                        <Check className="w-3 h-3 text-emerald-600" />
                        {t.copiedToast.split(' ')[0]}
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Primary Converted Value Header */}
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="font-mono font-bold text-xl sm:text-2xl text-[#B5651D] tracking-tight break-all">
                    {valFormatted}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B2333] whitespace-nowrap">
                    {row.symbol}
                  </span>
                </div>

                {/* Unit Name & Devanagari */}
                <div className="flex items-center flex-wrap gap-1.5 mt-1">
                  <h3 className="font-serif font-bold text-base text-[#5B2333]">
                    {row.name}
                  </h3>
                  {row.devanagari && (
                    <span className="text-[11px] font-bold px-1.5 py-0.2 rounded bg-[#F7F3E8] text-[#8C3F0D] border border-[#B5651D]/20 whitespace-nowrap">
                      {row.devanagari}
                    </span>
                  )}
                </div>

                {/* Plain-language explanation / everyday comparison */}
                <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">
                  {row.plainExplanation}
                  {row.everydayComparison && (
                    <span className="block text-[#6B5B52] italic mt-0.5">
                      &bull; {row.everydayComparison}
                    </span>
                  )}
                </p>
              </div>

              {/* Bottom Details & Spotlight Trigger */}
              <div className="pt-2 border-t border-[#E2D7C3] flex items-center justify-between gap-2 text-xs">
                <span className="text-[10px] text-[#6B5B52] font-mono truncate">
                  {row.formula || `1 ${row.symbol} = ${row.baseInSI} SI units`}
                </span>

                {row.originalUnitDef && (
                  <button
                    id={`spotlight-btn-${row.id}`}
                    onClick={() => onSelectSpotlightUnit(row.originalUnitDef!)}
                    className="text-[11px] font-bold text-[#5B2333] hover:text-[#B5651D] flex items-center gap-1 shrink-0 cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.focusViewTag}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
