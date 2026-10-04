export type Language = 'en' | 'hi' | 'mr';

export interface CategoryTranslation {
  title: string;
  badge: string;
  shortLabel: string;
  tagline: string;
  kidHook: string;
  baseMetricUnit: string;
}

export interface UnitTranslation {
  plainExplanation: string;
  everydayComparison: string;
  formulaDisplay: string;
  teacherPrecision: string;
  historicalSource: string;
  funFact?: string;
  stateName?: string;
}

export interface InstrumentTranslation {
  simpleEnglish: string;
  plainExplanation: string;
  howItWorks: string;
  physicalPrinciple: string;
  eraAndText: string;
  modernEquivalent: string;
}

export interface ModernUnitTranslation {
  name: string;
}

export interface StateBighaTranslation {
  state: string;
  fractionOfAcre: string;
  comparison: string;
  historicalRod: string;
}

export interface TimeRungTranslation {
  durationPlain: string;
  everydayComparison: string;
  multiplier: string;
  funDetail: string;
}

export interface NumberScaleTranslation {
  modernEnglish: string;
  dailyLifeHook: string;
}

export interface Translations {
  // Navigation & Header
  appTitle: string;
  appSubtitle: string;
  tagPhysicsLab: string;
  navConverter: string;
  navInstruments: string;
  navSources: string;
  langEn: string;
  langHi: string;
  langMr: string;

  // Converter UI
  converterTitle: string;
  converterSubtitle: string;
  labelModernUnit: string;
  labelAncientUnit: string;
  modernAmount: string;
  ancientAmount: string;
  selectModernPlaceholder: string;
  selectAncientPlaceholder: string;
  bidirectionalNotice: string;
  activeCategoryUnits: string;
  allUnitsTitle: string;
  allUnitsSubtitle: string;
  showExactNumbersNotice: string;
  customUnitNote: string;
  stateStandardBadge: string;
  verifiedSourceRef: string;
  metrologyNoteLabel: string;
  yourInputEquals: string;
  pictureDailyLife: string;
  showAllUnitsBtn: string;
  focusViewTag: string;
  plainExplainerTag: string;
  ancientSourceTag: string;
  physicsMetrologyTag: string;

  // Converter View Modes & Inputs
  modeSingleUnit: string;
  modeAllUnits: string;
  allUnitsTableTitle: string;
  filterAllUnits: string;
  filterAncientUnits: string;
  filterModernUnits: string;
  copiedToast: string;
  copyValue: string;
  unitTypeTagAncient: string;
  unitTypeTagModern: string;
  inputValueLabel: string;
  inputUnitLabel: string;
  targetUnitLabel: string;
  convertedResultLabel: string;

  // Extra converter UI strings
  totalUnitsLabel?: string;
  swapUnits?: string;
  searchPlaceholder?: string;
  standardizedGroupTitle?: string;
  stateVariesGroupTitle?: string;
  inspectUnitHelp?: string;
  statusActive?: string;
  presetsLabel?: string;
  conversionFormulaLabel?: string;
  modernStandardDesc?: string;
  displayingConvertedAcross?: string;
  presetLabels?: Record<string, string>;
  instrumentCategories?: Record<string, string>;

  // Categories
  categories: {
    length: CategoryTranslation;
    area: CategoryTranslation;
    weight: CategoryTranslation;
    volume: CategoryTranslation;
    time: CategoryTranslation;
    numbers: CategoryTranslation;
  };

  // Units
  units: Record<string, UnitTranslation>;

  // Modern unit names
  modernUnits: Record<string, string>;

  // Instruments Page
  instrumentsPageTitle: string;
  instrumentsPageSubtitle: string;
  instrumentsHeroTag: string;
  instrumentsLabTag: string;
  filterAll: string;
  filterTime: string;
  filterWeight: string;
  filterLengthLand: string;
  filterVolume: string;
  filterAstronomy: string;
  interactivePhysicsLab: string;
  scientificBlueprint: string;
  showBlueprintBtn: string;
  launchInteractiveBtn: string;
  howItWorksLabel: string;
  physicsPrincipleLabel: string;
  modernEquivalentLabel: string;
  schematicDiagramLabel: string;

