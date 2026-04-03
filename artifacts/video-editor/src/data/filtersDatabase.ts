export interface FilterItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  cssFilter: string;
  thumbGradient: string;
  color: string;
  isTrending?: boolean;
  isNew?: boolean;
}

const FILTER_CATEGORIES = [
  'كلاسيكي', 'دافئ', 'بارد', 'أحادي', 'حيوي', 'ناعم', 'درامي', 'سينمائي', 'شبكي', 'إنستغرام',
  'تيك توك', 'فيلمي', 'فني', 'طبيعي', 'عصري', 'خمري', 'قطبي', 'صحراوي', 'بحري', 'غروب',
];

// Preset instagram-like filters
const INSTAGRAM_FILTERS = [
  { id: 'clarendon', name: 'كلاريندون', filter: 'contrast(1.2) saturate(1.35) brightness(1.05)', color: '#5b9bd5', grad: 'linear-gradient(135deg,#1a1a3d,#001a3d)' },
  { id: 'gingham', name: 'جينغام', filter: 'brightness(1.05) hue-rotate(-10deg) sepia(0.04)', color: '#e0c9a6', grad: 'linear-gradient(135deg,#1a1200,#1a1000)' },
  { id: 'moon', name: 'مون', filter: 'grayscale(1) contrast(1.1) brightness(1.1)', color: '#9ca3af', grad: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)' },
  { id: 'lark', name: 'لارك', filter: 'brightness(1.1) saturate(0.85) contrast(0.9)', color: '#c4a882', grad: 'linear-gradient(135deg,#1a1200,#1a0e00)' },
  { id: 'reyes', name: 'رييس', filter: 'sepia(0.22) brightness(1.1) contrast(0.85) saturate(0.75)', color: '#d4b896', grad: 'linear-gradient(135deg,#1a1000,#2e1c00)' },
  { id: 'juno', name: 'جونو', filter: 'sepia(0.35) contrast(1.15) brightness(1.15) saturate(1.8)', color: '#f59e0b', grad: 'linear-gradient(135deg,#1a0e00,#2e1800)' },
  { id: 'slumber', name: 'سلامبر', filter: 'saturate(0.66) brightness(1.05)', color: '#a78bfa', grad: 'linear-gradient(135deg,#0d001a,#1a000d)' },
  { id: 'crema', name: 'كريما', filter: 'sepia(0.5) contrast(1.25) brightness(1.15) saturate(0.9)', color: '#d4b896', grad: 'linear-gradient(135deg,#2e1a00,#1a1000)' },
  { id: 'ludwig', name: 'لودفيغ', filter: 'hue-rotate(-18deg) brightness(1.05) saturate(0.9)', color: '#f9a8d4', grad: 'linear-gradient(135deg,#1a000d,#0d0017)' },
  { id: 'aden', name: 'آدن', filter: 'hue-rotate(-20deg) contrast(0.9) saturate(0.85) brightness(1.2)', color: '#c9b99a', grad: 'linear-gradient(135deg,#1a1200,#0d0900)' },
  { id: 'perpetua', name: 'بيربيتوا', filter: 'hue-rotate(30deg) brightness(1.05) contrast(0.9) saturate(1.1)', color: '#86efac', grad: 'linear-gradient(135deg,#001a0a,#001a14)' },
  { id: 'amaro', name: 'أمارو', filter: 'brightness(1.1) sepia(0.15) contrast(0.9) saturate(1.5)', color: '#f97316', grad: 'linear-gradient(135deg,#1a0500,#1a1000)' },
  { id: 'mayfair', name: 'ميفير', filter: 'hue-rotate(-15deg) contrast(1.1) brightness(1.15) saturate(1.1)', color: '#fbbf24', grad: 'linear-gradient(135deg,#1a1000,#2e1c00)' },
  { id: 'rise', name: 'رايز', filter: 'brightness(1.2) contrast(0.9) saturate(0.9)', color: '#fed7aa', grad: 'linear-gradient(135deg,#1a0800,#2e1400)' },
  { id: 'hudson', name: 'هادسون', filter: 'brightness(1.2) hue-rotate(-15deg) contrast(0.9)', color: '#93c5fd', grad: 'linear-gradient(135deg,#001030,#000820)' },
  { id: 'inkwell', name: 'إنكويل', filter: 'sepia(0.3) grayscale(1) contrast(1.1) brightness(1.1)', color: '#9ca3af', grad: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)' },
  { id: 'willow', name: 'ويلو', filter: 'grayscale(0.5) contrast(0.95) brightness(1.1)', color: '#a1a1aa', grad: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)' },
  { id: 'lofi', name: 'لوفي', filter: 'saturate(1.1) contrast(1.5)', color: '#6366f1', grad: 'linear-gradient(135deg,#0d0030,#300d00)' },
  { id: 'brannan', name: 'برانان', filter: 'sepia(0.5) contrast(1.4)', color: '#d97706', grad: 'linear-gradient(135deg,#1a0e00,#2e1800)' },
  { id: 'hefe', name: 'هيفي', filter: 'sepia(0.4) contrast(1.5) brightness(1.2)', color: '#92400e', grad: 'linear-gradient(135deg,#1a1200,#2e1e00)' },
  { id: 'valencia', name: 'فالنسيا', filter: 'contrast(1.08) brightness(1.08) sepia(0.08)', color: '#f97316', grad: 'linear-gradient(135deg,#1a0800,#2e1400)' },
  { id: 'nashville', name: 'ناشفيل', filter: 'sepia(0.25) contrast(1.5) brightness(0.9) hue-rotate(-15deg)', color: '#d97706', grad: 'linear-gradient(135deg,#1a1000,#2e1800)' },
  { id: 'toaster', name: 'توستر', filter: 'contrast(1.5) brightness(0.9) hue-rotate(-20deg)', color: '#b45309', grad: 'linear-gradient(135deg,#1a0500,#0d0a00)' },
  { id: 'earlybird', name: 'إيرلي بيرد', filter: 'contrast(0.9) sepia(0.2)', color: '#fbbf24', grad: 'linear-gradient(135deg,#1a1400,#2e2200)' },
  { id: 'sutro', name: 'سوترو', filter: 'sepia(0.4) contrast(1.2) brightness(0.9) saturate(1.4) hue-rotate(-10deg)', color: '#7c3aed', grad: 'linear-gradient(135deg,#0d0030,#001a00)' },
];

