import React, { useState, useMemo, useEffect } from 'react';
import { CategoryId, UnitDefinition } from '../types';
import { 
  CATEGORIES, 
  UNITS_DATA, 
  MODERN_UNIT_OPTIONS, 
  ANCIENT_UNIT_OPTIONS,
  ConversionUnitOption 
} from '../data/unitsData';
import { useLanguage } from '../i18n/LanguageContext';
import { UnitRowCard } from './UnitRowCard';
import { SingleUnitSpotlight } from './SingleUnitSpotlight';
import { StateBighaVisualizer } from './StateBighaVisualizer';
import { TimeLadderVisualizer } from './TimeLadderVisualizer';
import { NumberScaleVisualizer } from './NumberScaleVisualizer';
import { AllUnitsView } from './AllUnitsView';
import { 
  ArrowRightLeft, 
  Lightbulb, 
  Sparkles, 
  Layers, 
  HelpCircle,
  Copy,
  Check,
  Info
} from 'lucide-react';

interface ConverterDashboardProps {
  activeCategory: CategoryId;
  setActiveCategory: (cat: CategoryId) => void;
}

export const ConverterDashboard: React.FC<ConverterDashboardProps> = ({
  activeCategory,
  setActiveCategory,
}) => {
  const { t, getLocalizedCategory, getLocalizedUnit } = useLanguage();

  const currentCategoryMeta = useMemo(() => {
    const raw = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];
    return getLocalizedCategory(raw);
  }, [activeCategory, getLocalizedCategory]);

  const modernOptions = useMemo(() => {
    return MODERN_UNIT_OPTIONS[activeCategory] || MODERN_UNIT_OPTIONS.length;
  }, [activeCategory]);

  const ancientOptions = useMemo(() => {
    return ANCIENT_UNIT_OPTIONS[activeCategory] || ANCIENT_UNIT_OPTIONS.length;
  }, [activeCategory]);

  // Combined options list for universal input
  const allUnitOptions = useMemo(() => {
    return [
      ...modernOptions.map((m) => ({ ...m, isAncient: false })),
      ...ancientOptions.map((a) => ({ ...a, isAncient: true })),
    ];
  }, [modernOptions, ancientOptions]);

  // Converter View Mode: 'single' (1-to-1) vs 'all' (Simultaneous All Units View)
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  // Input value & units selection
  const [inputValue, setInputValue] = useState<number>(1);
  const [inputUnitId, setInputUnitId] = useState<string>(modernOptions[0]?.id || 'm');
  const [targetUnitId, setTargetUnitId] = useState<string>(ancientOptions[0]?.id || 'hasta');

  // Spotlight modal/details
  const [selectedSpotlightUnit, setSelectedSpotlightUnit] = useState<UnitDefinition | null>(null);
  const [copiedToast, setCopiedToast] = useState<boolean>(false);

  // Active input & target unit objects
  const activeInputUnit = useMemo(() => {
    return allUnitOptions.find((u) => u.id === inputUnitId) || allUnitOptions[0];
  }, [allUnitOptions, inputUnitId]);

  const activeTargetUnit = useMemo(() => {
    return allUnitOptions.find((u) => u.id === targetUnitId) || allUnitOptions[allUnitOptions.length - 1];
  }, [allUnitOptions, targetUnitId]);

  // Total base SI calculation
  const totalBaseSI = useMemo(() => {
    const validVal = isNaN(inputValue) || inputValue < 0 ? 0 : inputValue;
    return validVal * (activeInputUnit?.baseInSI || 1);
  }, [inputValue, activeInputUnit]);

  // Converted target value
  const targetConvertedValue = useMemo(() => {
    if (!activeTargetUnit || activeTargetUnit.baseInSI <= 0) return 0;
    return totalBaseSI / activeTargetUnit.baseInSI;
  }, [totalBaseSI, activeTargetUnit]);

  // Reset defaults when category changes
  useEffect(() => {
    const modDefault = modernOptions[0]?.id || '';
    const ancDefault = ancientOptions[0]?.id || '';
    setInputUnitId(modDefault);
    setTargetUnitId(ancDefault);
    setSelectedSpotlightUnit(null);

    const initialVal = currentCategoryMeta.defaultInputValue || 1;
    setInputValue(initialVal);
  }, [activeCategory, modernOptions, ancientOptions, currentCategoryMeta]);

  // Swap input & target units
  const handleSwapUnits = () => {
    const oldInput = inputUnitId;
    const oldTarget = targetUnitId;
    const oldTargetVal = targetConvertedValue;
    setInputUnitId(oldTarget);
    setTargetUnitId(oldInput);
    setInputValue(parseFloat(oldTargetVal.toFixed(4)) || 1);
  };

  // Ancient units in current category to display in rows (localized)
  const categoryUnits = useMemo(() => {
    return UNITS_DATA
      .filter((u) => u.category === activeCategory)
      .map((u) => getLocalizedUnit(u));
  }, [activeCategory, getLocalizedUnit]);

  // Quick preset shortcuts
  const presets = useMemo(() => {
    switch (activeCategory) {
      case 'length':
        return [
          { label: t.presetLabels?.m_hasta || '1 Meter', val: 1, inUnit: 'm', outUnit: 'hasta' },
          { label: t.presetLabels?.m_danda || '100 Meters', val: 100, inUnit: 'm', outUnit: 'danda' },
          { label: t.presetLabels?.km_krosha || '1 Kilometer', val: 1, inUnit: 'km', outUnit: 'krosha' },
          { label: t.presetLabels?.km_yojana || '10 Kilometers', val: 10, inUnit: 'km', outUnit: 'yojana' },
          { label: t.presetLabels?.foot_vitasti || '1 Foot', val: 1, inUnit: 'foot', outUnit: 'vitasti' },
          { label: t.presetLabels?.inch_angula || '1 Inch', val: 1, inUnit: 'inch', outUnit: 'angula' },
        ];
      case 'weight':
        return [
          { label: t.presetLabels?.g_tola_100 || '100 Grams', val: 100, inUnit: 'g', outUnit: 'tola' },
          { label: t.presetLabels?.kg_seer || '1 Kilogram', val: 1, inUnit: 'kg', outUnit: 'seer' },
          { label: t.presetLabels?.g_tola_10 || '10 Grams (Gold)', val: 10, inUnit: 'g', outUnit: 'tola' },
          { label: t.presetLabels?.kg_maund || '40 Kilograms', val: 40, inUnit: 'kg', outUnit: 'maund' },
          { label: t.presetLabels?.g_masha || '1 Gram', val: 1, inUnit: 'g', outUnit: 'masha' },
        ];
      case 'volume':
        return [
          { label: t.presetLabels?.ml_kudava || '250 mL (1 Cup)', val: 250, inUnit: 'ml', outUnit: 'kudava' },
          { label: t.presetLabels?.l_prastha || '1 Liter (Bottle)', val: 1, inUnit: 'l', outUnit: 'prastha' },
          { label: t.presetLabels?.l_adhaka || '4 Liters (Jug)', val: 4, inUnit: 'l', outUnit: 'adhaka' },
          { label: t.presetLabels?.l_drona || '16 Liters (Bucket)', val: 16, inUnit: 'l', outUnit: 'drona' },
        ];
      case 'area':
        return [
          { label: t.presetLabels?.sqft_guntha || '1,089 Sq Ft (Plot)', val: 1089, inUnit: 'sq_ft', outUnit: 'guntha' },
          { label: t.presetLabels?.acre_bigha || '1 Acre (Field)', val: 1, inUnit: 'acre', outUnit: 'bigha_up' },
          { label: t.presetLabels?.ha_guntha || '1 Hectare', val: 1, inUnit: 'hectare', outUnit: 'guntha' },
          { label: t.presetLabels?.sqm_guntha || '100 Sq Meters', val: 100, inUnit: 'sq_m', outUnit: 'guntha' },
        ];
      case 'time':
        return [
          { label: t.presetLabels?.min_ghatika_24 || '24 Minutes', val: 24, inUnit: 'min', outUnit: 'ghatika' },
          { label: t.presetLabels?.min_muhurta_48 || '48 Minutes', val: 48, inUnit: 'min', outUnit: 'muhurta' },
          { label: t.presetLabels?.hour_ghatika || '1 Hour', val: 1, inUnit: 'hour', outUnit: 'ghatika' },
          { label: t.presetLabels?.hour_ahoratra || '24 Hours (1 Day)', val: 24, inUnit: 'hour', outUnit: 'ahoratra' },
          { label: t.presetLabels?.sec_nimesha || '1 Second', val: 1, inUnit: 'sec', outUnit: 'nimesha' },
        ];
      case 'numbers':
        return [
          { label: t.presetLabels?.ones_laksa || '100,000 (1 Lakh)', val: 100000, inUnit: 'ones', outUnit: 'laksa' },
          { label: t.presetLabels?.ones_koti || '10,000,000 (1 Crore)', val: 10000000, inUnit: 'ones', outUnit: 'koti' },
          { label: t.presetLabels?.ones_sahasra || '1,000 (Thousand)', val: 1000, inUnit: 'ones', outUnit: 'sahasra' },
          { label: t.presetLabels?.ones_arbuda || '100,000,000 (Arbuda)', val: 100000000, inUnit: 'ones', outUnit: 'arbuda' },
        ];
      default:
        return [];
    }
  }, [activeCategory, t.presetLabels]);

  const formatExactNumber = (val: number): string => {
    if (val === 0) return '0';
    if (val >= 10000000 || (val > 0 && val < 0.0001)) return val.toExponential(4);
    if (val >= 100) return val.toLocaleString('en-IN', { maximumFractionDigits: 4 });
    if (val >= 1) return parseFloat(val.toFixed(4)).toString();
    return parseFloat(val.toFixed(6)).toString();
  };

  const handleCopyResult = () => {
    const text = `${formatExactNumber(targetConvertedValue)} ${activeTargetUnit?.name}`;
    navigator.clipboard.writeText(text);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Category Header Card */}
      <div className="bg-white/95 border-2 border-[#B5651D]/30 rounded-xl p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-[#C9A227] text-[#5B2333] tracking-wider whitespace-nowrap">
                {currentCategoryMeta.badge || currentCategoryMeta.devanagari}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#5B2333]">
              {currentCategoryMeta.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#555555]">
              {currentCategoryMeta.tagline}
            </p>
          </div>

          {/* Kid Hook Callout */}
          <div className="p-3.5 rounded-lg bg-[#C9A227]/10 border border-[#C9A227] max-w-md flex items-start gap-2.5 shrink-0">
            <Lightbulb className="w-5 h-5 text-[#B5651D] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5B2333] leading-relaxed font-medium italic">
              <strong className="font-bold not-italic text-[#5B2333]">{t.appSubtitle.split('&')[0] || 'Physics'}:</strong> {currentCategoryMeta.kidHook}
            </p>
          </div>
        </div>

        {/* Category selector moved into the page so the global second navigation row can stay removed. */}
        <div className="bm-inline-category-tabs mt-5 flex flex-wrap gap-2" aria-label="Measurement categories">
          {CATEGORIES.map((cat) => {
            const localized = getLocalizedCategory(cat);
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`bm-inline-category-tab ${active ? 'active' : ''}`}
              >
                <span>{localized.title.split(' ')[0]}</span>
                <span className="devanagari">({cat.devanagari.split(' ')[0]})</span>
              </button>
            );
          })}
        </div>

        {/* ─── STANDARDIZED CONVERTER INPUT & VIEW MODE SELECTOR ─── */}
        <div className="mt-6 pt-6 border-t border-[#E2D7C3] space-y-4">
          {/* Top Bar: View Mode Selector Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5B2333]">
              {t.converterTitle}
            </label>

            {/* Mode Switcher: 1-to-1 vs All Units View */}
            <div 
              id="converter-mode-tabs"
              className="flex items-center bg-[#F7F3E8] p-1 rounded-lg border border-[#C9A227]/40 shadow-2xs self-start sm:self-auto"
              role="tablist"
              aria-label="Conversion View Mode"
            >
              <button
                id="tab-single-unit-mode"
                role="tab"
                aria-selected={viewMode === 'single'}
                onClick={() => setViewMode('single')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === 'single'
                    ? 'bg-[#5B2333] text-white shadow-xs'
                    : 'text-[#6B5B52] hover:text-[#5B2333]'
                }`}
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>{t.modeSingleUnit}</span>
              </button>
              <button
                id="tab-all-units-mode"
                role="tab"
                aria-selected={viewMode === 'all'}
                onClick={() => setViewMode('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  viewMode === 'all'
                    ? 'bg-[#5B2333] text-white shadow-xs'
                    : 'text-[#6B5B52] hover:text-[#5B2333]'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>{t.modeAllUnits}</span>
              </button>
            </div>
          </div>

          {/* ─── UNIVERSAL INPUT & DROPDOWN ROW ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* LEFT: Standardized Numeric Input + Input Unit Dropdown */}
            <div className="lg:col-span-5 bg-[#F7F3E8] p-4 rounded-xl border-2 border-[#B5651D] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#5B2333]">
                <span>{t.inputValueLabel}</span>
                <span className="text-[#8C3F0D] font-mono text-[11px]">{t.inputUnitLabel}</span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="converter-main-input-value"
                  type="number"
                  min="0"
                  step="any"
                  value={isNaN(inputValue) ? '' : inputValue}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setInputValue(isNaN(val) ? 0 : val);
                  }}
                  className="w-1/2 h-11 px-3 rounded-lg bg-white border border-[#B5651D]/60 focus:ring-2 focus:ring-[#C9A227] font-mono font-bold text-lg text-[#5B2333] outline-none"
                  placeholder="0"
                />

                <select
                  id="converter-main-input-unit"
                  value={inputUnitId}
                  onChange={(e) => setInputUnitId(e.target.value)}
                  className="w-1/2 h-11 px-2.5 rounded-lg bg-white border border-[#B5651D]/60 focus:ring-2 focus:ring-[#C9A227] text-xs sm:text-sm font-bold text-[#5B2333] outline-none cursor-pointer"
                >
                  <optgroup label={t.filterModernUnits}>
                    {modernOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        📏 {t.modernUnits?.[opt.id] || opt.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={t.filterAncientUnits}>
                    {ancientOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        🏛️ {opt.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>

            {/* MIDDLE: Swap Units Button / All Units Indicator */}
            <div className="lg:col-span-2 flex justify-center items-center">
              {viewMode === 'single' ? (
                <button
                  id="swap-units-btn"
                  onClick={handleSwapUnits}
                  title={t.swapUnits}
                  className="w-10 h-10 rounded-full bg-[#5B2333] hover:bg-[#7A3345] text-[#C9A227] flex items-center justify-center border-2 border-[#C9A227] shadow-xs cursor-pointer hover:scale-105 transition-all"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F3E8] border border-[#C9A227]/40 text-xs font-bold text-[#5B2333]">
                  <Sparkles className="w-3.5 h-3.5 text-[#B5651D]" />
                  <span>&rarr; {t.modeAllUnits}</span>
                </div>
              )}
            </div>

            {/* RIGHT: Target Unit & Converted Result (in 1-to-1 mode) OR Summary Pill (in All mode) */}
            <div className="lg:col-span-5 bg-[#F7F3E8] p-4 rounded-xl border-2 border-[#C9A227] space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#5B2333]">
                <span>{viewMode === 'single' ? t.convertedResultLabel : t.modeAllUnits}</span>
                <span className="text-[#8C3F0D] font-mono text-[11px]">
                  {viewMode === 'single' ? t.targetUnitLabel : `${allUnitOptions.length} ${t.totalUnitsLabel || 'units'}`}
                </span>
              </div>

              {viewMode === 'single' ? (
                <div className="flex items-center gap-2">
                  {/* Converted result readout */}
                  <div className="w-1/2 h-11 px-3 rounded-lg bg-white border border-[#C9A227] flex items-center justify-between overflow-hidden">
                    <span className="font-mono font-bold text-lg text-[#B5651D] truncate">
                      {formatExactNumber(targetConvertedValue)}
                    </span>
                    <button
                      id="copy-1to1-result-btn"
                      onClick={handleCopyResult}
                      title={t.copyValue}
                      className="p-1 hover:bg-[#F7F3E8] rounded text-[#8C3F0D] cursor-pointer shrink-0 ml-1"
                    >
                      {copiedToast ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Target Unit Dropdown */}
                  <select
                    id="converter-target-unit-select"
                    value={targetUnitId}
                    onChange={(e) => setTargetUnitId(e.target.value)}
                    className="w-1/2 h-11 px-2.5 rounded-lg bg-white border border-[#C9A227] focus:ring-2 focus:ring-[#B5651D] text-xs sm:text-sm font-bold text-[#5B2333] outline-none cursor-pointer"
                  >
                    <optgroup label={t.filterAncientUnits}>
                      {ancientOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          🏛️ {opt.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t.filterModernUnits}>
                      {modernOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          📏 {t.modernUnits?.[opt.id] || opt.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              ) : (
                <div className="h-11 px-3 rounded-lg bg-white border border-[#C9A227] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5B2333] truncate">
                    {t.displayingConvertedAcross || 'Converting'}: <strong>{inputValue} {activeInputUnit?.name}</strong>
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#C9A227] text-[#5B2333] font-bold">
                    {t.statusActive || 'Active'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Presets */}
          {presets.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#555555]">
              <span className="font-bold text-[#5B2333]">{t.presetsLabel || 'Presets:'}</span>
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  id={`preset-btn-${idx}`}
                  onClick={() => {
                    setInputUnitId(preset.inUnit);
                    setTargetUnitId(preset.outUnit);
                    setInputValue(preset.val);
                    setSelectedSpotlightUnit(null);
                  }}
                  className="px-2.5 py-1 rounded-md bg-[#F7F3E8] hover:bg-[#E4DFC8] text-[#5B2333] text-xs font-semibold border border-[#C9A227]/50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          {/* 1-to-1 Live Relationship & Formula Card */}
          {viewMode === 'single' && activeInputUnit && activeTargetUnit && (
            <div className="p-3.5 rounded-xl bg-white border border-[#E2D7C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#5B2333] min-w-0">
                <Info className="w-4 h-4 text-[#B5651D] shrink-0" />
                <span className="truncate">
                  <strong>{t.conversionFormulaLabel || 'Conversion Formula:'}</strong> 1 {activeInputUnit.symbol} = {formatExactNumber(activeInputUnit.baseInSI / activeTargetUnit.baseInSI)} {activeTargetUnit.symbol}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono font-bold text-[#B5651D] bg-[#F7F3E8] px-2 py-1 rounded border border-[#C9A227]/30">
                  {inputValue} {activeInputUnit.symbol} = {formatExactNumber(targetConvertedValue)} {activeTargetUnit.symbol}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── MAIN CONTENT VIEW (ALL UNITS vs SINGLE SPOTLIGHT vs UNIT CARDS) ─── */}
      {viewMode === 'all' ? (
        <AllUnitsView
          category={activeCategory}
          inputValue={inputValue}
          inputUnit={activeInputUnit}
          totalBaseSI={totalBaseSI}
          onSelectSpotlightUnit={(u) => setSelectedSpotlightUnit(u)}
        />
      ) : selectedSpotlightUnit ? (
        <SingleUnitSpotlight
          unit={selectedSpotlightUnit}
          inputValue={inputValue}
          inputUnitName={activeInputUnit?.name || ''}
          convertedValue={selectedSpotlightUnit.baseInSI > 0 ? totalBaseSI / selectedSpotlightUnit.baseInSI : 0}
          showExactNumbers={true}
          onBackToAll={() => setSelectedSpotlightUnit(null)}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div>
              <span className="font-serif font-bold text-xl text-[#5B2333]">
                {t.allUnitsTitle} ({currentCategoryMeta.shortLabel || currentCategoryMeta.title})
              </span>
              <p className="text-xs text-[#6B5B52]">
                {t.allUnitsSubtitle} &bull; {t.inspectUnitHelp || 'Click any unit to inspect historical literature & precision formulas'}
              </p>
            </div>

            <button
              id="switch-to-all-units-btn"
              onClick={() => setViewMode('all')}
              className="text-xs font-bold text-[#B5651D] hover:text-[#5B2333] flex items-center gap-1 self-start sm:self-auto cursor-pointer"
            >
              <span>{t.showAllUnitsBtn} ({allUnitOptions.length})</span>
              <Layers className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Grouped rendering for Area if applicable */}
          {activeCategory === 'area' ? (
            <div className="space-y-6">
              {/* Standardized Area Group */}
              <div className="space-y-3">
                <div className="px-1 text-xs font-bold uppercase tracking-wider text-[#5B2333]">
                  {t.standardizedGroupTitle || 'Standardized National Units'}
                </div>
                <div className="space-y-2.5">
                  {categoryUnits
                    .filter((u) => u.group === 'standardized')
                    .map((unit) => {
                      const converted = unit.baseInSI > 0 ? totalBaseSI / unit.baseInSI : 0;
                      return (
                        <UnitRowCard
                          key={unit.id}
                          unit={unit}
                          convertedValue={converted}
                          isSelected={targetUnitId === unit.id || inputUnitId === unit.id}
                          onSelect={(u) => setSelectedSpotlightUnit(u)}
                          showExactNumbers={true}
                        />
                      );
                    })}
                </div>
              </div>

              {/* State Varies Group */}
              <div className="space-y-3 pt-2">
                <div className="px-1 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B5651D]">
                    {t.stateVariesGroupTitle || 'State-Varying Historical Units (Bighas)'}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {categoryUnits
                    .filter((u) => u.group === 'state_varies')
                    .map((unit) => {
                      const converted = unit.baseInSI > 0 ? totalBaseSI / unit.baseInSI : 0;
                      return (
                        <UnitRowCard
                          key={unit.id}
                          unit={unit}
                          convertedValue={converted}
                          isSelected={targetUnitId === unit.id || inputUnitId === unit.id}
                          onSelect={(u) => setSelectedSpotlightUnit(u)}
                          showExactNumbers={true}
                        />
                      );
                    })}
                </div>
              </div>
            </div>
          ) : (
            /* Standard Unit Rows for other categories */
            <div className="space-y-2.5">
              {categoryUnits.map((unit) => {
                const converted = unit.baseInSI > 0 ? totalBaseSI / unit.baseInSI : 0;
                return (
                  <UnitRowCard
                    key={unit.id}
                    unit={unit}
                    convertedValue={converted}
                    isSelected={targetUnitId === unit.id || inputUnitId === unit.id}
                    onSelect={(u) => setSelectedSpotlightUnit(u)}
                    showExactNumbers={true}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Category-Specific Visualizers */}
      {activeCategory === 'area' && (
        <div className="pt-4">
          <StateBighaVisualizer />
        </div>
      )}

      {activeCategory === 'time' && (
        <div className="pt-4">
          <TimeLadderVisualizer />
        </div>
      )}

      {activeCategory === 'numbers' && (
        <div className="pt-4">
          <NumberScaleVisualizer />
        </div>
      )}
    </div>
  );
};
