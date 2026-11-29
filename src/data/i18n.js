const STORAGE_KEY = 'atlas-lang';
const LOCALES = {};

async function loadLocale(lang) {
  if (lang === 'en' || LOCALES[lang]) return LOCALES[lang] || null;
  if (lang === 'fr') {
    LOCALES.fr = (await import('./locales/fr.json')).default;
  } else if (lang === 'ar') {
    LOCALES.ar = (await import('./locales/ar.json')).default;
  }
  return LOCALES[lang] || null;
}

export const UI_STRINGS = {
  en: {
    atlasKicker: 'Atlas Historique · Paris, Versailles & France (1789–1792)',
    atlasTitle: 'The French Revolution',
    franceView: 'France View',
    parisView: 'Paris View',
    quartiers1789: '1789 Quartiers',
    cassini1750s: 'Cassini 1750s',
    sources: 'Sources',
    guide: 'Guide',
    tabExplore: 'I. Explore',
    tabCity: 'II. Sites & Institutions',
    tabIdeas: 'III. Ideas',
    tabJourney: 'IV. Journey',
    openDossier: '← Open Dossier',
    hideFolio: 'Hide Folio →',
    readDossier: 'Read Dossier →',
    legendActive: 'Active landmark',
    legendSite: 'Atlas site',
    legendDocRoute: 'Documented route',
    legendEstRoute: 'Estimated route',
    searchPlaceholder: 'Search people, places, ideas, events…',
    yearAll: 'All',
    scrollKicker: '1789 — 1792 · HISTORICAL ATLAS & CINEMA DOCUMENTARY',
    scrollTitle: 'The French Revolution',
    scrollSubtitle: 'Choose a revolutionary act to enter the map, or launch the documentary',
    act1Num: 'ACT I · 1789',
    act1Title: 'Collapse of the Ancien Régime',
    act2Num: 'ACT II · 1790',
    act2Title: 'Reorganizing France',
    act3Num: 'ACT III · 1791',
    act3Title: 'Constitutional Monarchy in Crisis',
    act4Num: 'ACT IV · 1792',
    act4Title: 'War & Birth of the Republic',
    enterMap: 'Enter Map →',
    watchDocumentary: '▶ Watch Documentary',
    sitesInstitutions: 'Sites & Institutions',
    sourcesTitle: 'Historical Sources & Epistemic Standards',
    guideTitle: 'How to Read This Atlas',
    closeBtn: 'Close',
    bastille3dTitle: 'Bastille Fortress — Architectural Reconstruction',
    backTo: '← Back to',
    biographicalFolio: 'Biographical Folio',
    ideasWritingsRels: 'Ideas, Writings & Relationships',
    ideasLabel: 'Ideas:',
    keyWritingsLabel: 'Key Writings:',
    contextLabel: 'Context:',
    documentedLocations: 'Documented Locations',
    primaryHistoricalSources: 'Primary & Historical Sources',
    cartographicPlate: 'Cartographic Plate',
    scaleLabel: 'Scale',
    precisionLabel: 'Precision',
    districtLabel: 'District',
    scaleNational: 'National France',
    scaleVersailles: 'Versailles',
    scaleParis: 'Paris',
    precisionCityCenter: 'City center',
    precisionExact: 'Exact site',
    keyEvents: 'Key Events',
    deepContextArchival: 'Deep Context & Archival Sources',
    peopleDocumentedHere: 'People Documented Here',
    collectiveCrowd: 'Collective crowd action (unnamed citizens)',
    turningPoint: 'Turning Point',
    politicalClimate: 'Political climate:',
    competingPerspectives: 'Competing Perspectives & Tensions',
    deepContextPrimary: 'Deep Context & Primary Sources',
    activeLocations: 'Active Locations',
    directParticipants: 'Direct Participants',
    associatedFigures: 'Associated Figures',
    collectiveMobilization: 'Collective / regional mobilization (no single named leader at site)',
    urbanSnapshot: 'Urban Snapshot · Paris, 1789',
    revolutionaryInstitutions: 'Revolutionary Institutions & Bodies',
    filterByCategory: 'Filter Locations by Category',
    siteSingular: 'site',
    sitePlural: 'sites',
    themeAll: 'All Sites',
    themePress: 'Press & Cafés',
    themeMarkets: 'Bread & Markets',
    themePower: 'Royal & Citizen Power',
    politicalThought: 'Political Thought & Debates · 1789–1792',
    ideasMovements: 'Ideas & Movements',
    ideasIntro: 'Select an idea to trace its supporters, opponents, events, and geography across 1789–1792.',
    proponents: 'Proponents',
    opponents: 'Opponents / Critics',
    keyProponents: 'Key Proponents',
    eventsIdeaPlayedOut: 'Events Where This Idea Played Out',
    locationsLinkedEvents: 'Locations Linked to These Events',
    supportingSources: 'Supporting Sources',
    documentaryRoute: 'Documentary Route',
    play: '▶ Play',
    pause: '⏸ Pause',
    recenter: 'Re-center',
    manualPacing: 'Manual pacing',
    readWord: 'read',
    readingTime: 'Reading time:',
    autoPausesScroll: '(auto-pauses on scroll)',
    stopLabel: 'Stop',
    ofWord: 'of',
    locationPrefix: 'Location:',
    eventPrefix: 'Event:',
    routePrefix: 'Route:',
    whyItMattered: 'Why It Mattered',
    competingContext: 'Competing Perspectives & Deep Context',
    competingViewsLabel: 'Competing Views:',
    sourcePrefix: 'Source:',
    figuresAtStop: 'Figures at This Stop',
    pauseInspect: 'Pause & Inspect',
    prevStop: '← Previous',
    nextStop: 'Next Stop →',
    evidenceDocumented: 'Documented Fact',
    evidenceCorroborated: 'Corroborated Claim',
    evidenceEstimate: 'Historical Estimate',
    evidenceDisputed: 'Disputed / Attributed',
    evidenceUnknown: 'Uncertain / Archival Gap',
    docTitle: 'The French Revolution — Historical Atlas (1789–1792)',
    sourcesIntro: 'Every claim, route, and attribution in this atlas is classified using a five-tier evidence standard:',
    sourcesTier1Desc: 'Directly attested in contemporary primary archival records.',
    sourcesTier2Desc: 'Supported by multiple independent eyewitnesses with minor variations.',
    sourcesTier3Desc: 'Approximate counts, timings, or routes reconstructed from surviving records.',
    sourcesTier4Desc: 'Accounts, quotes, motives, or portrait attributions where sources disagree.',
    sourcesTier5Desc: 'Unverified details or gaps explicitly left open rather than invented.',
    sourcesRegistryNote: 'All 56 registered primary and scholarly works are stored in src/data/model/sources.json and cross-checked on every build.',
    bastilleKicker: 'Interactive 3D Architectural Reconstruction',
    bastilleHint: 'Drag to orbit · Scroll to zoom · Click numbered pins to inspect.',
    bastilleAutoRotate: 'Auto-Rotate',
    bastilleResetView: 'Reset View',
    bastilleHotspotMeta: 'Hotspot',
    bastilleHotspotTip: 'Tip: Drag the model to inspect all 8 towers, or click another numbered pin.',
    bastilleLoading: 'Loading 3D fortress model…',
    bastilleError: '3D WebGL view could not be initialized in this browser context. All architectural details remain accessible in the dossier.',
    kindFigure: 'Figure',
    kindLocation: 'Location',
    kindEvent: 'Historical Event',
    kindIdea: 'Idea',
    kindInstitution: 'Institution',
    kindJourney: 'Journey',
    noSearchMatches: 'No matching records (1789–1792)',
    readingPause: 'Reading pause:',
    remainingSec: 's remaining (scrolls auto-pause)',
    movingAlongRoute: 'Moving along route…',
    actChapterKicker: 'Documentary Chapter',
    centralQuestion: 'Central Historical Question',
    coreContradiction: 'Core Tension & Contradiction',
    shiftingGeography: 'Shifting Revolutionary Geography',
    transitionToNext: 'How This Led to the Next Act',
    viewActChapter: 'Act Chapter →',
    precedingEvents: 'Preceded By (Causes & Triggers)',
    consequenceEvents: 'Led To (Consequences)',
    institutionsInvolved: 'Institutions Transformed',
    ideasInDebate: 'Political Ideas at Stake',
    institutionFolio: 'Revolutionary Institution',
    headquartersLabel: 'Headquarters',
    activePeriodLabel: 'Active Period',
    relatedEventsLabel: 'Linked Historical Events',
    bastilleHs1Title: 'Outer Forecourt & Drawbridge',
    bastilleHs1Detail: 'At 3:00 PM on July 14, insurgents cut the chains of the outer drawbridge and surged into the Cour du Gouvernement under heavy musket fire from the towers.',
    bastilleHs2Title: 'Grand Pont-Levis (Main Gate)',
    bastilleHs2Detail: 'Defected Gardes-Françaises hauled cannons up to this gate around 4:30 PM, forcing Governor de Launay to capitulate.',
    bastilleHs3Title: 'Tour de la Liberté',
    bastilleHs3Detail: 'One of the 8 cylindrical towers rising ~24 meters. Only 7 prisoners remained in the Bastille on July 14; the Marquis de Sade had been transferred from this tower ten days earlier.',
    bastilleHs4Title: 'Inner Courtyard & Powder Magazine',
    bastilleHs4Detail: 'Crowds marched from the Invalides seeking the 250 barrels of gunpowder stored inside. De Launay threatened to ignite the magazine before his garrison stopped him.',
    bastilleHs5Title: 'Battlements & Cannons',
    bastilleHs5Detail: 'Twelve-foot-thick limestone walls and mounted cannons dominated the surrounding Faubourg Saint-Antoine workshops. Demolition began stone by stone on July 15, 1789.'
  },
  fr: {
    atlasKicker: 'Atlas Historique · Paris, Versailles & France (1789–1792)',
    atlasTitle: 'La Révolution française',
    franceView: 'Vue France',
    parisView: 'Vue Paris',
    quartiers1789: 'Quartiers 1789',
    cassini1750s: 'Cassini 1750',
    sources: 'Sources',
    guide: 'Guide',
    tabExplore: 'I. Explorer',
    tabCity: 'II. Lieux & Institutions',
    tabIdeas: 'III. Idées',
    tabJourney: 'IV. Parcours',
    openDossier: '← Ouvrir le dossier',
    hideFolio: 'Masquer →',
    readDossier: 'Lire le dossier →',
    legendActive: 'Lieu actif',
    legendSite: 'Site de l’atlas',
    legendDocRoute: 'Itinéraire attesté',
    legendEstRoute: 'Itinéraire estimé',
    searchPlaceholder: 'Rechercher personnes, lieux, idées, événements…',
    yearAll: 'Tout',
    scrollKicker: '1789 — 1792 · ATLAS HISTORIQUE & DOCUMENTAIRE',
    scrollTitle: 'La Révolution française',
    scrollSubtitle: 'Choisissez un acte révolutionnaire pour ouvrir la carte ou lancer le parcours',
    act1Num: 'ACTE I · 1789',
    act1Title: 'Chute de l’Ancien Régime',
    act2Num: 'ACTE II · 1790',
    act2Title: 'Réorganiser la France',
    act3Num: 'ACTE III · 1791',
    act3Title: 'La monarchie en crise',
    act4Num: 'ACTE IV · 1792',
    act4Title: 'Guerre & République',
    enterMap: 'Entrer sur la carte →',
    watchDocumentary: '▶ Voir le documentaire',
    sitesInstitutions: 'Lieux & Institutions',
    sourcesTitle: 'Sources historiques et normes critiques',
    guideTitle: 'Comment lire cet atlas',
    closeBtn: 'Fermer',
    bastille3dTitle: 'Forteresse de la Bastille — Reconstitution',
    backTo: '← Retour à',
    biographicalFolio: 'Notice biographique',
    ideasWritingsRels: 'Idées, écrits et relations',
    ideasLabel: 'Idées :',
    keyWritingsLabel: 'Écrits majeurs :',
    contextLabel: 'Contexte :',
    documentedLocations: 'Lieux attestés',
    primaryHistoricalSources: 'Sources primaires et historiques',
    cartographicPlate: 'Planche cartographique',
    scaleLabel: 'Échelle',
    precisionLabel: 'Précision',
    districtLabel: 'Quartier',
    scaleNational: 'France entière',
    scaleVersailles: 'Versailles',
    scaleParis: 'Paris',
    precisionCityCenter: 'Centre-ville',
    precisionExact: 'Site exact',
    keyEvents: 'Événements clés',
    deepContextArchival: 'Contexte approfondi et archives',
    peopleDocumentedHere: 'Personnalités attestées sur ce lieu',
    collectiveCrowd: 'Action collective (citoyens anonymes)',
    turningPoint: 'Tournant historique',
    politicalClimate: 'Climat politique :',
    competingPerspectives: 'Perspectives et tensions',
    deepContextPrimary: 'Contexte et sources primaires',
    activeLocations: 'Lieux actifs',
    directParticipants: 'Participants directs',
    associatedFigures: 'Figures associées',
    collectiveMobilization: 'Mobilisation collective ou régionale',
    urbanSnapshot: 'Aperçu urbain · Paris, 1789',
    revolutionaryInstitutions: 'Institutions et corps révolutionnaires',
    filterByCategory: 'Filtrer les lieux par catégorie',
    siteSingular: 'site',
    sitePlural: 'sites',
    themeAll: 'Tous les lieux',
    themePress: 'Presse & Cafés',
    themeMarkets: 'Pain & Marchés',
    themePower: 'Pouvoir royal & citoyen',
    politicalThought: 'Pensée politique & débats · 1789–1792',
    ideasMovements: 'Idées & Mouvements',
    ideasIntro: 'Sélectionnez une idée pour suivre ses partisans, ses adversaires et sa géographie entre 1789 et 1792.',
    proponents: 'Partisans',
    opponents: 'Adversaires / Critiques',
    keyProponents: 'Principaux partisans',
    eventsIdeaPlayedOut: 'Événements marquants',
    locationsLinkedEvents: 'Lieux associés',
    supportingSources: 'Sources à l’appui',
    documentaryRoute: 'Itinéraire documentaire',
    play: '▶ Lecture',
    pause: '⏸ Pause',
    recenter: 'Recentrer',
    manualPacing: 'Rythme manuel',
    readWord: 'de lecture',
    readingTime: 'Temps de lecture :',
    autoPausesScroll: '(pause auto au défilement)',
    stopLabel: 'Étape',
    ofWord: 'sur',
    locationPrefix: 'Lieu :',
    eventPrefix: 'Événement :',
    routePrefix: 'Itinéraire :',
    whyItMattered: 'Portée historique',
    competingContext: 'Regards croisés & contexte',
    competingViewsLabel: 'Points de vue :',
    sourcePrefix: 'Source :',
    figuresAtStop: 'Personnalités à cette étape',
    pauseInspect: 'Inspecter',
    prevStop: '← Précédent',
    nextStop: 'Étape suivante →',
    evidenceDocumented: 'Fait attesté',
    evidenceCorroborated: 'Fait corroboré',
    evidenceEstimate: 'Estimation historique',
    evidenceDisputed: 'Fait discuté / attribué',
    evidenceUnknown: 'Incertain / lacune',
    docTitle: 'La Révolution française — Atlas historique (1789–1792)',
    sourcesIntro: 'Chaque affirmation, itinéraire et attribution de cet atlas suit une grille critique à cinq niveaux :',
    sourcesTier1Desc: 'Directement attesté par des archives primaires contemporaines.',
    sourcesTier2Desc: 'Confirmé par plusieurs témoins indépendants avec de légères variantes.',
    sourcesTier3Desc: 'Ordres de grandeur, horaires ou tracés reconstruits à partir des archives.',
    sourcesTier4Desc: 'Récits, citations, motifs ou portraits sur lesquels les sources divergent.',
    sourcesTier5Desc: 'Détails non vérifiés ou lacunes laissées ouvertes plutôt qu’inventées.',
    sourcesRegistryNote: 'Les 56 sources primaires et travaux historiques enregistrés figurent dans src/data/model/sources.json.',
    bastilleKicker: 'Reconstitution architecturale 3D interactive',
    bastilleHint: 'Glissez pour pivoter · Molette pour zoomer · Cliquez sur les repères numérotés.',
    bastilleAutoRotate: 'Rotation auto',
    bastilleResetView: 'Réinitialiser',
    bastilleHotspotMeta: 'Repère',
    bastilleHotspotTip: 'Astuce : faites pivoter la forteresse pour observer les 8 tours ou cliquez sur un autre repère.',
    bastilleLoading: 'Chargement du modèle 3D…',
    bastilleError: 'La vue 3D WebGL n’a pas pu être initialisée dans ce navigateur. Les détails architecturaux restent consultables dans le dossier.',
    kindFigure: 'Figure',
    kindLocation: 'Lieu',
    kindEvent: 'Événement',
    kindIdea: 'Idée',
    kindInstitution: 'Institution',
    kindJourney: 'Parcours',
    noSearchMatches: 'Aucun résultat correspondant (1789–1792)',
    readingPause: 'Pause lecture :',
    remainingSec: 's restantes (pause au défilement)',
    movingAlongRoute: 'Déplacement sur l’itinéraire…',
    actChapterKicker: 'Chapitre documentaire',
    centralQuestion: 'Question historique centrale',
    coreContradiction: 'Tension et contradiction',
    shiftingGeography: 'Géographie en mutation',
    transitionToNext: 'Vers l’acte suivant',
    viewActChapter: 'Chapitre de l’acte →',
    precedingEvents: 'Précédé par (causes)',
    consequenceEvents: 'A mené à (conséquences)',
    institutionsInvolved: 'Institutions impliquées',
    ideasInDebate: 'Idées politiques en jeu',
    institutionFolio: 'Institution révolutionnaire',
    headquartersLabel: 'Siège',
    activePeriodLabel: 'Période d’activité',
    relatedEventsLabel: 'Événements liés',
    bastilleHs1Title: 'Avant-cour et pont-levis avancé',
    bastilleHs1Detail: 'Vers 15 h le 14 juillet, les assaillants coupent les chaînes du premier pont-levis et pénètrent dans la cour du Gouvernement sous les tirs des tours.',
    bastilleHs2Title: 'Grand Pont-Levis (porte principale)',
    bastilleHs2Detail: 'Des Gardes-Françaises ralliés amènent des canons devant cette porte vers 16 h 30, contraignant le gouverneur de Launay à capituler.',
    bastilleHs3Title: 'Tour de la Liberté',
    bastilleHs3Detail: 'L’une des huit tours cylindriques hautes d’environ 24 mètres. Seuls 7 prisonniers restaient à la Bastille le 14 juillet ; le marquis de Sade en avait été transféré dix jours plus tôt.',
    bastilleHs4Title: 'Cour intérieure et poudrière',
    bastilleHs4Detail: 'La foule venue des Invalides cherchait les 250 barils de poudre entreposés. De Launay menaça d’y mettre le feu avant d’en être empêché par sa garnison.',
    bastilleHs5Title: 'Remparts et canons',
    bastilleHs5Detail: 'Des murs de calcaire de près de 4 mètres d’épaisseur et des canons dominaient le faubourg Saint-Antoine. La démolition pierre par pierre commença dès le 15 juillet 1789.'
  },
  ar: {
    atlasKicker: 'الأطلس التاريخي · باريس، فرساي وفرنسا (1789–1792)',
    atlasTitle: 'الثورة الفرنسية',
    franceView: 'خريطة فرنسا',
    parisView: 'خريطة باريس',
    quartiers1789: 'أحياء 1789',
    cassini1750s: 'خريطة كاسيني 1750',
    sources: 'المصادر',
    guide: 'الدليل',
    tabExplore: '١. استكشاف',
    tabCity: '٢. المواقع والمؤسسات',
    tabIdeas: '٣. الأفكار',
    tabJourney: '٤. المسارات',
    openDossier: 'فتح الملف ←',
    hideFolio: '→ إخفاء الملف',
    readDossier: 'قراءة الملف ←',
    legendActive: 'معلم نشط',
    legendSite: 'موقع تاريخي',
    legendDocRoute: 'مسار موثق',
    legendEstRoute: 'مسار تقديري',
    searchPlaceholder: 'ابحث عن الشخصيات، الأماكن، الأفكار، الأحداث…',
    yearAll: 'الكل',
    scrollKicker: '1789 — 1792 · أطلس تاريخي ووثائقي سينمائي',
    scrollTitle: 'الثورة الفرنسية',
    scrollSubtitle: 'اختر فصلاً ثورياً لدخول الخريطة أو بدء العرض الوثائقي',
    act1Num: 'الفصل الأول · 1789',
    act1Title: 'انهيار النظام القديم',
    act2Num: 'الفصل الثاني · 1790',
    act2Title: 'إعادة تنظيم فرنسا',
    act3Num: 'الفصل الثالث · 1791',
    act3Title: 'أزمة الملكية الدستورية',
    act4Num: 'الفصل الرابع · 1792',
    act4Title: 'الحرب وقيام الجمهورية',
    enterMap: 'دخول الخريطة ←',
    watchDocumentary: '▶ مشاهدة الوثائقي',
    sitesInstitutions: 'المواقع والمؤسسات',
    sourcesTitle: 'المصادر التاريخية ومعايير التوثيق',
    guideTitle: 'دليل قراءة الأطلس',
    closeBtn: 'إغلاق',
    bastille3dTitle: 'قلعة الباستيل — إعادة بناء معمارية',
    backTo: 'العودة إلى ←',
    biographicalFolio: 'ملف السيرة الذاتية',
    ideasWritingsRels: 'الأفكار والكتابات والعلاقات',
    ideasLabel: 'الأفكار:',
    keyWritingsLabel: 'أبرز الكتابات:',
    contextLabel: 'السياق:',
    documentedLocations: 'المواقع الموثقة',
    primaryHistoricalSources: 'المصادر الأولية والتاريخية',
    cartographicPlate: 'لوحة خرائطية',
    scaleLabel: 'النطاق',
    precisionLabel: 'الدقة',
    districtLabel: 'الحي',
    scaleNational: 'فرنسا كاملة',
    scaleVersailles: 'فرساي',
    scaleParis: 'باريس',
    precisionCityCenter: 'وسط المدينة',
    precisionExact: 'موقع دقيق',
    keyEvents: 'الأحداث الرئيسية',
    deepContextArchival: 'السياق العميق والأرشيف',
    peopleDocumentedHere: 'الشخصيات الموثقة هنا',
    collectiveCrowd: 'تحرك جماهيري (مواطنون غير مسمين)',
    turningPoint: 'نقطة تحول',
    politicalClimate: 'المناخ السياسي:',
    competingPerspectives: 'وجهات النظر والتوترات',
    deepContextPrimary: 'السياق والمصادر الأولية',
    activeLocations: 'المواقع النشطة',
    directParticipants: 'المشاركون المباشرون',
    associatedFigures: 'شخصيات مرتبطة',
    collectiveMobilization: 'حراك جماعي أو إقليمي',
    urbanSnapshot: 'لمحة حضرية · باريس، 1789',
    revolutionaryInstitutions: 'المؤسسات والهيئات الثورية',
    filterByCategory: 'تصفية المواقع حسب الفئة',
    siteSingular: 'موقع',
    sitePlural: 'مواقع',
    themeAll: 'جميع المواقع',
    themePress: 'الصحافة والمقاهي',
    themeMarkets: 'الخبز والأسواق',
    themePower: 'السلطة الملكية والشعبية',
    politicalThought: 'الفكر السياسي والنقاشات · 1789–1792',
    ideasMovements: 'الأفكار والحركات',
    ideasIntro: 'اختر فكرة لتتبع أنصارها ومعارضيها وأحداثها وجغرافيتها بين 1789 و1792.',
    proponents: 'المؤيدون',
    opponents: 'المعارضون / النقاد',
    keyProponents: 'أبرز المؤيدين',
    eventsIdeaPlayedOut: 'الأحداث المرتبطة بالفكرة',
    locationsLinkedEvents: 'المواقع المرتبطة بالأحداث',
    supportingSources: 'المصادر الداعمة',
    documentaryRoute: 'المسار الوثائقي',
    play: '▶ تشغيل',
    pause: '❚❚ إيقاف',
    recenter: 'إعادة التمركز',
    manualPacing: 'تصفح يدوي',
    readWord: 'قراءة',
    readingTime: 'مدة القراءة:',
    autoPausesScroll: '(يتوقف تلقائياً عند التمرير)',
    stopLabel: 'محطة',
    ofWord: 'من',
    locationPrefix: 'الموقع:',
    eventPrefix: 'الحدث:',
    routePrefix: 'المسار:',
    whyItMattered: 'الأهمية التاريخية',
    competingContext: 'الآراء المتعارضة والسياق',
    competingViewsLabel: 'وجهات النظر:',
    sourcePrefix: 'المصدر:',
    figuresAtStop: 'الشخصيات في هذه المحطة',
    pauseInspect: 'فحص الموقع',
    prevStop: '→ السابق',
    nextStop: 'المحطة التالية ←',
    evidenceDocumented: 'حقيقة موثقة',
    evidenceCorroborated: 'رواية مؤكدة',
    evidenceEstimate: 'تقدير تاريخي',
    evidenceDisputed: 'مختلف عليه / منسوب',
    evidenceUnknown: 'غير مؤكد / فجوة أرشيفية',
    docTitle: 'الثورة الفرنسية — الأطلس التاريخي (1789–1792)',
    sourcesIntro: 'يُصنَّف كل ادعاء ومسار وإسناد في هذا الأطلس وفق معيار توثيقي من خمس درجات:',
    sourcesTier1Desc: 'موثق مباشرة في السجلات الأرشيفية المعاصرة.',
    sourcesTier2Desc: 'مدعوم بشهادات مستقلة متعددة مع اختلافات طفيفة.',
    sourcesTier3Desc: 'تقديرات أو مسارات أعيد بناؤها من السجلات الباقية.',
    sourcesTier4Desc: 'روايات أو اقتباسات أو دوافع تختلف حولها المصادر.',
    sourcesTier5Desc: 'تفاصيل غير مؤكدة أو فجوات تُترك مفتوحة بأمانة.',
    sourcesRegistryNote: 'جميع المصادر الـ 56 مسجلة ومفحوصة آلياً في src/data/model/sources.json.',
    bastilleKicker: 'إعادة بناء معمارية ثلاثية الأبعاد تفاعلية',
    bastilleHint: 'اسحب للتدوير · مرّر للتكبير · انقر على الدبابيس المرقّمة للاستكشاف.',
    bastilleAutoRotate: 'تدوير تلقائي',
    bastilleResetView: 'إعادة ضبط العرض',
    bastilleHotspotMeta: 'نقطة',
    bastilleHotspotTip: 'تلميح: اسحب المجسم لمعاينة الأبراج الثمانية أو انقر على دبوس آخر.',
    bastilleLoading: 'جارٍ تحميل مجسم القلعة ثلاثي الأبعاد…',
    bastilleError: 'تعذّر تهيئة العرض ثلاثي الأبعاد في هذا المتصفح. تبقى التفاصيل المعمارية متاحة في الملف.',
    kindFigure: 'شخصية',
    kindLocation: 'موقع',
    kindEvent: 'حدث تاريخي',
    kindIdea: 'فكرة',
    kindInstitution: 'مؤسسة',
    kindJourney: 'مسار',
    noSearchMatches: 'لا توجد سجلات مطابقة (1789–1792)',
    readingPause: 'وقفة قراءة:',
    remainingSec: 'ث متبقية (يتوقف عند التمرير)',
    movingAlongRoute: 'جارٍ التحرك على المسار…',
    actChapterKicker: 'فصل وثائقي',
    centralQuestion: 'السؤال التاريخي المحوري',
    coreContradiction: 'التوتر والتناقض الجوهري',
    shiftingGeography: 'تحوّل الجغرافيا الثورية',
    transitionToNext: 'كيف قاد هذا إلى الفصل التالي',
    viewActChapter: 'فصل المرحلة ←',
    precedingEvents: 'سبقه (الأسباب والممهدات)',
    consequenceEvents: 'أدى إلى (النتائج)',
    institutionsInvolved: 'المؤسسات المتأثرة',
    ideasInDebate: 'الأفكار السياسية المطروحة',
    institutionFolio: 'مؤسسة ثورية',
    headquartersLabel: 'المقر',
    activePeriodLabel: 'فترة النشاط',
    relatedEventsLabel: 'الأحداث المرتبطة',
    bastilleHs1Title: 'الساحة الأمامية والجسر المتحرك الخارجي',
    bastilleHs1Detail: 'في الساعة الثالثة عصراً يوم 14 يوليو، قطع المهاجمون سلاسل الجسر الخارجي واندفعوا إلى ساحة الحاكم تحت نيران البنادق الكثيفة من الأبراج.',
    bastilleHs2Title: 'البوابة الرئيسية (الجسر الكبير)',
    bastilleHs2Detail: 'نصب جنود الحرس الفرنسي المنشقون المدافع أمام هذه البوابة قرابة الساعة الرابعة والنصف عصراً، مما أجبر الحاكم دو لوناي على الاستسلام.',
    bastilleHs3Title: 'برج الحرية',
    bastilleHs3Detail: 'أحد الأبراج الأسطوانية الثمانية التي يبلغ ارتفاعها نحو 24 متراً. لم يبقَ في الباستيل يوم 14 يوليو سوى 7 سجناء؛ وكان الماركيز دو ساد قد نُقل من هذا البرج قبل ذلك بعشرة أيام.',
    bastilleHs4Title: 'الفناء الداخلي ومخزن البارود',
    bastilleHs4Detail: 'تقدّمت الحشود من ليزانفاليد بحثاً عن 250 برميلاً من البارود المخزّن في الداخل. وهدد دو لوناي بتفجير المخزن قبل أن تمنعه حاميته.',
    bastilleHs5Title: 'الأسوار والمدافع',
    bastilleHs5Detail: 'كانت الجدران الحجرية السميكة والمدافع المنصوبة تهيمن على حي فوبور سان أنطوان. وبدأ هدم القلعة حجراً حجراً في 15 يوليو 1789.'
  }
};