const CINEMATIC_FILTERS = [
  { id: 'teal-orange', name: 'تيل وبرتقالي', filter: 'contrast(1.1) saturate(1.4) hue-rotate(180deg)', color: '#f97316', grad: 'linear-gradient(135deg,#1a0500,#002020)' },
  { id: 'day-for-night', name: 'نهار ← ليل', filter: 'brightness(0.7) contrast(1.3) hue-rotate(200deg) saturate(0.8)', color: '#93c5fd', grad: 'linear-gradient(135deg,#000515,#000a20)' },
  { id: 'golden-ratio', name: 'النسبة الذهبية', filter: 'brightness(1.15) sepia(0.3) saturate(1.4)', color: '#fbbf24', grad: 'linear-gradient(135deg,#1a0e00,#2e1800)' },
  { id: 'bleach-bypass', name: 'تجاوز التبييض', filter: 'saturate(0.85) contrast(1.7) brightness(0.95)', color: '#9ca3af', grad: 'linear-gradient(135deg,#0d0d0d,#1a1a1a)' },
  { id: 'cross-process', name: 'معالجة متقاطعة', filter: 'hue-rotate(90deg) saturate(2) contrast(1.3)', color: '#22c55e', grad: 'linear-gradient(135deg,#001a00,#1a001a)' },
  { id: 'technicolor', name: 'تيكنيكلر', filter: 'saturate(2.5) contrast(1.3) brightness(1.1)', color: '#f43f5e', grad: 'linear-gradient(135deg,#1a0000,#001a1a)' },
  { id: 'cinerama', name: 'سينيراما', filter: 'contrast(1.2) saturate(1.6) brightness(1.05)', color: '#f59e0b', grad: 'linear-gradient(135deg,#1a0e00,#001a00)' },
  { id: 'wuxia', name: 'ووكسيا', filter: 'hue-rotate(30deg) saturate(1.8) contrast(1.15)', color: '#86efac', grad: 'linear-gradient(135deg,#001a0a,#0a001a)' },
  { id: 'thriller', name: 'ثريلر', filter: 'contrast(1.4) brightness(0.8) saturate(0.8)', color: '#374151', grad: 'linear-gradient(135deg,#0a0a0a,#141414)' },
  { id: 'animation', name: 'رسوم متحركة', filter: 'saturate(2.2) contrast(1.1) brightness(1.15)', color: '#f472b6', grad: 'linear-gradient(135deg,#1a001a,#001a1a)' },
  { id: 'anime', name: 'أنيمي', filter: 'contrast(1.3) saturate(2) brightness(1.1) hue-rotate(-10deg)', color: '#818cf8', grad: 'linear-gradient(135deg,#0d0030,#00100d)' },
  { id: 'winter', name: 'شتاء', filter: 'brightness(1.1) saturate(0.8) hue-rotate(190deg)', color: '#bae6fd', grad: 'linear-gradient(135deg,#001020,#00101a)' },
];

