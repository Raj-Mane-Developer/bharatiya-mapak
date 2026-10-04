export type CategoryId = 'length' | 'area' | 'weight' | 'volume' | 'time' | 'numbers';

export type PageView = 'converter' | 'instruments' | 'modern-tools';

export interface CategoryDefinition {
  id: CategoryId;
  title: string;
  sanskritTitle: string;
  devanagari: string;
  badge?: string;
  shortLabel?: string;
  tagline: string;
  baseMetricUnit: string;
  defaultInputValue: number;
  defaultInputUnitId: string;
  kidHook: string;
}

export interface UnitDefinition {
  id: string;
  name: string;
  sanskritName: string;
  devanagari: string;
  category: CategoryId;
  plainExplanation: string; // Plain English one-line explanation first
  everydayComparison: string; // e.g. "a finger's width", "a cricket pitch"
  comparisonIconName: string; // key for lucide icon or visual marker
  baseInSI: number; // Conversion factor to base SI unit (meters, sq ft, kg, liters, seconds, or pure numbers)
  baseUnitSymbol: string; // e.g. "m", "sq ft", "kg", "L", "s", "x"
  formulaDisplay: string; // e.g. "12 Angula = 1 Vitasti"
  teacherPrecision: string; // Verified precision notes
  historicalSource: string; // e.g. "Arthashastra 2.20", "Surya Siddhanta"
  funFact?: string;
  isAncient: boolean;
  group?: string; // e.g., 'standardized' | 'state_varies' for area
  state?: string; // For Bigha state variations
}

export interface InputUnitOption {
  id: string;
  name: string;
  symbol: string;
  category: CategoryId;
  baseInSI: number;
  isAncient: boolean;
}

export interface InstrumentDefinition {
  id: string;
  name: string;
  sanskritName: string;
  devanagari: string;
  simpleEnglish: string;
  category: 'Time' | 'Weight' | 'Length & Land' | 'Astronomy & Angles' | 'Volume';
  plainExplanation: string; // 1-2 sentence plain-English explanation
  howItWorks: string;
  physicalPrinciple: string;
  eraAndText: string;
  modernEquivalent: string;
  accuracyNote: string;
  diagramType: 'ghatika' | 'shanku' | 'tarazu' | 'dhanusha' | 'rajju' | 'nalika' | 'kudava' | 'chakra' | 'yasti' | 'samrat' | 'ram' | 'jaiprakash' | 'digamsa' | 'nadivalaya' | 'kapala' | 'rashivalaya' | 'krantivritta' | 'sasthamsa' | 'unnathamsa' | 'dakshinottara' | 'yantraraj';
}

export interface QuizQuestion {
  id: number;
  question: string;
  plainHint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFact: string;
}
