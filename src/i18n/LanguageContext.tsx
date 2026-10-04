import React, { createContext, useContext, useState } from 'react';
import { Language, Translations } from './types';
import { translations } from './translations';
import { CategoryDefinition, UnitDefinition, InstrumentDefinition } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  getLocalizedCategory: (cat: CategoryDefinition) => CategoryDefinition;
  getLocalizedUnit: (unit: UnitDefinition) => UnitDefinition;
  getLocalizedInstrument: (inst: InstrumentDefinition) => InstrumentDefinition;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bharatiya_mapak_lang') as Language;
      if (saved === 'en' || saved === 'hi' || saved === 'mr') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('bharatiya_mapak_lang', lang);
    } catch {
      // ignore
    }
  };

  const t = translations[language] || translations.en;

  const getLocalizedCategory = (cat: CategoryDefinition): CategoryDefinition => {
    const catT = t.categories[cat.id];
    if (!catT) return cat;
    return {
      ...cat,
      title: catT.title,
      badge: catT.badge,
      shortLabel: catT.shortLabel,
      tagline: catT.tagline,
      kidHook: catT.kidHook,
      baseMetricUnit: catT.baseMetricUnit,
    };
  };

  const getLocalizedUnit = (unit: UnitDefinition): UnitDefinition => {
    const unitT = t.units[unit.id];
    if (!unitT) return unit;
    return {
      ...unit,
      plainExplanation: unitT.plainExplanation || unit.plainExplanation,
      everydayComparison: unitT.everydayComparison || unit.everydayComparison,
      formulaDisplay: unitT.formulaDisplay || unit.formulaDisplay,
      teacherPrecision: unitT.teacherPrecision || unit.teacherPrecision,
      historicalSource: unitT.historicalSource || unit.historicalSource,
      funFact: unitT.funFact || unit.funFact,
      state: unitT.stateName || unit.state,
    };
  };

  const getLocalizedInstrument = (inst: InstrumentDefinition): InstrumentDefinition => {
    const instT = t.instruments[inst.id];
    if (!instT) return inst;
    return {
      ...inst,
      simpleEnglish: instT.simpleEnglish || inst.simpleEnglish,
      plainExplanation: instT.plainExplanation || inst.plainExplanation,
      howItWorks: instT.howItWorks || inst.howItWorks,
      physicalPrinciple: instT.physicalPrinciple || inst.physicalPrinciple,
      eraAndText: instT.eraAndText || inst.eraAndText,
      modernEquivalent: instT.modernEquivalent || inst.modernEquivalent,
    };
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        getLocalizedCategory,
        getLocalizedUnit,
        getLocalizedInstrument,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