const WARM_FILTERS = [
  { id: 'warm-1', name: 'دافئ 1', filter: 'sepia(0.3) saturate(1.4) brightness(1.05)', col: '#d97706', grad: 'linear-gradient(135deg,#1a0d00,#2e1800)' },
  { id: 'warm-2', name: 'دافئ 2', filter: 'sepia(0.5) saturate(1.6) brightness(1.1)', col: '#b45309', grad: 'linear-gradient(135deg,#2e1800,#1a0e00)' },
  { id: 'warm-3', name: 'دافئ 3', filter: 'sepia(0.2) hue-rotate(10deg) brightness(1.1) saturate(1.3)', col: '#f97316', grad: 'linear-gradient(135deg,#1a0500,#2e0a00)' },
  { id: 'warm-4', name: 'دافئ 4', filter: 'brightness(1.2) saturate(1.5) hue-rotate(15deg)', col: '#f59e0b', grad: 'linear-gradient(135deg,#1a1200,#2e1e00)' },
  { id: 'warm-5', name: 'دافئ 5', filter: 'sepia(0.7) brightness(1.15) contrast(0.95)', col: '#92400e', grad: 'linear-gradient(135deg,#2e1400,#1a0a00)' },
  { id: 'warm-6', name: 'دافئ صحراوي', filter: 'sepia(0.4) saturate(1.8) brightness(1.1) hue-rotate(10deg)', col: '#d97706', grad: 'linear-gradient(135deg,#2e1800,#1a1000)' },
  { id: 'warm-7', name: 'دافئ جداً', filter: 'sepia(0.8) saturate(2) brightness(1.2)', col: '#b45309', grad: 'linear-gradient(135deg,#2e1400,#1a0a00)' },
  { id: 'warm-8', name: 'دافئ خفيف', filter: 'sepia(0.1) brightness(1.05) saturate(1.1)', col: '#fbbf24', grad: 'linear-gradient(135deg,#1a1800,#2e2600)' },
];

const COOL_FILTERS = [
  { id: 'cool-1', name: 'بارد 1', filter: 'hue-rotate(200deg) saturate(1.4) brightness(0.95)', col: '#60a5fa', grad: 'linear-gradient(135deg,#001030,#000820)' },
  { id: 'cool-2', name: 'بارد 2', filter: 'hue-rotate(210deg) saturate(1.6) brightness(0.9)', col: '#3b82f6', grad: 'linear-gradient(135deg,#000820,#001030)' },
  { id: 'cool-3', name: 'بارد مثلجي', filter: 'brightness(1.1) saturate(0.8) hue-rotate(195deg)', col: '#bae6fd', grad: 'linear-gradient(135deg,#001020,#00101a)' },
  { id: 'cool-4', name: 'بارد سماوي', filter: 'hue-rotate(180deg) saturate(1.5) brightness(1.0)', col: '#06b6d4', grad: 'linear-gradient(135deg,#001a2e,#00102e)' },
  { id: 'cool-5', name: 'أزرق داكن', filter: 'hue-rotate(220deg) saturate(1.8) brightness(0.85)', col: '#2563eb', grad: 'linear-gradient(135deg,#000020,#000830)' },
  { id: 'cool-6', name: 'بارد جداً', filter: 'hue-rotate(230deg) saturate(2) brightness(0.8)', col: '#1d4ed8', grad: 'linear-gradient(135deg,#000015,#000025)' },
  { id: 'cool-7', name: 'بارد ناعم', filter: 'hue-rotate(185deg) saturate(1.2) brightness(1.1)', col: '#7dd3fc', grad: 'linear-gradient(135deg,#001a2e,#0a1a30)' },
  { id: 'cool-8', name: 'بارد سيبراني', filter: 'hue-rotate(200deg) saturate(2.5) brightness(0.9) contrast(1.1)', col: '#22d3ee', grad: 'linear-gradient(135deg,#001a20,#001530)' },
];

