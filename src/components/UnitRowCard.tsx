import React from 'react';
import { UnitDefinition } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  Hand, 
  Maximize2, 
  Ruler, 
  Footprints, 
  MoveVertical, 
  Volume2, 
  Navigation, 
  Sparkles, 
  CircleDot, 
  Coins, 
  Egg, 
  Scale, 
  Package, 
  Coffee, 
  CupSoda, 
  Milk, 
  Home, 
  Trophy, 
  Grid, 
  MapPin, 
  Eye, 
  Wind, 
  Music, 
  Hourglass, 
  Clock, 
  Sun, 
  Moon, 
  Calendar, 
  CloudRain, 
  RotateCw, 
  Infinity as InfinityIcon, 
  Check, 
  Hash, 
  Award, 
  Users, 
  UsersRound, 
  Sparkle, 
  Building, 
  Flame, 
  Globe,
  ChevronRight,
  Info
} from 'lucide-react';

interface UnitRowCardProps {
  unit: UnitDefinition;
  convertedValue: number;
  isSelected: boolean;
  onSelect: (unit: UnitDefinition) => void;
  showExactNumbers?: boolean;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Hand: <Hand className="w-4 h-4" />,
  Maximize2: <Maximize2 className="w-4 h-4" />,
  Ruler: <Ruler className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  MoveVertical: <MoveVertical className="w-4 h-4" />,
  Volume2: <Volume2 className="w-4 h-4" />,
  Navigation: <Navigation className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  CircleDot: <CircleDot className="w-4 h-4" />,
  Coins: <Coins className="w-4 h-4" />,
  Egg: <Egg className="w-4 h-4" />,
  Scale: <Scale className="w-4 h-4" />,
  Package: <Package className="w-4 h-4" />,
  Coffee: <Coffee className="w-4 h-4" />,
  CupSoda: <CupSoda className="w-4 h-4" />,
  Milk: <Milk className="w-4 h-4" />,
  Bucket: <Milk className="w-4 h-4" />,
  Home: <Home className="w-4 h-4" />,
  Trophy: <Trophy className="w-4 h-4" />,
  Grid: <Grid className="w-4 h-4" />,
  MapPin: <MapPin className="w-4 h-4" />,
  Eye: <Eye className="w-4 h-4" />,
  Wind: <Wind className="w-4 h-4" />,
  Music: <Music className="w-4 h-4" />,
  Hourglass: <Hourglass className="w-4 h-4" />,
  Clock: <Clock className="w-4 h-4" />,
  Sun: <Sun className="w-4 h-4" />,
  Moon: <Moon className="w-4 h-4" />,
  Calendar: <Calendar className="w-4 h-4" />,
  CloudRain: <CloudRain className="w-4 h-4" />,
  RotateCw: <RotateCw className="w-4 h-4" />,
  Infinity: <InfinityIcon className="w-4 h-4" />,
  Check: <Check className="w-4 h-4" />,
  Hash: <Hash className="w-4 h-4" />,
  Award: <Award className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />,
  UsersRound: <UsersRound className="w-4 h-4" />,
  Sparkle: <Sparkle className="w-4 h-4" />,
  Building: <Building className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
};

export const UnitRowCard: React.FC<UnitRowCardProps> = ({
  unit,
  convertedValue,
  isSelected,
  onSelect,
}) => {
  const { t, getLocalizedUnit } = useLanguage();
  const localizedUnit = getLocalizedUnit(unit);

  const formatExactNumber = (val: number): string => {
    if (val === 0) return '0';
    if (val >= 10000000) return val.toExponential(4);
    if (val >= 100) return val.toLocaleString('en-IN', { maximumFractionDigits: 4 });
    if (val >= 1) return val.toFixed(4);
    if (val >= 0.0001) return val.toFixed(6);
    return val.toExponential(4);
  };

  return (
    <div
      id={`unit-row-${localizedUnit.id}`}
      onClick={() => onSelect(localizedUnit)}
      className={`group relative p-4 rounded-lg border-l-4 transition-all duration-200 cursor-pointer shadow-xs ${
        isSelected
          ? 'bg-white border-[#5B2333] border-y border-r border-t-[#B5651D]/40 border-b-[#B5651D]/40 border-r-[#B5651D]/40 ring-2 ring-[#C9A227]/50 shadow-md'
          : 'bg-white hover:bg-[#FCFAF2] border-l-[#C9A227] border-y border-r border-[#E2D7C3] hover:border-l-[#B5651D] hover:shadow-sm'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left Column: Plain explanation FIRST + Sanskrit label */}
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="p-2.5 rounded-lg bg-[#F7F3E8] text-[#B5651D] border border-[#C9A227]/30 shrink-0 mt-0.5 group-hover:bg-[#B5651D] group-hover:text-white transition-colors">
            {ICON_MAP[localizedUnit.comparisonIconName] || <Ruler className="w-4 h-4" />}
          </div>

          <div className="min-w-0">
            {/* 1. Plain one-line explanation FIRST */}
            <p className="text-sm sm:text-base font-semibold text-[#333333] leading-snug">
              {localizedUnit.plainExplanation}
            </p>

            {/* 2. Everyday comparison + Sanskrit name */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-[#6B5B52]">
              <span className="font-serif font-bold text-[#5B2333] text-base">
                {localizedUnit.name}
              </span>
              <span className="text-[11px] px-1.5 py-0.2 rounded bg-[#F7F3E8] text-[#B5651D] border border-[#B5651D]/20 font-bold uppercase tracking-wider">
                {localizedUnit.devanagari}
              </span>
              <span className="text-[#C9A227] font-bold">&bull;</span>
              <span className="truncate text-[#555555]">
                {localizedUnit.everydayComparison}
              </span>
            </div>

            {/* If state variation exists (e.g. Bigha) */}
            {localizedUnit.state && (
              <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-bold bg-[#C9A227]/20 text-[#5B2333] rounded border border-[#C9A227]/40">
                {t.stateStandardBadge}: {localizedUnit.state}
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Converted Value + Exact Numbers */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2D7C3]/60">
          <div className="text-left sm:text-right">
            {/* Primary Converted Value */}
            <div className="flex items-baseline sm:justify-end gap-1.5">
              <span className="font-mono font-bold text-xl sm:text-2xl text-[#B5651D]">
                {formatExactNumber(convertedValue)}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5B2333]">
                {localizedUnit.name.split(' ')[0]}
              </span>
            </div>

            {/* Exact formula display */}
            <div className="text-[11px] font-mono text-[#5B2333] font-semibold mt-0.5">
              {localizedUnit.formulaDisplay}
            </div>
          </div>

          <div className="p-1.5 rounded-md bg-[#F7F3E8] text-[#B5651D] group-hover:bg-[#B5651D] group-hover:text-white transition-all">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Historical Reference Note */}
      <div className="mt-3 pt-2.5 border-t border-[#E2D7C3] text-xs text-[#555555] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[#5B2333]">
          <Info className="w-3.5 h-3.5 text-[#B5651D] shrink-0" />
          <span><strong>{t.metrologyNoteLabel}:</strong> {localizedUnit.teacherPrecision}</span>
        </div>
        <span className="text-[10px] text-[#8C3F0D] bg-[#F7F3E8] px-2 py-0.5 rounded border border-[#C9A227]/40 font-mono font-bold">
          {t.verifiedSourceRef}: {localizedUnit.historicalSource}
        </span>
      </div>
    </div>
  );
};
