export interface EffectItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  cssFilter?: string;
  cssAnimation?: string;
  thumbGradient: string;
  color: string;
  isNew?: boolean;
  isTrending?: boolean;
}

const EFFECT_CATEGORIES = [
  'بصري', 'حركي', 'لوني', 'إبداعي', 'سينمائي', 'رقمي', 'كلاسيكي', 'ضوئي', 'تشويه', 'غلاف',
  'نيون', 'ظلال', 'قديم', 'عصري', 'فني', 'طبيعي', 'ديناميكي', 'هندسي', 'كوني', 'فلكي',
];

const BASE_BLUR = [
  { id: 'blur', name: 'ضبابية', icon: '🌫️', filter: 'blur({v}px)', grad: 'linear-gradient(135deg,#1e3a5f,#0d1b2a)', color: '#3b82f6' },
];

const BASE_GLOW = [
  { id: 'glow-purple', name: 'توهج بنفسجي', icon: '✨', filter: 'brightness(1.3) saturate(2) hue-rotate(270deg)', grad: 'linear-gradient(135deg,#2e1065,#0c0032)', color: '#a855f7' },
  { id: 'glow-blue', name: 'توهج أزرق', icon: '💙', filter: 'brightness(1.3) saturate(2) hue-rotate(200deg)', grad: 'linear-gradient(135deg,#0c1445,#0f0c29)', color: '#3b82f6' },
  { id: 'glow-pink', name: 'توهج وردي', icon: '🌸', filter: 'brightness(1.2) saturate(1.8) hue-rotate(300deg)', grad: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f472b6' },
  { id: 'glow-gold', name: 'توهج ذهبي', icon: '✨', filter: 'brightness(1.4) saturate(2) sepia(0.3) hue-rotate(40deg)', grad: 'linear-gradient(135deg,#2d1700,#1a0d00)', color: '#fbbf24' },
  { id: 'glow-green', name: 'توهج أخضر', icon: '💚', filter: 'brightness(1.3) saturate(2) hue-rotate(120deg)', grad: 'linear-gradient(135deg,#0a2a0a,#0d3d0d)', color: '#22c55e' },
  { id: 'glow-red', name: 'توهج أحمر', icon: '❤️‍🔥', filter: 'brightness(1.3) saturate(2) hue-rotate(0deg)', grad: 'linear-gradient(135deg,#2d0000,#1a0000)', color: '#ef4444' },
  { id: 'glow-cyan', name: 'توهج سماوي', icon: '🔵', filter: 'brightness(1.3) saturate(2) hue-rotate(180deg)', grad: 'linear-gradient(135deg,#001f2d,#003344)', color: '#06b6d4' },
  { id: 'glow-orange', name: 'توهج برتقالي', icon: '🟠', filter: 'brightness(1.4) saturate(2) hue-rotate(20deg)', grad: 'linear-gradient(135deg,#1a0a00,#2d1500)', color: '#f97316' },
];

const INTENSITIES = [
  { id: 'ultra-light', name: 'خفيف جداً', bMod: 0.2, sMod: 0.3, blurMod: 0.5 },
  { id: 'light', name: 'خفيف', bMod: 0.5, sMod: 0.6, blurMod: 1 },
  { id: 'medium', name: 'متوسط', bMod: 1, sMod: 1, blurMod: 2 },
  { id: 'strong', name: 'قوي', bMod: 1.5, sMod: 1.5, blurMod: 4 },
  { id: 'ultra', name: 'شديد', bMod: 2, sMod: 2, blurMod: 8 },
];

const COLOR_PAIRS: [string, string, string][] = [
  ['#7c3aed', '#0c0032', '#2e1065'],
  ['#3b82f6', '#0f0c29', '#0c1445'],
  ['#f472b6', '#1a0010', '#3d0025'],
  ['#22c55e', '#0a1a0a', '#0d2e0d'],
  ['#fbbf24', '#1a0d00', '#2d1700'],
  ['#ef4444', '#1a0000', '#2d0000'],
  ['#06b6d4', '#001f2d', '#003344'],
  ['#f97316', '#1a0a00', '#2d1500'],
  ['#a855f7', '#1a0030', '#2e0065'],
  ['#14b8a6', '#001a18', '#002d28'],
];

const ANIMATION_BASES = [
  { id: 'shake', name: 'اهتزاز', anim: 'effect-shake {s}s ease-in-out infinite', icon: '📳', grad: 'linear-gradient(135deg,#1e1b4b,#312e81)', color: '#6366f1' },
  { id: 'zoom-in', name: 'تكبير', anim: 'effect-zoom {s}s ease-in-out infinite', icon: '🔍', grad: 'linear-gradient(135deg,#1c1917,#292524)', color: '#a16207' },
  { id: 'spin', name: 'دوران', anim: 'effect-spin {s}s linear infinite', icon: '🌀', grad: 'linear-gradient(135deg,#042f2e,#134e4a)', color: '#0d9488' },
  { id: 'bounce', name: 'ارتداد', anim: 'effect-bounce {s}s ease-in-out infinite', icon: '⬆️', grad: 'linear-gradient(135deg,#1a1700,#2e2800)', color: '#ca8a04' },
  { id: 'float', name: 'طفو', anim: 'effect-float {s}s ease-in-out infinite', icon: '🪶', grad: 'linear-gradient(135deg,#0c1445,#0f0c29)', color: '#60a5fa' },
  { id: 'pulse', name: 'نبض', anim: 'effect-glow {s}s ease-in-out infinite', icon: '❤️', grad: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f43f5e' },
  { id: 'swing', name: 'تأرجح', anim: 'effect-shake {s}s ease-in-out infinite', icon: '🎪', grad: 'linear-gradient(135deg,#2e1b00,#1a1000)', color: '#d97706' },
];

const SPEEDS = [
  { id: 'ultra-fast', name: 'سريع جداً', multiplier: 0.3 },
  { id: 'fast', name: 'سريع', multiplier: 0.6 },
  { id: 'normal', name: 'عادي', multiplier: 1 },
  { id: 'slow', name: 'بطيء', multiplier: 2 },
  { id: 'ultra-slow', name: 'بطيء جداً', multiplier: 4 },
];

const CREATIVE_BASES = [
  { id: 'neon', name: 'نيون', filter: 'brightness(1.5) saturate(3) contrast(1.2)', icon: '💡', grad: 'linear-gradient(135deg,#0d0d2e,#0d2e1a)', color: '#a3e635' },
  { id: 'chrome', name: 'كروم', filter: 'brightness(1.2) contrast(1.5) saturate(0.5)', icon: '🪞', grad: 'linear-gradient(135deg,#1e1e1e,#3d3d3d)', color: '#94a3b8' },
  { id: 'oil', name: 'رسم زيتي', filter: 'saturate(2.5) contrast(1.3) brightness(1.1)', icon: '🎨', grad: 'linear-gradient(135deg,#1a0a3d,#0a1a3d)', color: '#818cf8' },
  { id: 'sketch', name: 'رسم قلم', filter: 'grayscale(0.8) contrast(1.8) brightness(1.1)', icon: '✏️', grad: 'linear-gradient(135deg,#1c1c1c,#2e2e2e)', color: '#a1a1aa' },
  { id: 'watercolor', name: 'ألوان مائية', filter: 'saturate(1.8) brightness(1.2) contrast(0.9)', icon: '🖌️', grad: 'linear-gradient(135deg,#0a1a3d,#1a0a3d)', color: '#93c5fd' },
  { id: 'comic', name: 'كوميكس', filter: 'contrast(1.6) saturate(2.2) brightness(1.1)', icon: '💬', grad: 'linear-gradient(135deg,#1a0000,#001a1a)', color: '#fbbf24' },
  { id: 'ink', name: 'حبر', filter: 'grayscale(1) contrast(2.5)', icon: '🖊️', grad: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#64748b' },
  { id: 'stencil', name: 'شابلون', filter: 'contrast(2) grayscale(0.5)', icon: '🗂️', grad: 'linear-gradient(135deg,#1a1a00,#2e2e00)', color: '#eab308' },
];

const FILM_EFFECTS = [
  { id: 'film-noir', name: 'فيلم نوار', filter: 'grayscale(0.9) contrast(1.4) brightness(0.85)', icon: '🎭', grad: 'linear-gradient(135deg,#0a0a0a,#1e1e1e)', color: '#71717a' },
  { id: 'sepia-warm', name: 'سيبيا دافئ', filter: 'sepia(0.8) brightness(1.1)', icon: '📜', grad: 'linear-gradient(135deg,#1a1000,#2e1c00)', color: '#d97706' },
  { id: 'cinema-cold', name: 'سينما باردة', filter: 'contrast(1.2) saturate(0.8) hue-rotate(190deg)', icon: '🎬', grad: 'linear-gradient(135deg,#0d1a3d,#0d2e3d)', color: '#7dd3fc' },
  { id: 'cinema-warm', name: 'سينما دافئة', filter: 'contrast(1.2) saturate(1.3) hue-rotate(10deg) brightness(1.05)', icon: '🎥', grad: 'linear-gradient(135deg,#2d1000,#1a0a00)', color: '#fb923c' },
  { id: 'blockbuster', name: 'بلوكباستر', filter: 'contrast(1.3) saturate(1.5) brightness(1.1)', icon: '🎞️', grad: 'linear-gradient(135deg,#1a001a,#0d000d)', color: '#c084fc' },
  { id: 'horror', name: 'رعب', filter: 'contrast(1.5) saturate(0.3) brightness(0.7) hue-rotate(10deg)', icon: '😱', grad: 'linear-gradient(135deg,#0d0000,#1a0000)', color: '#ef4444' },
  { id: 'action', name: 'أكشن', filter: 'contrast(1.4) saturate(1.8) brightness(1.15)', icon: '💥', grad: 'linear-gradient(135deg,#1a0500,#0d0200)', color: '#f97316' },
  { id: 'romance', name: 'رومانسي', filter: 'saturate(1.4) brightness(1.2) hue-rotate(330deg)', icon: '💕', grad: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f472b6' },
  { id: 'sci-fi', name: 'خيال علمي', filter: 'brightness(1.1) saturate(1.8) hue-rotate(180deg)', icon: '🚀', grad: 'linear-gradient(135deg,#001a1a,#0d002e)', color: '#22d3ee' },
  { id: 'documentary', name: 'وثائقي', filter: 'contrast(1.1) saturate(0.9) brightness(0.95)', icon: '📽️', grad: 'linear-gradient(135deg,#1a1200,#1a1a0d)', color: '#a3a347' },
];

const GLITCH_EFFECTS = [
  { id: 'vhs', name: 'VHS', filter: 'contrast(1.2) saturate(1.5)', icon: '📼', grad: 'linear-gradient(135deg,#0a0a1e,#1e0a0a)', color: '#4ade80' },
  { id: 'scanlines', name: 'خطوط ماسح', filter: 'brightness(0.85) contrast(1.15)', icon: '📺', grad: 'linear-gradient(135deg,#0a0a0a,#1a1a1a)', color: '#a0a0a0' },
  { id: 'rgb-split', name: 'انقسام RGB', filter: 'saturate(2) contrast(1.3)', icon: '🔴', grad: 'linear-gradient(135deg,#1a0000,#00001a)', color: '#f43f5e' },
  { id: 'pixel', name: 'بكسل', filter: 'contrast(1.5) brightness(1.1)', icon: '🕹️', grad: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#34d399' },
  { id: 'noise', name: 'تشويش', filter: 'contrast(1.1) brightness(1.05)', icon: '📡', grad: 'linear-gradient(135deg,#1a1a1a,#0a0a0a)', color: '#94a3b8' },
  { id: 'hologram', name: 'هولوغرام', filter: 'brightness(1.4) saturate(2) hue-rotate(180deg)', icon: '💠', grad: 'linear-gradient(135deg,#001a2e,#0d001a)', color: '#67e8f9' },
  { id: 'datamosh', name: 'داتاموش', filter: 'saturate(3) hue-rotate(45deg) contrast(1.4)', icon: '🌀', grad: 'linear-gradient(135deg,#1a0030,#300a00)', color: '#d946ef' },
  { id: 'double-vision', name: 'رؤية مزدوجة', filter: 'blur(2px) brightness(1.2) saturate(1.5)', icon: '👀', grad: 'linear-gradient(135deg,#0d0030,#30000d)', color: '#a78bfa' },
];

const LIGHT_EFFECTS = [
  { id: 'golden-hour', name: 'الساعة الذهبية', filter: 'brightness(1.3) sepia(0.4) saturate(1.6)', icon: '🌅', grad: 'linear-gradient(135deg,#1a0800,#2e1400)', color: '#f59e0b' },
  { id: 'blue-hour', name: 'الساعة الزرقاء', filter: 'brightness(0.8) saturate(1.5) hue-rotate(210deg)', icon: '🌆', grad: 'linear-gradient(135deg,#0a0d1a,#0a1020)', color: '#93c5fd' },
  { id: 'overexposed', name: 'تعرض زائد', filter: 'brightness(1.8) contrast(0.85)', icon: '☀️', grad: 'linear-gradient(135deg,#fff,#e0e0e0)', color: '#fde68a' },
  { id: 'underexposed', name: 'تعرض ناقص', filter: 'brightness(0.5) contrast(1.2)', icon: '🌑', grad: 'linear-gradient(135deg,#050505,#0a0a0a)', color: '#374151' },
  { id: 'backlit', name: 'خلفية مضيئة', filter: 'brightness(0.7) contrast(1.4) saturate(0.8)', icon: '💡', grad: 'linear-gradient(135deg,#0a0000,#000a0a)', color: '#fbbf24' },
  { id: 'sidelit', name: 'إضاءة جانبية', filter: 'brightness(1.1) contrast(1.3) saturate(1.2)', icon: '🔦', grad: 'linear-gradient(135deg,#1a1a00,#0a0a00)', color: '#e9d96b' },
  { id: 'neon-lit', name: 'إضاءة نيون', filter: 'brightness(1.4) saturate(2.5) contrast(1.1)', icon: '🌃', grad: 'linear-gradient(135deg,#0d001a,#001a0d)', color: '#f0abfc' },
  { id: 'candle', name: 'ضوء شمعة', filter: 'brightness(0.9) sepia(0.6) saturate(1.8)', icon: '🕯️', grad: 'linear-gradient(135deg,#1a0a00,#0d0500)', color: '#f97316' },
];

const NATURE_EFFECTS = [
  { id: 'forest', name: 'غابة', filter: 'brightness(0.85) saturate(1.8) hue-rotate(100deg)', icon: '🌲', grad: 'linear-gradient(135deg,#0a1a00,#001a0a)', color: '#16a34a' },
  { id: 'ocean', name: 'محيط', filter: 'brightness(0.9) saturate(2) hue-rotate(190deg)', icon: '🌊', grad: 'linear-gradient(135deg,#00101a,#00081a)', color: '#0ea5e9' },
  { id: 'desert', name: 'صحراء', filter: 'brightness(1.2) sepia(0.5) saturate(1.6)', icon: '🏜️', grad: 'linear-gradient(135deg,#1a1000,#2e1c00)', color: '#b45309' },
  { id: 'snow', name: 'ثلوج', filter: 'brightness(1.3) saturate(0.6) contrast(0.9)', icon: '❄️', grad: 'linear-gradient(135deg,#e0e8f0,#d0dce8)', color: '#bae6fd' },
  { id: 'autumn', name: 'خريف', filter: 'brightness(1.1) sepia(0.3) hue-rotate(15deg) saturate(1.8)', icon: '🍂', grad: 'linear-gradient(135deg,#1a0a00,#2e1400)', color: '#ea580c' },
  { id: 'spring', name: 'ربيع', filter: 'brightness(1.2) saturate(1.6) hue-rotate(80deg)', icon: '🌸', grad: 'linear-gradient(135deg,#0a1a00,#1a000a)', color: '#86efac' },
  { id: 'storm', name: 'عاصفة', filter: 'brightness(0.7) contrast(1.4) saturate(0.8)', icon: '⛈️', grad: 'linear-gradient(135deg,#0a0a0a,#101010)', color: '#6b7280' },
  { id: 'fog', name: 'ضباب', filter: 'brightness(1.1) contrast(0.8) saturate(0.7)', icon: '🌫️', grad: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)', color: '#9ca3af' },
];

const VINTAGE_EFFECTS = [
  { id: 'vintage-1920', name: 'عشرينات', filter: 'grayscale(0.8) contrast(1.3) brightness(0.9) sepia(0.3)', icon: '📷', grad: 'linear-gradient(135deg,#1a1400,#100e00)', color: '#a8956e' },
  { id: 'vintage-1950', name: 'خمسينات', filter: 'sepia(0.6) contrast(1.2) brightness(1.05) saturate(1.3)', icon: '📺', grad: 'linear-gradient(135deg,#1a1200,#1a1000)', color: '#c9a96e' },
  { id: 'vintage-1970', name: 'سبعينات', filter: 'sepia(0.4) saturate(1.8) hue-rotate(15deg) brightness(1.1)', icon: '🎸', grad: 'linear-gradient(135deg,#1a0800,#1a0a00)', color: '#d97706' },
  { id: 'vintage-1980', name: 'ثمانينات', filter: 'contrast(1.3) saturate(2) brightness(1.1)', icon: '💿', grad: 'linear-gradient(135deg,#1a0025,#00001a)', color: '#e879f9' },
  { id: 'vintage-1990', name: 'تسعينات', filter: 'contrast(1.1) saturate(1.5) brightness(1.05)', icon: '📟', grad: 'linear-gradient(135deg,#001a00,#1a0000)', color: '#34d399' },
  { id: 'polaroid', name: 'بولارويد', filter: 'brightness(1.15) contrast(0.9) saturate(0.8) sepia(0.15)', icon: '🖼️', grad: 'linear-gradient(135deg,#f0e8d8,#e8dcc8)', color: '#a89060' },
  { id: 'daguerreotype', name: 'داغيروتيب', filter: 'grayscale(0.95) contrast(1.5) brightness(0.8) sepia(0.4)', icon: '🏛️', grad: 'linear-gradient(135deg,#0a0a00,#1a1400)', color: '#8b7355' },
  { id: 'film-grain', name: 'حبوب الفيلم', filter: 'contrast(1.1) brightness(0.95) saturate(0.9)', icon: '🎞️', grad: 'linear-gradient(135deg,#101010,#1a1a1a)', color: '#6b7280' },
];

const HUE_EFFECTS = [
  { id: 'hue-30', name: 'دوران اللون 30°', filter: 'hue-rotate(30deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a0a00,#0a1a00)', color: '#f97316' },
  { id: 'hue-60', name: 'دوران اللون 60°', filter: 'hue-rotate(60deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a1800,#0a1a00)', color: '#eab308' },
  { id: 'hue-90', name: 'دوران اللون 90°', filter: 'hue-rotate(90deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#001a00,#001a0a)', color: '#22c55e' },
  { id: 'hue-120', name: 'دوران اللون 120°', filter: 'hue-rotate(120deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#001a0a,#001a1a)', color: '#14b8a6' },
  { id: 'hue-150', name: 'دوران اللون 150°', filter: 'hue-rotate(150deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#001a1a,#0a001a)', color: '#06b6d4' },
  { id: 'hue-180', name: 'دوران اللون 180°', filter: 'hue-rotate(180deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#0a001a,#1a001a)', color: '#6366f1' },
  { id: 'hue-210', name: 'دوران اللون 210°', filter: 'hue-rotate(210deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a001a,#1a0010)', color: '#a855f7' },
  { id: 'hue-240', name: 'دوران اللون 240°', filter: 'hue-rotate(240deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a0030,#1a0010)', color: '#c084fc' },
  { id: 'hue-270', name: 'دوران اللون 270°', filter: 'hue-rotate(270deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a001a,#2a0030)', color: '#e879f9' },
  { id: 'hue-300', name: 'دوران اللون 300°', filter: 'hue-rotate(300deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#2a0025,#1a0000)', color: '#f472b6' },
  { id: 'hue-330', name: 'دوران اللون 330°', filter: 'hue-rotate(330deg) saturate(1.3)', icon: '🌈', grad: 'linear-gradient(135deg,#1a0000,#2e0a00)', color: '#fb7185' },
];

const BLEND_EFFECTS = [
  { id: 'overlay-purple', name: 'طبقة بنفسجية', filter: 'brightness(1.1) saturate(1.5) hue-rotate(270deg)', icon: '🔮', grad: 'linear-gradient(135deg,#1a0030,#000020)', color: '#7c3aed' },
  { id: 'overlay-gold', name: 'طبقة ذهبية', filter: 'brightness(1.2) saturate(1.8) sepia(0.4)', icon: '🥇', grad: 'linear-gradient(135deg,#1a0e00,#2e1800)', color: '#d97706' },
  { id: 'overlay-ice', name: 'طبقة جليدية', filter: 'brightness(1.1) saturate(0.8) hue-rotate(200deg)', icon: '🧊', grad: 'linear-gradient(135deg,#001a2e,#00102e)', color: '#7dd3fc' },
  { id: 'overlay-fire', name: 'طبقة نارية', filter: 'brightness(1.3) saturate(2) hue-rotate(5deg)', icon: '🔥', grad: 'linear-gradient(135deg,#1a0500,#2e0a00)', color: '#f97316' },
  { id: 'overlay-smoke', name: 'طبقة دخانية', filter: 'brightness(0.85) contrast(0.9) saturate(0.6)', icon: '💨', grad: 'linear-gradient(135deg,#1e1e1e,#151515)', color: '#9ca3af' },
  { id: 'overlay-dream', name: 'طبقة حلمية', filter: 'brightness(1.3) contrast(0.8) saturate(1.4) blur(0.5px)', icon: '💭', grad: 'linear-gradient(135deg,#1a1040,#1a0030)', color: '#a78bfa' },
  { id: 'overlay-matrix', name: 'طبقة ماتريكس', filter: 'brightness(1.2) saturate(2) hue-rotate(120deg) contrast(1.2)', icon: '🟩', grad: 'linear-gradient(135deg,#001a00,#002000)', color: '#4ade80' },
  { id: 'overlay-cyberpunk', name: 'سايبربانك', filter: 'brightness(1.2) saturate(2.5) contrast(1.2)', icon: '🤖', grad: 'linear-gradient(135deg,#0d0020,#00200d)', color: '#f0abfc' },
];

const SHADOW_EFFECTS = [
  { id: 'shadow-dark', name: 'ظل داكن', filter: 'brightness(0.75) contrast(1.15)', icon: '🌑', grad: 'radial-gradient(circle,#1a1a1a,#000)', color: '#374151' },
  { id: 'shadow-soft', name: 'ظل ناعم', filter: 'brightness(0.85) contrast(1.05)', icon: '🌘', grad: 'radial-gradient(circle,#2a2a2a,#0d0d0d)', color: '#6b7280' },
  { id: 'shadow-dramatic', name: 'ظل درامي', filter: 'brightness(0.6) contrast(1.3)', icon: '⬛', grad: 'radial-gradient(circle,#1a1a1a,#000)', color: '#111827' },
  { id: 'shadow-vignette', name: 'تعتيم الحواف', filter: 'brightness(0.8) contrast(1.2)', icon: '🖼️', grad: 'radial-gradient(circle,#2e2e2e,#000)', color: '#374151' },
  { id: 'shadow-glow', name: 'ظل متوهج', filter: 'brightness(1.3) contrast(1.1) saturate(1.5)', icon: '✨', grad: 'radial-gradient(circle,#1a1040,#0a0020)', color: '#7c3aed' },
];

const GEOMETRIC_EFFECTS = [
  { id: 'triangle-up', name: 'مثلث علوي', filter: 'contrast(1.3) brightness(1.1)', icon: '▲', grad: 'linear-gradient(0deg,#0a0a1a,#1a1a3d)', color: '#818cf8' },
  { id: 'diamond', name: 'ماسي', filter: 'contrast(1.4) brightness(1.2) saturate(1.3)', icon: '💎', grad: 'linear-gradient(45deg,#0a1a3d,#3d0a1a)', color: '#67e8f9' },
  { id: 'wave', name: 'موجي', filter: 'brightness(1.1) saturate(1.6) hue-rotate(180deg)', icon: '〰️', grad: 'linear-gradient(135deg,#00103d,#00300d)', color: '#34d399' },
  { id: 'spiral', name: 'حلزوني', filter: 'saturate(2) hue-rotate(30deg) brightness(1.1)', icon: '🌀', grad: 'linear-gradient(135deg,#1a001a,#1a1a00)', color: '#f0abfc' },
  { id: 'fractal', name: 'كسوري', filter: 'contrast(1.5) saturate(1.8) brightness(1.05)', icon: '🔷', grad: 'linear-gradient(135deg,#001a3d,#3d001a)', color: '#38bdf8' },
];

const COSMIC_EFFECTS = [
  { id: 'galaxy', name: 'مجرة', filter: 'brightness(1.2) saturate(2) hue-rotate(230deg)', icon: '🌌', grad: 'linear-gradient(135deg,#000020,#00001a)', color: '#7c3aed' },
  { id: 'nebula', name: 'سديم', filter: 'brightness(1.3) saturate(2.5) hue-rotate(270deg)', icon: '🌠', grad: 'linear-gradient(135deg,#0d0020,#00100d)', color: '#e879f9' },
  { id: 'aurora', name: 'أضواء قطبية', filter: 'brightness(1.4) saturate(2.5) hue-rotate(150deg)', icon: '🌈', grad: 'linear-gradient(135deg,#001a0d,#0d001a)', color: '#4ade80' },
  { id: 'solar-flare', name: 'لهب شمسي', filter: 'brightness(1.5) saturate(2) hue-rotate(20deg)', icon: '☀️', grad: 'linear-gradient(135deg,#1a0800,#2e1400)', color: '#f97316' },
  { id: 'cosmic-dust', name: 'غبار كوني', filter: 'brightness(0.9) saturate(1.4) contrast(1.1)', icon: '✨', grad: 'linear-gradient(135deg,#05051a,#0d0520)', color: '#a78bfa' },
  { id: 'supernova', name: 'سوبرنوفا', filter: 'brightness(1.6) saturate(3) contrast(1.2)', icon: '💥', grad: 'linear-gradient(135deg,#1a0000,#00001a)', color: '#fb923c' },
  { id: 'black-hole', name: 'ثقب أسود', filter: 'brightness(0.4) contrast(1.8) saturate(0.5)', icon: '⚫', grad: 'radial-gradient(circle,#0a0a0a,#000)', color: '#374151' },
  { id: 'starfield', name: 'حقل نجوم', filter: 'brightness(1.1) contrast(1.3) saturate(1.5)', icon: '⭐', grad: 'linear-gradient(135deg,#000010,#00000a)', color: '#fde68a' },
];

function buildEffects(): EffectItem[] {
  const items: EffectItem[] = [];

  // 1. Blur variations (5 × 5 = 25)
  const blurSizes = [1, 2, 4, 6, 10];
  const blurNames = ['خفيف جداً', 'خفيف', 'متوسط', 'قوي', 'شديد'];
  blurSizes.forEach((size, i) => {
    COLOR_PAIRS.slice(0, 5).forEach((cp, j) => {
      items.push({
        id: `blur-${i}-${j}`,
        name: `ضبابية ${blurNames[i]} ${j + 1}`,
        category: 'بصري',
        icon: '🌫️',
        description: `ضبابية ${blurNames[i]} بشدة ${size}px`,
        cssFilter: `blur(${size}px)`,
        thumbGradient: `linear-gradient(135deg,${cp[2]},${cp[1]})`,
        color: cp[0],
      });
    });
  });

  // 2. Glow effects × intensity (8 × 5 = 40)
  BASE_GLOW.forEach(g => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${g.id}-${intensity.id}`,
        name: `${g.name} ${intensity.name}`,
        category: 'ضوئي',
        icon: g.icon,
        description: `${g.name} بشدة ${intensity.name}`,
        cssFilter: g.filter,
        thumbGradient: g.grad,
        color: g.color,
        isTrending: intensity.id === 'strong',
      });
    });
  });

  // 3. Animation effects × speed (7 × 5 = 35)
  ANIMATION_BASES.forEach(anim => {
    SPEEDS.forEach(speed => {
      const seconds = (speed.multiplier).toFixed(1);
      items.push({
        id: `${anim.id}-${speed.id}`,
        name: `${anim.name} ${speed.name}`,
        category: 'حركي',
        icon: anim.icon,
        description: `${anim.name} بسرعة ${speed.name}`,
        cssAnimation: anim.anim.replace('{s}', seconds),
        thumbGradient: anim.grad,
        color: anim.color,
        isTrending: speed.id === 'normal',
      });
    });
  });

  // 4. Creative effects × variations (8 × 5 = 40)
  CREATIVE_BASES.forEach(c => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${c.id}-${intensity.id}`,
        name: `${c.name} ${intensity.name}`,
        category: 'إبداعي',
        icon: c.icon,
        description: `${c.name} بكثافة ${intensity.name}`,
        cssFilter: c.filter,
        thumbGradient: c.grad,
        color: c.color,
        isNew: intensity.id === 'ultra',
      });
    });
  });

  // 5. Film effects × color grade (10 × 3 = 30)
  FILM_EFFECTS.forEach(f => {
    ['عادي', 'محسّن', 'مكثّف'].forEach((v, vi) => {
      const brightMod = 1 + vi * 0.05;
      items.push({
        id: `${f.id}-v${vi}`,
        name: `${f.name} ${v}`,
        category: 'سينمائي',
        icon: f.icon,
        description: `${f.name} (${v})`,
        cssFilter: `${f.filter} brightness(${brightMod})`,
        thumbGradient: f.grad,
        color: f.color,
      });
    });
  });

  // 6. Glitch effects × intensity (8 × 5 = 40)
  GLITCH_EFFECTS.forEach(g => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${g.id}-${intensity.id}`,
        name: `${g.name} ${intensity.name}`,
        category: 'رقمي',
        icon: g.icon,
        description: `${g.name} بشدة ${intensity.name}`,
        cssFilter: g.filter,
        thumbGradient: g.grad,
        color: g.color,
        isNew: true,
      });
    });
  });

  // 7. Light effects × color temp (8 × 4 = 32)
  LIGHT_EFFECTS.forEach(l => {
    ['بارد', 'محايد', 'دافئ', 'ساخن'].forEach((t, ti) => {
      const hue = ti * 15;
      items.push({
        id: `${l.id}-${ti}`,
        name: `${l.name} ${t}`,
        category: 'ضوئي',
        icon: l.icon,
        description: `${l.name} بدرجة حرارة ${t}`,
        cssFilter: `${l.filter} hue-rotate(${hue}deg)`,
        thumbGradient: l.grad,
        color: l.color,
      });
    });
  });

  // 8. Nature effects × time of day (8 × 3 = 24)
  NATURE_EFFECTS.forEach(n => {
    ['صباح', 'ظهر', 'مساء'].forEach((t, ti) => {
      const bright = 0.8 + ti * 0.2;
      items.push({
        id: `${n.id}-${ti}`,
        name: `${n.name} ${t}`,
        category: 'طبيعي',
        icon: n.icon,
        description: `${n.name} في ${t}`,
        cssFilter: `${n.filter} brightness(${bright})`,
        thumbGradient: n.grad,
        color: n.color,
      });
    });
  });

  // 9. Vintage effects × fade level (8 × 4 = 32)
  VINTAGE_EFFECTS.forEach(v => {
    ['طازج', 'قديم', 'عتيق', 'أثري'].forEach((fade, fi) => {
      const sepia = fi * 0.15;
      items.push({
        id: `${v.id}-${fi}`,
        name: `${v.name} ${fade}`,
        category: 'قديم',
        icon: v.icon,
        description: `${v.name} - ${fade}`,
        cssFilter: `${v.filter} sepia(${sepia})`,
        thumbGradient: v.grad,
        color: v.color,
      });
    });
  });

  // 10. Hue effects × saturation (11 × 5 = 55)
  HUE_EFFECTS.forEach(h => {
    [0.5, 1.0, 1.5, 2.0, 2.5].forEach((sat, si) => {
      items.push({
        id: `${h.id}-sat${si}`,
        name: `${h.name} إشباع ${si + 1}`,
        category: 'لوني',
        icon: h.icon,
        description: `${h.name} بإشباع ${sat}`,
        cssFilter: `hue-rotate(${h.id.split('-')[1]}deg) saturate(${sat})`,
        thumbGradient: h.grad,
        color: h.color,
      });
    });
  });

  // 11. Blend/overlay effects × blend level (8 × 5 = 40)
  BLEND_EFFECTS.forEach(b => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${b.id}-${intensity.id}`,
        name: `${b.name} ${intensity.name}`,
        category: 'غلاف',
        icon: b.icon,
        description: `${b.name} بكثافة ${intensity.name}`,
        cssFilter: b.filter,
        thumbGradient: b.grad,
        color: b.color,
      });
    });
  });

  // 12. Shadow effects × depth (5 × 5 = 25)
  SHADOW_EFFECTS.forEach(s => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${s.id}-${intensity.id}`,
        name: `${s.name} ${intensity.name}`,
        category: 'ظلال',
        icon: s.icon,
        description: `${s.name} بعمق ${intensity.name}`,
        cssFilter: s.filter,
        thumbGradient: s.grad,
        color: s.color,
      });
    });
  });

  // 13. Geometric effects × variation (5 × 4 = 20)
  GEOMETRIC_EFFECTS.forEach(g => {
    INTENSITIES.slice(0, 4).forEach(intensity => {
      items.push({
        id: `${g.id}-${intensity.id}`,
        name: `${g.name} ${intensity.name}`,
        category: 'هندسي',
        icon: g.icon,
        description: `${g.name} بشدة ${intensity.name}`,
        cssFilter: g.filter,
        thumbGradient: g.grad,
        color: g.color,
        isNew: true,
      });
    });
  });

  // 14. Cosmic effects × 5 variations (8 × 5 = 40)
  COSMIC_EFFECTS.forEach(c => {
    INTENSITIES.forEach(intensity => {
      items.push({
        id: `${c.id}-${intensity.id}`,
        name: `${c.name} ${intensity.name}`,
        category: 'كوني',
        icon: c.icon,
        description: `${c.name} بشدة ${intensity.name}`,
        cssFilter: c.filter,
        thumbGradient: c.grad,
        color: c.color,
        isTrending: intensity.id === 'strong',
      });
    });
  });

  // 15. Extra contrast/brightness combos (5 × 5 × 4 = 100)
  const contrastLevels = [0.6, 0.8, 1.2, 1.5, 1.8];
  const brightLevels = [0.7, 0.9, 1.1, 1.3, 1.5];
  contrastLevels.forEach((c, ci) => {
    brightLevels.forEach((b, bi) => {
      if (items.length < 950) {
        const cat = EFFECT_CATEGORIES[Math.floor((ci * 5 + bi) % EFFECT_CATEGORIES.length)];
        items.push({
          id: `cb-${ci}-${bi}`,
          name: `تباين ${c} سطوع ${b}`,
          category: cat,
          icon: b > 1 ? '☀️' : '🌑',
          description: `تباين ${c} × سطوع ${b}`,
          cssFilter: `contrast(${c}) brightness(${b})`,
          thumbGradient: `linear-gradient(135deg, hsl(${ci * 60}deg 50% 10%), hsl(${bi * 60}deg 50% 5%))`,
          color: `hsl(${(ci * 60 + bi * 30) % 360}deg 60% 60%)`,
        });
      }
    });
  });

  // 16. Saturation variants (10 levels × extra combos)
  [0.1, 0.2, 0.4, 0.6, 0.8, 1.2, 1.4, 1.6, 1.8, 2.0, 2.5, 3.0].forEach((sat, si) => {
    if (items.length < 1000) {
      items.push({
        id: `sat-${si}`,
        name: `إشباع ${(sat * 100).toFixed(0)}%`,
        category: 'لوني',
        icon: sat > 1 ? '🎨' : '🩶',
        description: `إشباع الألوان ${(sat * 100).toFixed(0)}%`,
        cssFilter: `saturate(${sat})`,
        thumbGradient: sat > 1
          ? `linear-gradient(135deg, hsl(${si * 30}deg 80% 15%), hsl(${si * 30 + 60}deg 80% 10%))`
          : 'linear-gradient(135deg,#2a2a2a,#3a3a3a)',
        color: sat > 1 ? `hsl(${si * 30}deg 80% 60%)` : '#6b7280',
      });
    }
  });

  // Pad to 1000 if needed with generated combos
  let padIdx = 0;
  while (items.length < 1000) {
    const hue = (padIdx * 37) % 360;
    const sat = 1 + (padIdx % 5) * 0.4;
    const bright = 0.8 + (padIdx % 4) * 0.15;
    const cat = EFFECT_CATEGORIES[padIdx % EFFECT_CATEGORIES.length];
    items.push({
      id: `gen-${padIdx}`,
      name: `تأثير مخصص ${padIdx + 1}`,
      category: cat,
      icon: ['✨', '🎨', '💫', '🌟', '⚡', '🔮', '🌈', '💥'][padIdx % 8],
      description: `تأثير لوني مخصص ${padIdx + 1}`,
      cssFilter: `hue-rotate(${hue}deg) saturate(${sat}) brightness(${bright})`,
      thumbGradient: `linear-gradient(${padIdx * 15}deg, hsl(${hue}deg 60% 10%), hsl(${(hue + 60) % 360}deg 60% 5%))`,
      color: `hsl(${hue}deg 70% 60%)`,
    });
    padIdx++;
  }

  return items;
}

export const EFFECTS_DB: EffectItem[] = buildEffects();

export const EFFECT_CATEGORIES_LIST = [...new Set(EFFECTS_DB.map(e => e.category))];