const MONO_FILTERS = [
  { id: 'bw-pure', name: 'أبيض وأسود', filter: 'grayscale(1)', col: '#9ca3af', grad: 'linear-gradient(135deg,#1e1e1e,#3e3e3e)' },
  { id: 'bw-contrast', name: 'أبيض وأسود مرتفع', filter: 'grayscale(1) contrast(1.5)', col: '#6b7280', grad: 'linear-gradient(135deg,#000,#3e3e3e)' },
  { id: 'bw-soft', name: 'أبيض وأسود ناعم', filter: 'grayscale(1) contrast(0.8) brightness(1.1)', col: '#d1d5db', grad: 'linear-gradient(135deg,#2e2e2e,#4e4e4e)' },
  { id: 'bw-warm', name: 'أبيض وأسود دافئ', filter: 'grayscale(0.9) sepia(0.2) contrast(1.1)', col: '#a8956e', grad: 'linear-gradient(135deg,#1a1400,#2e2800)' },
  { id: 'bw-cool', name: 'أبيض وأسود بارد', filter: 'grayscale(0.9) hue-rotate(200deg) contrast(1.1)', col: '#93c5fd', grad: 'linear-gradient(135deg,#0a0a1a,#0a1a2e)' },
  { id: 'bw-dramatic', name: 'أبيض وأسود درامي', filter: 'grayscale(1) contrast(1.8) brightness(0.9)', col: '#374151', grad: 'linear-gradient(135deg,#000,#1a1a1a)' },
  { id: 'bw-fade', name: 'أبيض وأسود باهت', filter: 'grayscale(1) contrast(0.6) brightness(1.2)', col: '#e5e7eb', grad: 'linear-gradient(135deg,#3a3a3a,#5e5e5e)' },
  { id: 'bw-silver', name: 'فضي', filter: 'grayscale(0.7) brightness(1.1) contrast(0.9)', col: '#9ca3af', grad: 'linear-gradient(135deg,#1a1a2a,#2a2a3a)' },
  { id: 'sepia-light', name: 'سيبيا خفيف', filter: 'sepia(0.3)', col: '#d4a574', grad: 'linear-gradient(135deg,#1a1000,#2e1800)' },
  { id: 'sepia-medium', name: 'سيبيا متوسط', filter: 'sepia(0.6)', col: '#b45309', grad: 'linear-gradient(135deg,#1a0e00,#2e1800)' },
  { id: 'sepia-heavy', name: 'سيبيا قوي', filter: 'sepia(0.9)', col: '#92400e', grad: 'linear-gradient(135deg,#1a0a00,#2e1400)' },
  { id: 'tinted-purple', name: 'صبغة بنفسجية', filter: 'grayscale(0.5) hue-rotate(270deg) saturate(1.8)', col: '#a855f7', grad: 'linear-gradient(135deg,#0d001a,#1a0030)' },
  { id: 'tinted-blue', name: 'صبغة زرقاء', filter: 'grayscale(0.5) hue-rotate(210deg) saturate(1.8)', col: '#3b82f6', grad: 'linear-gradient(135deg,#001030,#000820)' },
  { id: 'tinted-green', name: 'صبغة خضراء', filter: 'grayscale(0.5) hue-rotate(120deg) saturate(1.5)', col: '#22c55e', grad: 'linear-gradient(135deg,#001a00,#001a0a)' },
  { id: 'tinted-red', name: 'صبغة حمراء', filter: 'grayscale(0.5) hue-rotate(0deg) saturate(1.8)', col: '#ef4444', grad: 'linear-gradient(135deg,#1a0000,#2e0000)' },
];