let currentLang = 'en';
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && UI_STRINGS[saved]) currentLang = saved;
} catch {
  // ignore storage errors
}

export function getLang() {
  return currentLang;
}

export function t(key) {
  return UI_STRINGS[currentLang]?.[key] ?? UI_STRINGS.en[key] ?? key;
}

export function getEvidenceLabel(levelKey) {
  const map = {
    documented: 'evidenceDocumented',
    corroborated: 'evidenceCorroborated',
    estimate: 'evidenceEstimate',
    disputed: 'evidenceDisputed',
    unknown: 'evidenceUnknown'
  };
  return t(map[levelKey] || 'evidenceDocumented');
}

const localizedCache = new Map();

export function getLocalizedAtlasData(base) {
  if (currentLang === 'en' || !LOCALES[currentLang]) {
    return base;
  }
  if (localizedCache.has(currentLang)) {
    return localizedCache.get(currentLang);
  }
  const dict = LOCALES[currentLang] || {};

  const localizeObj = (collection, item) => {
    const tr = dict[collection]?.[item.id];
    if (!tr) return item;
    const merged = { ...item, ...tr };
    if (collection === 'events') {
      if (tr.date?.display) {
        merged.date = { ...(item.date || {}), ...tr.date };
        merged.label = tr.date.display;
      }
      if (!tr.scene && tr.summary) merged.scene = tr.summary;
      if (tr.periodLabel && !tr.climate) merged.climate = tr.periodLabel;
    }
    if (item.image && tr.image) {
      merged.image = { ...item.image, ...tr.image };
    } else if (item.image && tr.imageCaption) {
      merged.image = { ...item.image, caption: tr.imageCaption };
    }
    if (item.media3D && tr.media3D) {
      merged.media3D = { ...item.media3D, ...tr.media3D };
    } else if (item.media3D && tr.media3DLabel) {
      merged.media3D = { ...item.media3D, label: tr.media3DLabel };
    }
    if (item.activeRange && tr.activeRange) {
      merged.activeRange = { ...item.activeRange, ...tr.activeRange };
    } else if (item.activeRange && tr.activeRangeDisplay) {
      merged.activeRange = { ...item.activeRange, display: tr.activeRangeDisplay };
    }
    return merged;
  };

  const MOMENTS_1789 = base.MOMENTS_1789.map((e) => localizeObj('events', e));
  const LOCATIONS = base.LOCATIONS.map((l) => localizeObj('locations', l));
  const FIGURES = base.FIGURES.map((f) => localizeObj('figures', f));
  const INSTITUTIONS = base.INSTITUTIONS.map((i) => localizeObj('institutions', i));
  const IDEAS = base.IDEAS.map((i) => localizeObj('ideas', i));
  const JOURNEYS = base.JOURNEYS.map((j) => {
    const trJ = dict.journeys?.[j.id];
    if (!trJ) return j;
    const stops = j.stops.map((s) => {
      const trS = trJ.stops?.[s.id] || trJ.stops?.[String(s.step)];
      return trS ? { ...s, ...trS } : s;
    });
    return { ...j, ...trJ, stops };
  });
  const CITY_CONTEXT_1789 = dict.cityContext
    ? { ...base.CITY_CONTEXT_1789, ...dict.cityContext }
    : base.CITY_CONTEXT_1789;
  const ACTS = (base.ACTS || []).map((a) => localizeObj('acts', a));

  const result = {
    MOMENTS_1789,
    LOCATIONS,
    FIGURES,
    INSTITUTIONS,
    IDEAS,
    JOURNEYS,
    CITY_CONTEXT_1789,
    ACTS,
    locById: new Map(LOCATIONS.map((l) => [l.id, l])),
    figById: new Map(FIGURES.map((f) => [f.id, f])),
    eventById: new Map(MOMENTS_1789.map((e) => [e.id, e])),
    journeyById: new Map(JOURNEYS.map((j) => [j.id, j])),
    instById: new Map(INSTITUTIONS.map((i) => [i.id, i])),
    ideaById: new Map(IDEAS.map((i) => [i.id, i]))
  };
  localizedCache.set(currentLang, result);
  return result;
}

export async function applyLanguage(lang) {
  const nextLang = UI_STRINGS[lang] ? lang : 'en';
  await loadLocale(nextLang);
  currentLang = nextLang;
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    // ignore storage errors
  }

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('docTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
  });
}
