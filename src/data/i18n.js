const STORAGE_KEY = 'atlas-lang';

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
    play: '▶ Play',
    pause: '❚❚ Pause',
    nextStop: 'Next Stop →',
    prevStop: '← Previous'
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
    play: '▶ Lecture',
    pause: '❚❚ Pause',
    nextStop: 'Étape suivante →',
    prevStop: '← Précédent'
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
    play: '▶ تشغيل',
    pause: '❚❚ إيقاف',
    nextStop: 'المحطة التالية ←',
    prevStop: '→ السابق'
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

export function applyLanguage(lang) {
  currentLang = UI_STRINGS[lang] ? lang : 'en';
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    // ignore storage errors
  }

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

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