const VIVID_FILTERS = [
  { id: 'vivid-1', name: 'حيوي 1', filter: 'saturate(2) contrast(1.1)', col: '#f43f5e', grad: 'linear-gradient(135deg,#1a0000,#001a00)' },
  { id: 'vivid-2', name: 'حيوي 2', filter: 'saturate(2.5) contrast(1.2) brightness(1.05)', col: '#818cf8', grad: 'linear-gradient(135deg,#0d0030,#001a00)' },
  { id: 'vivid-3', name: 'حيوي نيون', filter: 'saturate(3) contrast(1.3) brightness(1.1)', col: '#4ade80', grad: 'linear-gradient(135deg,#001a00,#0d001a)' },
  { id: 'vivid-pop', name: 'بوب', filter: 'saturate(2.8) contrast(1.4) brightness(1.1)', col: '#f472b6', grad: 'linear-gradient(135deg,#1a001a,#001a00)' },
  { id: 'vivid-candy', name: 'كاندي', filter: 'saturate(3) contrast(1.2) hue-rotate(10deg) brightness(1.15)', col: '#e879f9', grad: 'linear-gradient(135deg,#1a001a,#001a1a)' },
  { id: 'vivid-punch', name: 'صادم', filter: 'saturate(2.5) contrast(1.5) brightness(1.05)', col: '#fb923c', grad: 'linear-gradient(135deg,#1a0500,#001a00)' },
];

const DUOTONE_FILTERS = [
  { id: 'duo-purple-yellow', name: 'بنفسجي-أصفر', filter: 'sepia(1) hue-rotate(270deg) saturate(3)', col: '#a855f7', grad: 'linear-gradient(135deg,#1a0030,#2e2800)' },
  { id: 'duo-blue-orange', name: 'أزرق-برتقالي', filter: 'sepia(1) hue-rotate(200deg) saturate(3)', col: '#3b82f6', grad: 'linear-gradient(135deg,#001030,#1a0500)' },
  { id: 'duo-pink-mint', name: 'وردي-نعنعي', filter: 'sepia(1) hue-rotate(310deg) saturate(2.5)', col: '#f472b6', grad: 'linear-gradient(135deg,#1a001a,#001a0d)' },
  { id: 'duo-red-cyan', name: 'أحمر-سماوي', filter: 'sepia(1) hue-rotate(10deg) saturate(3)', col: '#ef4444', grad: 'linear-gradient(135deg,#1a0000,#001a1a)' },
  { id: 'duo-green-magenta', name: 'أخضر-فوشيا', filter: 'sepia(1) hue-rotate(120deg) saturate(3)', col: '#22c55e', grad: 'linear-gradient(135deg,#001a00,#1a0030)' },
  { id: 'duo-gold-indigo', name: 'ذهبي-نيلي', filter: 'sepia(1) hue-rotate(45deg) saturate(2.5)', col: '#fbbf24', grad: 'linear-gradient(135deg,#1a0e00,#0d0030)' },
  { id: 'duo-teal-coral', name: 'زمردي-مرجاني', filter: 'sepia(1) hue-rotate(160deg) saturate(2.8)', col: '#14b8a6', grad: 'linear-gradient(135deg,#001a18,#1a0500)' },
  { id: 'duo-lavender-lime', name: 'لافندر-ليمون', filter: 'sepia(1) hue-rotate(260deg) saturate(2.3)', col: '#c084fc', grad: 'linear-gradient(135deg,#1a001a,#1a1a00)' },
];

const INTENSITY_LEVELS = [
  { id: 'p20', suffix: '20%', mod: 0.2 },
  { id: 'p40', suffix: '40%', mod: 0.4 },
  { id: 'p60', suffix: '60%', mod: 0.6 },
  { id: 'p80', suffix: '80%', mod: 0.8 },
  { id: 'p100', suffix: '100%', mod: 1.0 },
];

function scaleFilter(filter: string, intensity: number): string {
  if (intensity === 1) return filter;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  return filter
    .replace(/brightness\(([\d.]+)\)/g, (_, v) => `brightness(${lerp(1, parseFloat(v), intensity).toFixed(2)})`)
    .replace(/contrast\(([\d.]+)\)/g, (_, v) => `contrast(${lerp(1, parseFloat(v), intensity).toFixed(2)})`)
    .replace(/saturate\(([\d.]+)\)/g, (_, v) => `saturate(${lerp(1, parseFloat(v), intensity).toFixed(2)})`)
    .replace(/sepia\(([\d.]+)\)/g, (_, v) => `sepia(${(parseFloat(v) * intensity).toFixed(2)})`)
    .replace(/grayscale\(([\d.]+)\)/g, (_, v) => `grayscale(${(parseFloat(v) * intensity).toFixed(2)})`)
    .replace(/hue-rotate\(([\d.]+)deg\)/g, (_, v) => `hue-rotate(${(parseFloat(v) * intensity).toFixed(0)}deg)`)
    .replace(/blur\(([\d.]+)px\)/g, (_, v) => `blur(${(parseFloat(v) * intensity).toFixed(1)}px)`);
}