  // Interactive Instruments Simulator UI Strings
  sim: {
    // General
    reset: string;
    speed: string;

    // Shanku (Gnomon)
    shanku: {
      east: string;
      west: string;
      north: string;
      south: string;
      solarAltitude: string;
      dragTimeOfDay: string;
      shadow: string;
      angulas: string;
      morning: string;
      solarNoon: string;
      afternoon: string;
      formula: string;
    };

    // Chakra (Circle)
    chakra: {
      angleBhagaKala: string;
      rotatePattika: string;
      zenithDistance: string;
      equinox: string;
      summerSolstice: string;
      winterSolstice: string;
      polarNorth: string;
      degreeSub: string;
    };

    // Nalika (Tube)
    nalika: {
      plumbLine: string;
      altitudeAngle: string;
      tiltTube: string;
      elevation: string;
      zenithAngle: string;
      horizon: string;
      poleStar: string;
      orion: string;
      overheadZenith: string;
      physicsSub: string;
    };

    // Dhanusha (Staff)
    dhanusha: {
      fingerPalmSpan: string;
      forearm: string;
      yardGaz: string;
      humanBodyHeight: string;
      metricEquivalent: string;
      slideAlongStaff: string;
      vitastiPreset: string;
      hastaPreset: string;
      gazPreset: string;
      dandaPreset: string;
      hierarchyFormula: string;
    };

    // Rajju (Rope)
    rajju: {
      base: string;
      knots: string;
      altitude: string;
      hypotenuse: string;
      totalKnotsInRope: string;
      selectTriple: string;
      sulbaTheorem: string;
      surveyorNote: string;
    };

    // Tarazu / Tula (Beam Balance)
    tarazu: {
      torqueEquilibrium: string;
      balanced: string;
      rightHeavy: string;
      leftHeavy: string;
      leftPanWeights: string;
      rightPanItems: string;
      clear: string;
      principleOfMoments: string;
      resetBalance: string;
    };

    // Yasti (Staff)
    yasti: {
      targetHeight: string;
      distanceToTarget: string;
      crossPieceHeight: string;
      similarTriangles: string;
    };

    // Ghatika (Water Clock)
    ghatika: {
      liveWaterClock: string;
      sunkOneGhatika: string;
      fillingSinking: string;
      bowlFloating: string;
      pauseClock: string;
      startClock: string;
      drainSpeed: string;
      physicsSub: string;
    };

    // Kudava (Volume Vessels)
    kudava: {
      volumetricHierarchy: string;
      liters: string;
      selectKudavaPortions: string;
      binaryRatio: string;
    };
  };

  // Instrument definitions
  instruments: Record<string, InstrumentTranslation>;

  // State Bigha Visualizer
  bighaVisualizer: {
    title: string;
    subtitle: string;
    noticeBadge: string;
    ahaTitle: string;
    ahaText: string;
    bighaInState?: string;
    relativeAreaLabel?: string;
    percentOfMaxLabel?: string;
    everydayScaleLabel?: string;
    historicalRodLabel?: string;
    states: StateBighaTranslation[];
  };

  // Time Ladder Visualizer
  timeLadderVisualizer: {
    title: string;
    subtitle: string;
    waterClockTag: string;
    waterClockTitle: string;
    waterClockDesc: string;
    waterClockWhyDiffersTitle: string;
    waterClockWhyDiffersText: string;
    clickToInspect: string;
    siEquivalent: string;
    everydayIntuitionLabel?: string;
    historicalDetailLabel?: string;
    rungs: TimeRungTranslation[];
  };

  // Number Scale Visualizer
  numberScaleVisualizer: {
    title: string;
    subtitle: string;
    livingTraditionTitle: string;
    livingTraditionText: string;
    usedTodayBadge: string;
    indianNotationLabel: string;
    modernEnglishLabel?: string;
    dailyContextLabel?: string;
    items: NumberScaleTranslation[];
  };

  // Quiz Modal (Optional)
  quiz?: {
    title: string;
    subtitle: string;
    questionOf: string;
    score: string;
    hint: string;
    correct: string;
    goodTry: string;
    funFact: string;
    nextQuestion: string;
    seeFinalScore: string;
    quizComplete: string;
    youScored: string;
    outOf: string;
    perfectScoreMsg: string;
    greatJobMsg: string;
    nicePracticeMsg: string;
    tryAgain: string;
    backToExplorer: string;
  };

  // Sources Modal
  sourcesModal: {
    title: string;
    subtitle: string;
    kidHookTitle: string;
    kidHookText: string;
    source1Title: string;
    source1Tag: string;
    source1Text: string;
    source2Title: string;
    source2Tag: string;
    source2Text: string;
    source3Title: string;
    source3Tag: string;
    source3Text: string;
    source4Title: string;
    source4Tag: string;
    source4Text: string;
    source5Title: string;
    source5Tag: string;
    source5Text: string;
    footerText: string;
    closeBtn: string;
  };

  // Footer
  footer: {
    description: string;
    categoriesHeader: string;
    referencesHeader: string;
    historicalSourcesLink: string;
    yantrasLink: string;
    bottomClassProject: string;
    bottomCredits: string;
  };
}