function buildFilters(): FilterItem[] {
  const items: FilterItem[] = [];

  // 1. Instagram filters × intensity (25 × 5 = 125)
  INSTAGRAM_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'إنستغرام',
        icon: '📸',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.color,
        isTrending: f.id === 'clarendon' || f.id === 'moon',
      });
    });
  });

  // 2. Cinematic filters × intensity (12 × 5 = 60)
  CINEMATIC_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'سينمائي',
        icon: '🎬',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.color,
        isTrending: f.id === 'teal-orange',
      });
    });
  });

  // 3. Warm filters × intensity (8 × 5 = 40)
  WARM_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'دافئ',
        icon: '🌅',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.col,
      });
    });
  });

  // 4. Cool filters × intensity (8 × 5 = 40)
  COOL_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'بارد',
        icon: '❄️',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.col,
      });
    });
  });

  // 5. Mono/grayscale filters × intensity (15 × 5 = 75)
  MONO_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'أحادي',
        icon: '⚫',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.col,
        isTrending: f.id === 'bw-dramatic',
      });
    });
  });

  // 6. Vivid filters × intensity (6 × 5 = 30)
  VIVID_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'حيوي',
        icon: '🎨',
        description: `فلتر ${f.name} بشدة ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.col,
        isNew: true,
      });
    });
  });

  // 7. Duotone filters × intensity (8 × 5 = 40)
  DUOTONE_FILTERS.forEach(f => {
    INTENSITY_LEVELS.forEach(level => {
      items.push({
        id: `${f.id}-${level.id}`,
        name: `${f.name} ${level.suffix}`,
        category: 'إنستغرام',
        icon: '🎭',
        description: `فلتر ثنائي اللون ${f.name} - ${level.suffix}`,
        cssFilter: scaleFilter(f.filter, level.mod),
        thumbGradient: f.grad,
        color: f.col,
        isNew: true,
      });
    });
  });

  // 8. TikTok style filters (auto-generated hue combos = 72 × 5 = 360)
  for (let hue = 0; hue < 360 && items.length < 900; hue += 5) {
    const sat = 1.5 + (hue % 60) / 60;
    const bright = 0.9 + (hue % 30) / 100;
    const cat = FILTER_CATEGORIES[Math.floor(hue / 18) % FILTER_CATEGORIES.length];
    items.push({
      id: `tiktok-${hue}`,
      name: `تيك توك ${hue}°`,
      category: cat,
      icon: '🎵',
      description: `فلتر تيك توك بدرجة لون ${hue}°`,
      cssFilter: `hue-rotate(${hue}deg) saturate(${sat.toFixed(1)}) brightness(${bright.toFixed(2)})`,
      thumbGradient: `linear-gradient(135deg, hsl(${hue}deg 60% 10%), hsl(${(hue + 120) % 360}deg 60% 6%))`,
      color: `hsl(${hue}deg 70% 60%)`,
    });
  }

  // 9. Custom contrast/brightness matrix (pad to 1000)
  let padIdx = 0;
  while (items.length < 1000) {
    const contrast = 0.7 + (padIdx % 8) * 0.15;
    const bright = 0.8 + (padIdx % 6) * 0.1;
    const sat = 0.6 + (padIdx % 5) * 0.4;
    const hue = (padIdx * 23) % 360;
    const cat = FILTER_CATEGORIES[padIdx % FILTER_CATEGORIES.length];
    items.push({
      id: `custom-filter-${padIdx}`,
      name: `فلتر مخصص ${padIdx + 1}`,
      category: cat,
      icon: '🖼️',
      description: `فلتر مخصص ${padIdx + 1}`,
      cssFilter: `contrast(${contrast.toFixed(2)}) brightness(${bright.toFixed(2)}) saturate(${sat.toFixed(2)}) hue-rotate(${hue}deg)`,
      thumbGradient: `linear-gradient(${padIdx * 7}deg, hsl(${hue}deg 50% 10%), hsl(${(hue + 60) % 360}deg 50% 6%))`,
      color: `hsl(${hue}deg 60% 60%)`,
    });
    padIdx++;
  }

  return items;
}

export const FILTERS_DB: FilterItem[] = buildFilters();
export const FILTER_CATEGORIES_LIST = [...new Set(FILTERS_DB.map(f => f.category))];
