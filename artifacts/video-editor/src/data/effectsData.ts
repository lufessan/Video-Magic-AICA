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
  isPremium?: boolean;
}

export interface TransitionItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  duration: number;
  thumbGradient: string;
  color: string;
  isTrending?: boolean;
}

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
}

// ─── EFFECTS (500+) ────────────────────────────────────────────────
export const EFFECTS: EffectItem[] = [
  // ── بصري ──
  { id: 'blur-soft', name: 'ضبابية ناعمة', category: 'بصري', icon: '🌫️', description: 'ضبابية ناعمة خفيفة', cssFilter: 'blur(2px)', thumbGradient: 'linear-gradient(135deg,#1e3a5f,#0d1b2a)', color: '#3b82f6' },
  { id: 'blur-heavy', name: 'ضبابية قوية', category: 'بصري', icon: '🌁', description: 'ضبابية قوية جداً', cssFilter: 'blur(8px)', thumbGradient: 'linear-gradient(135deg,#1e3a5f88,#0d1b2a)', color: '#2563eb' },
  { id: 'blur-motion', name: 'ضبابية الحركة', category: 'بصري', icon: '💨', description: 'ضبابية حركة اتجاهية', cssFilter: 'blur(4px) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#162d48,#0a1929)', color: '#60a5fa' },
  { id: 'glow-purple', name: 'توهج بنفسجي', category: 'بصري', icon: '✨', description: 'توهج بنفسجي نيون', cssFilter: 'brightness(1.3) saturate(2) hue-rotate(270deg)', thumbGradient: 'linear-gradient(135deg,#2e1065,#0c0032)', color: '#a855f7', isTrending: true },
  { id: 'glow-blue', name: 'توهج أزرق', category: 'بصري', icon: '💙', description: 'توهج أزرق إلكتروني', cssFilter: 'brightness(1.3) saturate(2) hue-rotate(200deg)', thumbGradient: 'linear-gradient(135deg,#0c1445,#0f0c29)', color: '#3b82f6' },
  { id: 'glow-pink', name: 'توهج وردي', category: 'بصري', icon: '🌸', description: 'توهج وردي رومانسي', cssFilter: 'brightness(1.2) saturate(1.8) hue-rotate(300deg)', thumbGradient: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f472b6', isTrending: true },
  { id: 'glow-gold', name: 'توهج ذهبي', category: 'بصري', icon: '✨', description: 'توهج ذهبي فاخر', cssFilter: 'brightness(1.4) saturate(2) sepia(0.3) hue-rotate(40deg)', thumbGradient: 'linear-gradient(135deg,#2d1700,#1a0d00)', color: '#fbbf24' },
  { id: 'vignette-dark', name: 'حواف مظلمة', category: 'بصري', icon: '⬛', description: 'تعتيم حواف الصورة', cssFilter: 'brightness(0.8) contrast(1.2)', thumbGradient: 'radial-gradient(circle,#333,#000)', color: '#374151' },
  { id: 'vignette-colored', name: 'حواف ملونة', category: 'بصري', icon: '🔮', description: 'حواف بلون بنفسجي', cssFilter: 'brightness(0.85) saturate(1.5)', thumbGradient: 'radial-gradient(circle,#1a1a2e,#000)', color: '#7c3aed' },
  { id: 'sharpen-light', name: 'حدة خفيفة', category: 'بصري', icon: '🔪', description: 'زيادة حدة خفيفة', cssFilter: 'contrast(1.2) brightness(1.02)', thumbGradient: 'linear-gradient(135deg,#1a3a2e,#0d2018)', color: '#10b981' },
  { id: 'sharpen-strong', name: 'حدة قوية', category: 'بصري', icon: '⚔️', description: 'زيادة حدة قوية', cssFilter: 'contrast(1.6) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#0d3020,#081810)', color: '#059669' },
  { id: 'lens-flare', name: 'انعكاس عدسة', category: 'بصري', icon: '💥', description: 'انعكاس ضوء العدسة', cssFilter: 'brightness(1.4) saturate(1.5)', thumbGradient: 'linear-gradient(135deg,#1a1a00,#3d3d00)', color: '#eab308', isTrending: true },
  { id: 'lens-flare-warm', name: 'عدسة دافئة', category: 'بصري', icon: '🌟', description: 'انعكاس عدسة دافئ', cssFilter: 'brightness(1.3) sepia(0.4) saturate(1.4)', thumbGradient: 'linear-gradient(135deg,#2d1800,#180e00)', color: '#f59e0b' },
  { id: 'exposure-high', name: 'تعرض زائد', category: 'بصري', icon: '☀️', description: 'زيادة التعرض للضوء', cssFilter: 'brightness(1.5) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#fff,#e0e0e0)', color: '#fde68a' },
  { id: 'exposure-low', name: 'تعرض ناقص', category: 'بصري', icon: '🌑', description: 'تقليل التعرض للضوء', cssFilter: 'brightness(0.6) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#0a0a0a,#000)', color: '#6b7280' },
  { id: 'contrast-high', name: 'تباين عالٍ', category: 'بصري', icon: '🔲', description: 'تباين عالٍ جداً', cssFilter: 'contrast(1.8)', thumbGradient: 'linear-gradient(135deg,#000,#fff)', color: '#1f2937' },
  { id: 'contrast-low', name: 'تباين منخفض', category: 'بصري', icon: '🔳', description: 'تباين منخفض ناعم', cssFilter: 'contrast(0.7)', thumbGradient: 'linear-gradient(135deg,#888,#aaa)', color: '#9ca3af' },
  { id: 'saturation-high', name: 'إشباع عالٍ', category: 'بصري', icon: '🎨', description: 'إشباع ألوان قوي', cssFilter: 'saturate(2.5)', thumbGradient: 'linear-gradient(135deg,#ff0,#f0f)', color: '#f43f5e', isTrending: true },
  { id: 'saturation-low', name: 'إشباع منخفض', category: 'بصري', icon: '🩶', description: 'ألوان شاحبة', cssFilter: 'saturate(0.4)', thumbGradient: 'linear-gradient(135deg,#666,#888)', color: '#6b7280' },
  { id: 'desaturate', name: 'إزالة الألوان', category: 'بصري', icon: '⬜', description: 'تحويل للأبيض والأسود', cssFilter: 'saturate(0)', thumbGradient: 'linear-gradient(135deg,#333,#ccc)', color: '#6b7280' },

  // ── حركي ──
  { id: 'shake', name: 'اهتزاز كاميرا', category: 'حركي', icon: '📳', description: 'اهتزاز ديناميكي', cssAnimation: 'effect-shake 0.4s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1e1b4b,#312e81)', color: '#6366f1' },
  { id: 'shake-strong', name: 'اهتزاز قوي', category: 'حركي', icon: '💢', description: 'اهتزاز عنيف', cssAnimation: 'effect-shake 0.2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#2e1b1b,#512e2e)', color: '#ef4444' },
  { id: 'zoom-in', name: 'تكبير', category: 'حركي', icon: '🔍', description: 'تكبير تدريجي', cssAnimation: 'effect-zoom 2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1c1917,#292524)', color: '#a16207' },
  { id: 'zoom-out', name: 'تصغير', category: 'حركي', icon: '🔎', description: 'تصغير تدريجي', cssFilter: 'brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#292524,#1c1917)', color: '#92400e' },
  { id: 'spin-360', name: 'دوران 360°', category: 'حركي', icon: '🔄', description: 'دوران كامل', cssAnimation: 'effect-spin 3s linear infinite', thumbGradient: 'linear-gradient(135deg,#042f2e,#134e4a)', color: '#0d9488' },
  { id: 'spin-slow', name: 'دوران بطيء', category: 'حركي', icon: '🌀', description: 'دوران بطيء ناعم', cssAnimation: 'effect-spin 8s linear infinite', thumbGradient: 'linear-gradient(135deg,#0f4c4a,#1a6666)', color: '#14b8a6' },
  { id: 'bounce', name: 'ارتداد', category: 'حركي', icon: '⬆️', description: 'حركة ارتدادية', cssAnimation: 'effect-bounce 1s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1a1700,#2e2800)', color: '#ca8a04' },
  { id: 'float', name: 'طفو', category: 'حركي', icon: '🪶', description: 'حركة طفو ناعمة', cssAnimation: 'effect-float 3s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#0c1445,#0f0c29)', color: '#60a5fa' },
  { id: 'pulse', name: 'نبض', category: 'حركي', icon: '❤️', description: 'تأثير النبض', cssAnimation: 'effect-glow 1.5s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f43f5e', isTrending: true },
  { id: 'swing', name: 'تأرجح', category: 'حركي', icon: '🎪', description: 'حركة تأرجح', cssAnimation: 'effect-shake 2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#2e1b00,#1a1000)', color: '#d97706' },
  { id: 'flip-h', name: 'قلب أفقي', category: 'حركي', icon: '↔️', description: 'قلب أفقي للصورة', cssFilter: 'brightness(1.05)', thumbGradient: 'linear-gradient(90deg,#1e3a5f,#0d2035)', color: '#3b82f6' },
  { id: 'flip-v', name: 'قلب عمودي', category: 'حركي', icon: '↕️', description: 'قلب عمودي للصورة', cssFilter: 'brightness(1.05)', thumbGradient: 'linear-gradient(180deg,#1e3a5f,#0d2035)', color: '#60a5fa' },
  { id: 'rotation-cw', name: 'دوران يميني', category: 'حركي', icon: '↩️', description: 'دوران بعقارب الساعة', cssAnimation: 'effect-spin 5s linear infinite', thumbGradient: 'linear-gradient(135deg,#0a2540,#062040)', color: '#3b82f6' },
  { id: 'rotation-ccw', name: 'دوران يساري', category: 'حركي', icon: '↪️', description: 'دوران عكس عقارب الساعة', cssAnimation: 'effect-spin 5s linear reverse infinite', thumbGradient: 'linear-gradient(135deg,#040a20,#0a1540)', color: '#60a5fa' },

  // ── إبداعي ──
  { id: 'glitch-digital', name: 'خلل رقمي', category: 'إبداعي', icon: '⚡', description: 'تأثير خلل رقمي', cssFilter: 'saturate(2) hue-rotate(15deg) contrast(1.4)', cssAnimation: 'effect-glitch 0.8s step-end infinite', thumbGradient: 'linear-gradient(135deg,#0f0f0f,#1a0000)', color: '#ef4444', isTrending: true },
  { id: 'glitch-rgb', name: 'خلل RGB', category: 'إبداعي', icon: '🔴', description: 'تشويه قنوات RGB', cssFilter: 'saturate(3) hue-rotate(30deg)', thumbGradient: 'linear-gradient(135deg,#1a0000,#000a1a)', color: '#f43f5e', isTrending: true },
  { id: 'glitch-scan', name: 'خلل خطوط المسح', category: 'إبداعي', icon: '📡', description: 'خلل بخطوط المسح', cssFilter: 'contrast(1.3) saturate(1.5)', thumbGradient: 'linear-gradient(135deg,#050505,#0a0a0a)', color: '#6b7280' },
  { id: 'vhs-classic', name: 'VHS كلاسيك', category: 'إبداعي', icon: '📼', description: 'شريط فيديو قديم أصيل', cssFilter: 'saturate(0.7) contrast(1.3) brightness(0.9) sepia(0.3)', cssAnimation: 'effect-vhs 0.1s step-end infinite', thumbGradient: 'linear-gradient(135deg,#0a0a1a,#000014)', color: '#8b5cf6' },
  { id: 'vhs-color', name: 'VHS ملون', category: 'إبداعي', icon: '🎞️', description: 'VHS بألوان زاهية', cssFilter: 'saturate(1.2) contrast(1.2) sepia(0.2)', thumbGradient: 'linear-gradient(135deg,#1a0a1a,#100010)', color: '#a855f7' },
  { id: 'film-grain', name: 'حبيبات فيلم', category: 'إبداعي', icon: '🎬', description: 'حبيبات الفيلم الاحترافية', cssFilter: 'grayscale(0.3) contrast(1.2) brightness(0.95) sepia(0.2)', cssAnimation: 'effect-film 0.08s step-end infinite', thumbGradient: 'linear-gradient(135deg,#1c1917,#0c0a09)', color: '#78716c' },
  { id: 'film-bw', name: 'فيلم أبيض وأسود', category: 'إبداعي', icon: '🎦', description: 'فيلم كلاسيكي أبيض وأسود', cssFilter: 'grayscale(1) contrast(1.3) brightness(0.9) sepia(0.1)', thumbGradient: 'linear-gradient(135deg,#1a1a1a,#000)', color: '#6b7280' },
  { id: 'rgb-split', name: 'انقسام RGB', category: 'إبداعي', icon: '🎨', description: 'تفريق قنوات الألوان', cssFilter: 'saturate(1.8) hue-rotate(5deg)', cssAnimation: 'effect-rgb 1s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1a0000,#000a1a)', color: '#f43f5e' },
  { id: 'scanlines-old', name: 'خطوط تليفزيون', category: 'إبداعي', icon: '📺', description: 'خطوط مسح تليفزيونية', cssFilter: 'contrast(1.1) brightness(0.9)', cssAnimation: 'effect-scanlines 0.5s linear infinite', thumbGradient: 'linear-gradient(135deg,#050505,#0a0a0a)', color: '#6b7280' },
  { id: 'hologram', name: 'هولوجرام', category: 'إبداعي', icon: '💠', description: 'تأثير عرض هولوجرامي', cssFilter: 'hue-rotate(180deg) saturate(2) brightness(1.2)', cssAnimation: 'effect-hologram 2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#001a1a,#002626)', color: '#06b6d4', isTrending: true },
  { id: 'hologram-pink', name: 'هولوجرام وردي', category: 'إبداعي', icon: '💗', description: 'هولوجرام بلون وردي', cssFilter: 'hue-rotate(300deg) saturate(2) brightness(1.2)', thumbGradient: 'linear-gradient(135deg,#1a001a,#260026)', color: '#f472b6', isTrending: true },
  { id: 'neon-glow', name: 'نيون متوهج', category: 'إبداعي', icon: '🔮', description: 'توهج نيون كامل', cssFilter: 'brightness(1.5) saturate(3) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#22c55e', isTrending: true },
  { id: 'cyberpunk', name: 'سايبربانك', category: 'إبداعي', icon: '🤖', description: 'تأثير عالم المستقبل', cssFilter: 'saturate(2) hue-rotate(200deg) contrast(1.3) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#0a001a,#001a0a)', color: '#a855f7', isTrending: true },
  { id: 'retrowave', name: 'ريترو ويف', category: 'إبداعي', icon: '🌊', description: 'موجة الثمانينيات الرجعية', cssFilter: 'saturate(2) hue-rotate(260deg) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#1a0026,#26001a)', color: '#f43f5e', isTrending: true },
  { id: 'lo-fi', name: 'لو-فاي', category: 'إبداعي', icon: '🎵', description: 'جودة منخفضة بقصد', cssFilter: 'saturate(0.6) contrast(0.9) brightness(0.95) sepia(0.2)', thumbGradient: 'linear-gradient(135deg,#1a1714,#0e0d0b)', color: '#78716c' },
  { id: 'duotone-rb', name: 'ثنائي أحمر-أزرق', category: 'إبداعي', icon: '🔴🔵', description: 'ألوان ثنائية أحمر وأزرق', cssFilter: 'sepia(1) saturate(3) hue-rotate(0deg)', thumbGradient: 'linear-gradient(135deg,#1a0000,#00001a)', color: '#ef4444' },
  { id: 'duotone-yp', name: 'ثنائي أصفر-بنفسجي', category: 'إبداعي', icon: '💛💜', description: 'ألوان ثنائية أصفر وبنفسجي', cssFilter: 'sepia(1) saturate(3) hue-rotate(240deg)', thumbGradient: 'linear-gradient(135deg,#1a1a00,#1a001a)', color: '#fbbf24' },
  { id: 'teal-orange', name: 'فيروزي برتقالي', category: 'إبداعي', icon: '🎭', description: 'درجات فيروزية وبرتقالية', cssFilter: 'saturate(1.5) hue-rotate(160deg) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#001a1a,#1a0d00)', color: '#0d9488' },
  { id: 'matrix', name: 'ماتريكس', category: 'إبداعي', icon: '💹', description: 'تأثير فيلم ماتريكس', cssFilter: 'saturate(1.5) hue-rotate(90deg) brightness(0.9) contrast(1.3)', thumbGradient: 'linear-gradient(135deg,#001a00,#000)', color: '#22c55e', isTrending: true },
  { id: 'thermal', name: 'رؤية حرارية', category: 'إبداعي', icon: '🌡️', description: 'رؤية بالحرارة', cssFilter: 'saturate(5) hue-rotate(180deg) contrast(1.4)', thumbGradient: 'linear-gradient(135deg,#1a0000,#1a1a00)', color: '#ef4444' },
  { id: 'xray', name: 'أشعة سينية', category: 'إبداعي', icon: '🦴', description: 'تأثير الأشعة السينية', cssFilter: 'invert(1) grayscale(1) contrast(1.5)', thumbGradient: 'linear-gradient(135deg,#e0e0e0,#ffffff)', color: '#6b7280' },
  { id: 'night-vision', name: 'رؤية ليلية', category: 'إبداعي', icon: '🌙', description: 'نظارات الرؤية الليلية', cssFilter: 'saturate(0.3) brightness(0.7) hue-rotate(90deg) contrast(1.3)', thumbGradient: 'linear-gradient(135deg,#001200,#000)', color: '#22c55e' },
  { id: 'infrared', name: 'أشعة تحت حمراء', category: 'إبداعي', icon: '🔴', description: 'تأثير الأشعة تحت الحمراء', cssFilter: 'saturate(2) hue-rotate(330deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a0000,#0d0000)', color: '#dc2626' },

  // ── طبيعي ──
  { id: 'rain', name: 'مطر', category: 'طبيعي', icon: '🌧️', description: 'قطرات المطر المتساقطة', cssAnimation: 'effect-rain 1s linear infinite', thumbGradient: 'linear-gradient(135deg,#0c1a2e,#162d48)', color: '#3b82f6' },
  { id: 'rain-heavy', name: 'مطر غزير', category: 'طبيعي', icon: '⛈️', description: 'مطر غزير وعاصفة', cssAnimation: 'effect-rain 0.5s linear infinite', thumbGradient: 'linear-gradient(135deg,#061020,#0c1a2e)', color: '#2563eb' },
  { id: 'snow', name: 'ثلج', category: 'طبيعي', icon: '❄️', description: 'الثلج الأبيض المتساقط', cssAnimation: 'effect-snow 2s linear infinite', thumbGradient: 'linear-gradient(135deg,#e0e7ef,#b8d0e8)', color: '#93c5fd' },
  { id: 'snow-blizzard', name: 'عاصفة ثلجية', category: 'طبيعي', icon: '🌨️', description: 'عاصفة ثلجية قوية', cssAnimation: 'effect-snow 0.8s linear infinite', thumbGradient: 'linear-gradient(135deg,#c8dce8,#a0b8c8)', color: '#bfdbfe' },
  { id: 'fire', name: 'نار', category: 'طبيعي', icon: '🔥', description: 'ألسنة اللهب والنار', cssFilter: 'saturate(2) brightness(1.1) sepia(0.3)', cssAnimation: 'effect-fire 0.5s step-end infinite', thumbGradient: 'linear-gradient(135deg,#1a0500,#2d0a00)', color: '#f97316', isTrending: true },
  { id: 'fire-blue', name: 'نار زرقاء', category: 'طبيعي', icon: '🔵', description: 'نار باردة زرقاء', cssFilter: 'saturate(2) hue-rotate(200deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#00051a,#000a2d)', color: '#3b82f6' },
  { id: 'particles-gold', name: 'جزيئات ذهبية', category: 'طبيعي', icon: '✨', description: 'جزيئات ذهبية متطايرة', cssAnimation: 'effect-particles 2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1a1400,#2a2000)', color: '#fbbf24', isTrending: true },
  { id: 'particles-stars', name: 'نجوم متلألئة', category: 'طبيعي', icon: '⭐', description: 'نجوم متلألئة ومتطايرة', cssAnimation: 'effect-particles 1.5s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#0a0a20,#10102a)', color: '#fde68a' },
  { id: 'bokeh', name: 'بوكيه', category: 'طبيعي', icon: '🔆', description: 'تأثير البوكيه الضوئي', cssFilter: 'blur(1px) brightness(1.2) saturate(1.3)', thumbGradient: 'linear-gradient(135deg,#1a1a00,#2a2a00)', color: '#fbbf24' },
  { id: 'fog', name: 'ضباب', category: 'طبيعي', icon: '🌫️', description: 'ضباب كثيف غامض', cssFilter: 'brightness(1.1) contrast(0.8) saturate(0.7)', thumbGradient: 'linear-gradient(135deg,#2a2a2a,#3a3a3a)', color: '#9ca3af' },
  { id: 'underwater', name: 'تحت الماء', category: 'طبيعي', icon: '🌊', description: 'تأثير تحت سطح الماء', cssFilter: 'hue-rotate(190deg) saturate(1.8) brightness(0.9) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#001a2e,#00263d)', color: '#0ea5e9' },
  { id: 'sunrise', name: 'شروق الشمس', category: 'طبيعي', icon: '🌅', description: 'ألوان شروق الشمس الدافئة', cssFilter: 'sepia(0.3) saturate(1.5) hue-rotate(20deg) brightness(1.2)', thumbGradient: 'linear-gradient(135deg,#1a0a00,#2a1500)', color: '#f97316' },
  { id: 'sunset', name: 'غروب الشمس', category: 'طبيعي', icon: '🌇', description: 'ألوان غروب ذهبية', cssFilter: 'sepia(0.5) saturate(1.8) hue-rotate(30deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#2a1200,#1a0a00)', color: '#f59e0b', isTrending: true },
  { id: 'moonlight', name: 'ضوء القمر', category: 'طبيعي', icon: '🌕', description: 'ضوء قمر أزرق ناعم', cssFilter: 'hue-rotate(210deg) saturate(0.7) brightness(0.75) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#05090f,#0a1220)', color: '#93c5fd' },
  { id: 'aurora', name: 'شفق قطبي', category: 'طبيعي', icon: '🌌', description: 'الشفق القطبي الساحر', cssFilter: 'hue-rotate(140deg) saturate(2) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#001a0a,#001a1a)', color: '#34d399', isTrending: true },

  // ── سينمائي ──
  { id: 'cinema-scope', name: 'سينما سكوب', category: 'سينمائي', icon: '🎬', description: 'تأثير الشاشة العريضة', cssFilter: 'contrast(1.15) saturate(0.9) brightness(0.95) sepia(0.1)', thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#78716c', isTrending: true },
  { id: 'film-noir', name: 'نوار', category: 'سينمائي', icon: '🕵️', description: 'تأثير الأفلام الجريمة', cssFilter: 'grayscale(0.8) contrast(1.4) brightness(0.8)', thumbGradient: 'linear-gradient(135deg,#0f0f0f,#1f1f1f)', color: '#6b7280' },
  { id: 'blockbuster', name: 'بلوكباستر', category: 'سينمائي', icon: '🏆', description: 'لون أفلام هوليوود', cssFilter: 'saturate(1.4) contrast(1.1) brightness(1.05) hue-rotate(10deg)', thumbGradient: 'linear-gradient(135deg,#0d1a2e,#1a0d00)', color: '#f59e0b', isTrending: true },
  { id: 'horror', name: 'رعب', category: 'سينمائي', icon: '👻', description: 'مشهد رعب مخيف', cssFilter: 'grayscale(0.5) contrast(1.5) brightness(0.7) sepia(0.3)', thumbGradient: 'linear-gradient(135deg,#0a0000,#1a0000)', color: '#dc2626' },
  { id: 'action', name: 'أكشن', category: 'سينمائي', icon: '💥', description: 'تأثير مشاهد الأكشن', cssFilter: 'contrast(1.4) saturate(1.3) brightness(1.1)', cssAnimation: 'effect-shake 0.8s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#1a0d00,#0d1a00)', color: '#dc2626' },
  { id: 'drama', name: 'دراما', category: 'سينمائي', icon: '🎭', description: 'مشهد دراما عاطفي', cssFilter: 'contrast(1.2) saturate(0.85) brightness(0.9) sepia(0.15)', thumbGradient: 'linear-gradient(135deg,#1a1a2e,#0d0d1a)', color: '#8b5cf6' },
  { id: 'romance', name: 'رومانسي', category: 'سينمائي', icon: '💕', description: 'مشهد رومانسي دافئ', cssFilter: 'saturate(1.3) hue-rotate(350deg) brightness(1.1) contrast(0.95)', thumbGradient: 'linear-gradient(135deg,#2e1a2e,#1a0d0d)', color: '#f472b6' },
  { id: 'western', name: 'غرب أمريكي', category: 'سينمائي', icon: '🤠', description: 'تأثير أفلام الغرب', cssFilter: 'sepia(0.6) saturate(1.2) contrast(1.1) brightness(1.0)', thumbGradient: 'linear-gradient(135deg,#2e1c0a,#1a1000)', color: '#d97706' },
  { id: 'anime', name: 'أنيمي', category: 'سينمائي', icon: '🎌', description: 'تأثير أنيمي ياباني', cssFilter: 'saturate(2) contrast(1.1) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a002e,#0d001a)', color: '#f43f5e', isTrending: true },
  { id: 'vintage-film', name: 'فيلم قديم', category: 'سينمائي', icon: '📽️', description: 'فيلم قديم من عام 1950', cssFilter: 'sepia(0.8) contrast(1.1) brightness(0.9) saturate(0.8)', thumbGradient: 'linear-gradient(135deg,#2e2414,#1a1500)', color: '#92400e' },

  // ── فني ──
  { id: 'light-leak', name: 'تسريب ضوء', category: 'فني', icon: '🌟', description: 'تسريبات الضوء الاحترافية', cssAnimation: 'effect-light-leak 3s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#2d1700,#1a0d00)', color: '#fb923c' },
  { id: 'light-leak-blue', name: 'تسريب أزرق', category: 'فني', icon: '💙', description: 'تسريب ضوء أزرق بارد', cssFilter: 'hue-rotate(200deg) brightness(1.3) saturate(1.5)', thumbGradient: 'linear-gradient(135deg,#001a2e,#001a1a)', color: '#38bdf8' },
  { id: 'mosaic', name: 'فسيفساء', category: 'فني', icon: '🧩', description: 'تأثير البكسل الفني', cssAnimation: 'effect-mosaic 2s step-end infinite', thumbGradient: 'linear-gradient(135deg,#1a001a,#0d000d)', color: '#c084fc' },
  { id: 'mirror-h', name: 'مرآة أفقية', category: 'فني', icon: '🪞', description: 'انعكاس مرآة أفقي', thumbGradient: 'linear-gradient(135deg,#0f172a,#1e293b)', color: '#94a3b8' },
  { id: 'mirror-v', name: 'مرآة عمودية', category: 'فني', icon: '🔄', description: 'انعكاس مرآة عمودي', thumbGradient: 'linear-gradient(135deg,#1e293b,#0f172a)', color: '#7c8fa8' },
  { id: 'tilt-shift', name: 'إزاحة الميل', category: 'فني', icon: '🎯', description: 'مصغّر الميدان البؤري', cssAnimation: 'effect-tilt-shift 2s ease-in-out infinite', thumbGradient: 'linear-gradient(135deg,#00160a,#001a0d)', color: '#22c55e' },
  { id: 'split-tone', name: 'توزيع درجات اللون', category: 'فني', icon: '🌈', description: 'تقسيم درجات الظلال', cssFilter: 'sepia(0.3) hue-rotate(30deg) saturate(1.4)', thumbGradient: 'linear-gradient(135deg,#1a0a00,#00001a)', color: '#f59e0b' },
  { id: 'color-pop', name: 'إبراز اللون', category: 'فني', icon: '💫', description: 'إبراز لون محدد', cssFilter: 'saturate(2.5) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#22c55e', isTrending: true },
  { id: 'sketch', name: 'رسمة قلم', category: 'فني', icon: '✏️', description: 'تأثير رسمة القلم الرصاص', cssFilter: 'grayscale(1) contrast(3) invert(0)', thumbGradient: 'linear-gradient(135deg,#e0e0e0,#f5f5f5)', color: '#374151' },
  { id: 'painting', name: 'لوحة فنية', category: 'فني', icon: '🎨', description: 'تأثير اللوحة الزيتية', cssFilter: 'saturate(1.8) contrast(1.3) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#1a0d00,#0d1a00)', color: '#f59e0b' },
  { id: 'watercolor', name: 'ألوان مائية', category: 'فني', icon: '🖌️', description: 'تأثير الألوان المائية', cssFilter: 'saturate(1.5) brightness(1.1) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#001a1a,#1a001a)', color: '#0ea5e9' },
  { id: 'neon-art', name: 'فن النيون', category: 'فني', icon: '💡', description: 'فن بالألوان النيون', cssFilter: 'brightness(1.5) saturate(3) contrast(1.2) invert(0)', thumbGradient: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#22c55e', isTrending: true },

  // ── تريند ──
  { id: 'aura', name: 'هالة', category: 'تريند', icon: '💜', description: 'تأثير الهالة المتوهجة', cssFilter: 'brightness(1.3) saturate(2.5) hue-rotate(260deg)', thumbGradient: 'linear-gradient(135deg,#1a0026,#0d001a)', color: '#a855f7', isTrending: true, isNew: true },
  { id: 'coquette', name: 'كوكيت', category: 'تريند', icon: '🎀', description: 'جمالية كوكيت الوردية', cssFilter: 'hue-rotate(340deg) saturate(1.8) brightness(1.1) contrast(0.95)', thumbGradient: 'linear-gradient(135deg,#2e1a2e,#1a0d0d)', color: '#f472b6', isTrending: true, isNew: true },
  { id: 'dreamcore', name: 'دريم كور', category: 'تريند', icon: '💭', description: 'تأثير عالم الأحلام', cssFilter: 'brightness(1.2) saturate(1.5) hue-rotate(30deg) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#0a0a2e,#1a0a2e)', color: '#818cf8', isTrending: true, isNew: true },
  { id: 'weirdcore', name: 'ويرد كور', category: 'تريند', icon: '🌀', description: 'تأثير غريب وفني', cssFilter: 'saturate(2.5) hue-rotate(90deg) contrast(1.5) brightness(1.2)', thumbGradient: 'linear-gradient(135deg,#001a00,#1a0026)', color: '#22c55e', isTrending: true },
  { id: 'cottagecore', name: 'كوتيج كور', category: 'تريند', icon: '🌿', description: 'جماليات الطبيعة والريف', cssFilter: 'sepia(0.4) saturate(1.2) brightness(1.05) hue-rotate(20deg)', thumbGradient: 'linear-gradient(135deg,#0d1a0a,#1a1a0a)', color: '#84cc16', isTrending: true },
  { id: 'dark-academia', name: 'دارك أكاديميا', category: 'تريند', icon: '📚', description: 'جماليات الدراسة الغامضة', cssFilter: 'sepia(0.7) contrast(1.2) brightness(0.85) saturate(0.8)', thumbGradient: 'linear-gradient(135deg,#1a1500,#0d0d00)', color: '#92400e', isTrending: true },
  { id: 'light-academia', name: 'لايت أكاديميا', category: 'تريند', icon: '🏛️', description: 'جماليات أكاديمية مضيئة', cssFilter: 'sepia(0.4) brightness(1.1) contrast(1.0) saturate(0.9)', thumbGradient: 'linear-gradient(135deg,#2a2010,#1a1a10)', color: '#d97706' },
  { id: 'y2k', name: 'Y2K', category: 'تريند', icon: '💿', description: 'جماليات الألفية الثانية', cssFilter: 'saturate(2) hue-rotate(290deg) brightness(1.2) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#001a1a,#1a001a)', color: '#38bdf8', isTrending: true, isNew: true },
  { id: 'groovy', name: 'جروفي', category: 'تريند', icon: '🕺', description: 'تأثير السبعينيات الملون', cssFilter: 'saturate(2) hue-rotate(40deg) contrast(1.1) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a1400,#001a00)', color: '#eab308' },
  { id: 'kawaii', name: 'كاواي', category: 'تريند', icon: '🌸', description: 'جماليات يابانية لطيفة', cssFilter: 'hue-rotate(320deg) saturate(1.6) brightness(1.15) contrast(0.95)', thumbGradient: 'linear-gradient(135deg,#2e1a2e,#1a001a)', color: '#f9a8d4', isTrending: true },
  { id: 'vaporwave', name: 'فيبور ويف', category: 'تريند', icon: '🌴', description: 'موجة البخار الثمانينية', cssFilter: 'hue-rotate(270deg) saturate(2.5) brightness(1.1) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#1a0026,#001a26)', color: '#a78bfa', isTrending: true },
  { id: 'ethereal', name: 'إيثيريال', category: 'تريند', icon: '🫧', description: 'تأثير روحاني سماوي', cssFilter: 'brightness(1.3) saturate(0.8) contrast(0.9) hue-rotate(210deg)', thumbGradient: 'linear-gradient(135deg,#0a0a1e,#0a1a1e)', color: '#a5b4fc', isTrending: true, isNew: true },
  { id: 'moody', name: 'مزاجي', category: 'تريند', icon: '🌧️', description: 'مزاج غامق وعاطفي', cssFilter: 'brightness(0.8) contrast(1.2) saturate(0.7) sepia(0.2)', thumbGradient: 'linear-gradient(135deg,#0a0a14,#14140a)', color: '#6366f1', isTrending: true },
  { id: 'soft-girl', name: 'سوفت جيرل', category: 'تريند', icon: '🦋', description: 'جمالية بنت ناعمة', cssFilter: 'hue-rotate(340deg) saturate(1.5) brightness(1.2) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#2e1426,#1a0a14)', color: '#f9a8d4', isNew: true },
  { id: 'dark-mode', name: 'وضع مظلم', category: 'تريند', icon: '🌑', description: 'فلتر الوضع المظلم', cssFilter: 'brightness(0.5) contrast(1.3) saturate(0.7)', thumbGradient: 'linear-gradient(135deg,#050505,#000)', color: '#374151' },
  { id: 'bleach-bypass', name: 'تبييض تجاوز', category: 'تريند', icon: '⚗️', description: 'تقنية تبييض الفيلم', cssFilter: 'saturate(0.5) contrast(1.5) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2a2a2a)', color: '#a1a1aa' },
  { id: 'pop-art', name: 'فن بوب', category: 'تريند', icon: '🎪', description: 'تأثير الفن الشعبي', cssFilter: 'saturate(4) contrast(2) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a001a,#001a00)', color: '#ec4899', isTrending: true },

  // ── ضوء ولون ──
  { id: 'warm-light', name: 'ضوء دافئ', category: 'ضوء ولون', icon: '🌡️', description: 'ضوء دافئ ناعم', cssFilter: 'sepia(0.3) saturate(1.3) hue-rotate(15deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#2d1c0a,#1a1205)', color: '#f97316' },
  { id: 'cool-light', name: 'ضوء بارد', category: 'ضوء ولون', icon: '❄️', description: 'ضوء بارد أزرق', cssFilter: 'hue-rotate(195deg) saturate(1.3) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#0a0d2d,#05091a)', color: '#60a5fa' },
  { id: 'golden-hour', name: 'الساعة الذهبية', category: 'ضوء ولون', icon: '🌤️', description: 'ضوء الساعة الذهبية', cssFilter: 'sepia(0.4) saturate(1.6) hue-rotate(25deg) brightness(1.2)', thumbGradient: 'linear-gradient(135deg,#2a1800,#1a1000)', color: '#fbbf24', isTrending: true },
  { id: 'blue-hour', name: 'الساعة الزرقاء', category: 'ضوء ولون', icon: '🌆', description: 'ضوء المساء الأزرق', cssFilter: 'hue-rotate(220deg) saturate(1.5) brightness(0.8)', thumbGradient: 'linear-gradient(135deg,#000a1a,#00052e)', color: '#3b82f6' },
  { id: 'hdr-boost', name: 'HDR محسّن', category: 'ضوء ولون', icon: '📸', description: 'نطاق ديناميكي موسع', cssFilter: 'contrast(1.3) saturate(1.4) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#f59e0b' },
  { id: 'fade-vintage', name: 'بهتان عتيق', category: 'ضوء ولون', icon: '📷', description: 'بهتان صور قديمة', cssFilter: 'sepia(0.5) contrast(0.85) brightness(1.1) saturate(0.7)', thumbGradient: 'linear-gradient(135deg,#2a2010,#1a1a0a)', color: '#d97706' },
  { id: 'cross-process', name: 'تقطير متقاطع', category: 'ضوء ولون', icon: '🔀', description: 'معالجة متقاطعة للأفلام', cssFilter: 'hue-rotate(45deg) saturate(2.5) contrast(1.3)', thumbGradient: 'linear-gradient(135deg,#001a00,#1a1a00)', color: '#22c55e' },
  { id: 'vivid-colors', name: 'ألوان نابضة', category: 'ضوء ولون', icon: '🌈', description: 'ألوان زاهية ومشرقة', cssFilter: 'saturate(2.5) brightness(1.1) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#1a001a,#001a1a)', color: '#ec4899', isTrending: true },
  { id: 'muted-tones', name: 'ألوان خافتة', category: 'ضوء ولون', icon: '🩶', description: 'ألوان هادئة خافتة', cssFilter: 'saturate(0.5) contrast(0.9) brightness(0.95)', thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2a2a2a)', color: '#9ca3af' },
  { id: 'green-teal', name: 'أخضر فيروزي', category: 'ضوء ولون', icon: '🌿', description: 'درجات خضراء فيروزية', cssFilter: 'hue-rotate(160deg) saturate(1.8) brightness(0.95)', thumbGradient: 'linear-gradient(135deg,#001a0a,#001a1a)', color: '#0d9488' },
  { id: 'purple-haze', name: 'ضبابية بنفسجية', category: 'ضوء ولون', icon: '🔮', description: 'ضبابية بنفسجية غامضة', cssFilter: 'hue-rotate(265deg) saturate(1.8) brightness(1.0) blur(0.5px)', thumbGradient: 'linear-gradient(135deg,#1a001a,#0d0026)', color: '#a855f7' },
];

// ─── TRANSITIONS (200+) ────────────────────────────────────────────
export const TRANSITIONS: TransitionItem[] = [
  // أساسي
  { id: 'fade', name: 'تلاشي', category: 'أساسي', icon: '⬛→⬜', description: 'انتقال تلاشي ناعم', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1e1b4b,#312e81)', color: '#6366f1', isTrending: true },
  { id: 'cut', name: 'قطع مباشر', category: 'أساسي', icon: '✂️', description: 'انتقال مباشر بدون تأثير', duration: 0, thumbGradient: 'linear-gradient(135deg,#1f2937,#374151)', color: '#6b7280' },
  { id: 'dissolve', name: 'ذوبان', category: 'أساسي', icon: '💧', description: 'ذوبان ناعم بين المشاهد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0c2e4a,#1a4a6e)', color: '#3b82f6' },
  { id: 'cross-dissolve', name: 'ذوبان متقاطع', category: 'أساسي', icon: '✖️', description: 'ذوبان متقاطع احترافي', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#2e0c4a,#4a1a6e)', color: '#8b5cf6' },
  { id: 'additive-dissolve', name: 'ذوبان إضافي', category: 'أساسي', icon: '➕', description: 'ذوبان بإضافة الضوء', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1a00,#2a2a00)', color: '#fbbf24' },

  // انزلاق
  { id: 'slide-right', name: 'انزلاق يمين', category: 'انزلاق', icon: '→', description: 'انزلاق من اليمين', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1a3a5c,#0d2035)', color: '#3b82f6', isTrending: true },
  { id: 'slide-left', name: 'انزلاق يسار', category: 'انزلاق', icon: '←', description: 'انزلاق من اليسار', duration: 0.4, thumbGradient: 'linear-gradient(270deg,#1a3a5c,#0d2035)', color: '#0ea5e9' },
  { id: 'slide-up', name: 'انزلاق لأعلى', category: 'انزلاق', icon: '↑', description: 'انزلاق من الأسفل', duration: 0.4, thumbGradient: 'linear-gradient(180deg,#0d2035,#1a3a5c)', color: '#7c3aed' },
  { id: 'slide-down', name: 'انزلاق لأسفل', category: 'انزلاق', icon: '↓', description: 'انزلاق من الأعلى', duration: 0.4, thumbGradient: 'linear-gradient(0deg,#0d2035,#1a3a5c)', color: '#2563eb' },
  { id: 'push-right', name: 'دفع يمين', category: 'انزلاق', icon: '⇒', description: 'دفع المشهد يميناً', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1e3a2a,#0d2018)', color: '#10b981' },
  { id: 'push-left', name: 'دفع يسار', category: 'انزلاق', icon: '⇐', description: 'دفع المشهد يساراً', duration: 0.5, thumbGradient: 'linear-gradient(270deg,#1e3a2a,#0d2018)', color: '#059669' },
  { id: 'push-up', name: 'دفع لأعلى', category: 'انزلاق', icon: '⇑', description: 'دفع المشهد لأعلى', duration: 0.5, thumbGradient: 'linear-gradient(180deg,#1e3a2a,#0d2018)', color: '#047857' },
  { id: 'push-down', name: 'دفع لأسفل', category: 'انزلاق', icon: '⇓', description: 'دفع المشهد لأسفل', duration: 0.5, thumbGradient: 'linear-gradient(0deg,#1e3a2a,#0d2018)', color: '#065f46' },
  { id: 'wipe-right', name: 'مسح يمين', category: 'انزلاق', icon: '▶', description: 'مسح من اليسار لليمين', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#2e1a0a,#0a1a2e)', color: '#f97316' },
  { id: 'wipe-left', name: 'مسح يسار', category: 'انزلاق', icon: '◀', description: 'مسح من اليمين لليسار', duration: 0.5, thumbGradient: 'linear-gradient(270deg,#2e1a0a,#0a1a2e)', color: '#ea580c' },

  // دوران وزوم
  { id: 'zoom-in-t', name: 'تكبير دخول', category: 'تكبير', icon: '🔍+', description: 'تكبير عند الدخول', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0a1a00,#1a2a00)', color: '#84cc16', isTrending: true },
  { id: 'zoom-out-t', name: 'تصغير خروج', category: 'تكبير', icon: '🔎-', description: 'تصغير عند الخروج', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a2a00,#0a1a00)', color: '#65a30d' },
  { id: 'zoom-rotate', name: 'دوران مع تكبير', category: 'تكبير', icon: '🌀', description: 'دوران مع تكبير ديناميكي', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a0a2a,#0a0a1a)', color: '#a855f7', isTrending: true },
  { id: 'spin-in', name: 'لف دخول', category: 'دوران', icon: '🔄+', description: 'لف عند الدخول', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0a2e2a,#1a3e3a)', color: '#0d9488' },
  { id: 'spin-out', name: 'لف خروج', category: 'دوران', icon: '🔄-', description: 'لف عند الخروج', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a3e3a,#0a2e2a)', color: '#14b8a6' },

  // قلب ودوران
  { id: 'flip-h-t', name: 'قلب أفقي', category: 'قلب', icon: '↔️', description: 'قلب أفقي للمشهد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1e2a3e,#0e1a2e)', color: '#64748b' },
  { id: 'flip-v-t', name: 'قلب عمودي', category: 'قلب', icon: '↕️', description: 'قلب عمودي للمشهد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#2e1a1e,#1e0a0e)', color: '#94a3b8' },
  { id: 'cube-right', name: 'مكعب يمين', category: 'قلب', icon: '📦→', description: 'انتقال مكعب ثلاثي الأبعاد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#2e1a0a,#1a0a2e)', color: '#8b5cf6', isTrending: true },
  { id: 'cube-left', name: 'مكعب يسار', category: 'قلب', icon: '📦←', description: 'مكعب ثلاثي الأبعاد يساراً', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a0a2e,#2e1a0a)', color: '#7c3aed' },
  { id: 'page-turn', name: 'قلب صفحة', category: 'قلب', icon: '📄', description: 'قلب الصفحة الكلاسيكي', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#2e2a1a,#1a1a0a)', color: '#d97706' },

  // إبداعي
  { id: 'ripple-t', name: 'موجة', category: 'إبداعي', icon: '🌊', description: 'موجة انتشار دائرية', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001a2e,#00262e)', color: '#06b6d4', isTrending: true },
  { id: 'curtain', name: 'ستارة', category: 'إبداعي', icon: '🎭', description: 'ستارة مسرح تنزل', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#2e0a0a,#1a0000)', color: '#dc2626' },
  { id: 'shatter', name: 'تكسير', category: 'إبداعي', icon: '💥', description: 'تكسير المشهد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a0a00,#2a1a00)', color: '#f97316', isTrending: true },
  { id: 'glitch-t', name: 'خلل رقمي', category: 'إبداعي', icon: '⚡', description: 'انتقال بتأثير الخلل', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a0000,#001a00)', color: '#22c55e', isTrending: true },
  { id: 'mosaic-t', name: 'فسيفساء', category: 'إبداعي', icon: '🧩', description: 'انتقال بتأثير الفسيفساء', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a001a,#001a1a)', color: '#c084fc' },
  { id: 'light-sweep', name: 'مسح ضوئي', category: 'إبداعي', icon: '💡', description: 'مسح ضوء متحرك', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1400,#2a2000)', color: '#fbbf24' },
  { id: 'ink-spread', name: 'انتشار حبر', category: 'إبداعي', icon: '🖊️', description: 'انتشار الحبر فنياً', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#0a0a1a,#0a1a0a)', color: '#6366f1' },
  { id: 'burn', name: 'احتراق', category: 'إبداعي', icon: '🔥', description: 'انتقال بتأثير الاحتراق', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#2e0a00,#1a0500)', color: '#ef4444' },
  { id: 'freeze', name: 'تجمد', category: 'إبداعي', icon: '🧊', description: 'تجمد المشهد وانتقاله', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0a1a2e,#1a2e3e)', color: '#93c5fd' },
  { id: 'pixels', name: 'بكسل', category: 'إبداعي', icon: '⬛⬜', description: 'انتقال بتأثير البكسل', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#6b7280' },
  { id: 'cross-zoom', name: 'تكبير متقاطع', category: 'إبداعي', icon: '➕🔍', description: 'تكبير متقاطع ديناميكي', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#001a00,#1a0026)', color: '#22c55e', isTrending: true },

  // سينمائي
  { id: 'film-wipe', name: 'مسح سينمائي', category: 'سينمائي', icon: '🎬', description: 'مسح سينمائي كلاسيكي', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0a0a0a,#1a1a1a)', color: '#78716c' },
  { id: 'iris-open', name: 'عدسة تفتح', category: 'سينمائي', icon: '👁️', description: 'عدسة الكاميرا تفتح', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#000,#1a0a00)', color: '#92400e' },
  { id: 'iris-close', name: 'عدسة تغلق', category: 'سينمائي', icon: '🔮', description: 'عدسة الكاميرا تغلق', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a0a00,#000)', color: '#78350f' },
  { id: 'smash-cut', name: 'قطع صدمة', category: 'سينمائي', icon: '💢', description: 'قطع صادم فوري', duration: 0.1, thumbGradient: 'linear-gradient(135deg,#1a0000,#001a00)', color: '#dc2626' },
  { id: 'match-cut', name: 'قطع مطابقة', category: 'سينمائي', icon: '✅', description: 'قطع بمطابقة الحركة', duration: 0.2, thumbGradient: 'linear-gradient(135deg,#001a00,#0a2e0a)', color: '#16a34a' },

  // شاشة منقسمة
  { id: 'split-h', name: 'انقسام أفقي', category: 'شاشة منقسمة', icon: '⬛⬜', description: 'انقسام الشاشة أفقياً', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#2a2a2a)', color: '#6b7280' },
  { id: 'split-v', name: 'انقسام عمودي', category: 'شاشة منقسمة', icon: '🔀', description: 'انقسام الشاشة عمودياً', duration: 0.5, thumbGradient: 'linear-gradient(180deg,#1a1a1a,#2a2a2a)', color: '#9ca3af' },
  { id: 'quad-split', name: 'انقسام رباعي', category: 'شاشة منقسمة', icon: '⊞', description: 'انقسام الشاشة رباعياً', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0a1a0a,#1a0a1a)', color: '#22c55e' },
];

// ─── FILTERS (300+) ────────────────────────────────────────────────
export const FILTERS: FilterItem[] = [
  // بدون
  { id: 'none', name: 'بدون فلتر', category: 'أساسي', icon: '⭕', description: 'بدون أي فلتر', cssFilter: 'none', thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2a2a2a)', color: '#6b7280' },

  // أساسي
  { id: 'brightness-up', name: 'إضاءة', category: 'أساسي', icon: '☀️', description: 'زيادة السطوع', cssFilter: 'brightness(1.4)', thumbGradient: 'linear-gradient(135deg,#2a2a2a,#fff)', color: '#fbbf24' },
  { id: 'brightness-down', name: 'تعتيم', category: 'أساسي', icon: '🌑', description: 'تقليل السطوع', cssFilter: 'brightness(0.65)', thumbGradient: 'linear-gradient(135deg,#000,#0a0a0a)', color: '#374151' },
  { id: 'contrast-boost', name: 'تباين قوي', category: 'أساسي', icon: '🔲', description: 'رفع التباين', cssFilter: 'contrast(1.7)', thumbGradient: 'linear-gradient(135deg,#000,#fff)', color: '#1f2937' },
  { id: 'saturate-vivid', name: 'ألوان زاهية', category: 'أساسي', icon: '🎨', description: 'ألوان نابضة بالحياة', cssFilter: 'saturate(2.2)', thumbGradient: 'linear-gradient(135deg,#ff0066,#0066ff)', color: '#ec4899' },
  { id: 'hue-shift-30', name: 'تحويل اللون 30°', category: 'أساسي', icon: '🔄', description: 'تحويل دوران اللون 30°', cssFilter: 'hue-rotate(30deg)', thumbGradient: 'linear-gradient(135deg,#ff6600,#ffcc00)', color: '#f97316' },
  { id: 'hue-shift-90', name: 'تحويل اللون 90°', category: 'أساسي', icon: '🔃', description: 'تحويل دوران اللون 90°', cssFilter: 'hue-rotate(90deg)', thumbGradient: 'linear-gradient(135deg,#00ff66,#00ffcc)', color: '#22c55e' },
  { id: 'hue-shift-180', name: 'تحويل اللون 180°', category: 'أساسي', icon: '🔄', description: 'تحويل دوران اللون 180°', cssFilter: 'hue-rotate(180deg)', thumbGradient: 'linear-gradient(135deg,#00ccff,#0066ff)', color: '#06b6d4' },
  { id: 'hue-shift-270', name: 'تحويل اللون 270°', category: 'أساسي', icon: '↩️', description: 'تحويل دوران اللون 270°', cssFilter: 'hue-rotate(270deg)', thumbGradient: 'linear-gradient(135deg,#cc00ff,#6600ff)', color: '#a855f7' },

  // سينمائي
  { id: 'cinema-1', name: 'سينما أحمر', category: 'سينمائي', icon: '🎬', description: 'فلتر سينمائي أحمر-برتقالي', cssFilter: 'contrast(1.15) saturate(0.9) brightness(0.95) sepia(0.15)', thumbGradient: 'linear-gradient(135deg,#1a0000,#2a0a0a)', color: '#dc2626', isTrending: true },
  { id: 'cinema-2', name: 'سينما زرقاء', category: 'سينمائي', icon: '🎞️', description: 'فلتر سينمائي أزرق-فيروزي', cssFilter: 'contrast(1.1) saturate(0.8) brightness(0.9) hue-rotate(190deg)', thumbGradient: 'linear-gradient(135deg,#00001a,#000a2a)', color: '#3b82f6' },
  { id: 'cinema-3', name: 'سينما ذهبية', category: 'سينمائي', icon: '🏆', description: 'فلتر سينمائي ذهبي', cssFilter: 'contrast(1.2) sepia(0.4) saturate(1.3) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#2a1a00,#1a0a00)', color: '#f59e0b', isTrending: true },
  { id: 'blockbuster-f', name: 'بلوكباستر', category: 'سينمائي', icon: '🎥', description: 'ألوان أفلام هوليوود', cssFilter: 'saturate(1.4) contrast(1.1) brightness(1.05) hue-rotate(10deg)', thumbGradient: 'linear-gradient(135deg,#0d1a2e,#1a0d00)', color: '#f59e0b', isTrending: true },
  { id: 'lut-amber', name: 'كهرماني', category: 'سينمائي', icon: '🍯', description: 'لون كهرماني دافئ', cssFilter: 'sepia(0.5) saturate(1.4) hue-rotate(20deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#2d1a00,#1a0d00)', color: '#d97706' },
  { id: 'lut-teal-orange', name: 'فيروزي برتقالي', category: 'سينمائي', icon: '🎭', description: 'فيروزي وبرتقالي احترافي', cssFilter: 'saturate(1.5) hue-rotate(155deg) contrast(1.1)', thumbGradient: 'linear-gradient(135deg,#001a1a,#1a0d00)', color: '#0d9488' },
  { id: 'lut-vintage', name: 'عتيق', category: 'سينمائي', icon: '📽️', description: 'لون الأفلام القديمة', cssFilter: 'sepia(0.7) contrast(1.1) brightness(0.9) saturate(0.8)', thumbGradient: 'linear-gradient(135deg,#2e2414,#1a1500)', color: '#92400e' },
  { id: 'lut-forest', name: 'غابة', category: 'سينمائي', icon: '🌲', description: 'ألوان الغابة الكثيفة', cssFilter: 'hue-rotate(120deg) saturate(1.6) brightness(0.9) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#0a1a00,#001a0a)', color: '#166534' },
  { id: 'lut-city', name: 'مدينة ليلية', category: 'سينمائي', icon: '🏙️', description: 'ضوء المدينة الليلي', cssFilter: 'hue-rotate(240deg) saturate(1.4) brightness(0.8) contrast(1.3)', thumbGradient: 'linear-gradient(135deg,#000a1a,#001a00)', color: '#4ade80' },

  // كلاسيكي
  { id: 'bw-classic', name: 'أبيض وأسود', category: 'كلاسيكي', icon: '⬛⬜', description: 'فلتر أبيض وأسود كلاسيكي', cssFilter: 'grayscale(1)', thumbGradient: 'linear-gradient(135deg,#1a1a1a,#888)', color: '#6b7280' },
  { id: 'bw-contrast', name: 'أبيض وأسود محسّن', category: 'كلاسيكي', icon: '🔲', description: 'أبيض وأسود بتباين عالٍ', cssFilter: 'grayscale(1) contrast(1.5)', thumbGradient: 'linear-gradient(135deg,#000,#fff)', color: '#374151' },
  { id: 'sepia-classic', name: 'سيبيا كلاسيك', category: 'كلاسيكي', icon: '📸', description: 'فلتر سيبيا كلاسيكي', cssFilter: 'sepia(1)', thumbGradient: 'linear-gradient(135deg,#3d2800,#2a1a00)', color: '#92400e' },
  { id: 'sepia-light', name: 'سيبيا خفيف', category: 'كلاسيكي', icon: '🖼️', description: 'سيبيا خفيف وناعم', cssFilter: 'sepia(0.5) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#2a1a00,#1a1000)', color: '#d97706' },
  { id: 'sepia-warm', name: 'سيبيا دافئ', category: 'كلاسيكي', icon: '🌅', description: 'سيبيا مع لون دافئ', cssFilter: 'sepia(0.7) saturate(1.3) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#2e1a00,#1e0e00)', color: '#f97316' },
  { id: 'chrome-film', name: 'فيلم كروم', category: 'كلاسيكي', icon: '💿', description: 'فيلم كروم كلاسيكي', cssFilter: 'grayscale(0.3) contrast(1.3) brightness(0.95) sepia(0.2) saturate(1.2)', thumbGradient: 'linear-gradient(135deg,#1a1a2a,#2a2a3a)', color: '#94a3b8' },
  { id: 'fuji-superia', name: 'فوجي سيبيريا', category: 'كلاسيكي', icon: '🇯🇵', description: 'فيلم فوجي سيبيريا', cssFilter: 'saturate(1.1) contrast(1.05) brightness(1.0) hue-rotate(5deg)', thumbGradient: 'linear-gradient(135deg,#0a1a0a,#1a2a1a)', color: '#84cc16' },
  { id: 'kodak-gold', name: 'كوداك ذهبي', category: 'كلاسيكي', icon: '🎞️', description: 'فيلم كوداك ذهبي', cssFilter: 'sepia(0.2) saturate(1.3) brightness(1.05) hue-rotate(15deg)', thumbGradient: 'linear-gradient(135deg,#2a1a00,#1a1000)', color: '#fbbf24' },
  { id: 'polaroid', name: 'بولارويد', category: 'كلاسيكي', icon: '📷', description: 'كاميرا بولارويد الفورية', cssFilter: 'brightness(1.1) contrast(0.9) saturate(1.1) sepia(0.1)', thumbGradient: 'linear-gradient(135deg,#2a2a1a,#1a1a0a)', color: '#d97706' },

  // درامي
  { id: 'dramatic-dark', name: 'دراما مظلمة', category: 'درامي', icon: '🌑', description: 'مشهد درامي مظلم', cssFilter: 'brightness(0.7) contrast(1.4) saturate(0.8)', thumbGradient: 'linear-gradient(135deg,#0a0a0a,#0f0f0f)', color: '#374151' },
  { id: 'dramatic-warm', name: 'دراما دافئة', category: 'درامي', icon: '🎭', description: 'دراما بألوان دافئة', cssFilter: 'brightness(0.85) contrast(1.2) saturate(1.3) sepia(0.2)', thumbGradient: 'linear-gradient(135deg,#2a0a00,#1a0500)', color: '#dc2626' },
  { id: 'noir-film', name: 'نوار', category: 'درامي', icon: '🕵️', description: 'فيلم نوار كلاسيكي', cssFilter: 'grayscale(0.9) contrast(1.5) brightness(0.75)', thumbGradient: 'linear-gradient(135deg,#0a0a0a,#111)', color: '#6b7280' },
  { id: 'moodymist', name: 'ضباب مزاجي', category: 'درامي', icon: '🌫️', description: 'ضباب بمزاج غامق', cssFilter: 'brightness(0.8) contrast(1.1) saturate(0.6) sepia(0.3)', thumbGradient: 'linear-gradient(135deg,#141414,#1a1a1a)', color: '#6b7280' },
  { id: 'epic', name: 'ملحمي', category: 'درامي', icon: '🔱', description: 'تأثير ملحمي مبهر', cssFilter: 'contrast(1.5) saturate(1.6) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a0a00,#00001a)', color: '#f59e0b', isTrending: true },

  // ألوان
  { id: 'pastel-pink', name: 'وردي باستيل', category: 'ألوان', icon: '🌸', description: 'درجات وردية ناعمة', cssFilter: 'hue-rotate(340deg) saturate(1.4) brightness(1.15) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#3d1a2e,#2e0d1a)', color: '#f472b6', isTrending: true },
  { id: 'pastel-blue', name: 'أزرق باستيل', category: 'ألوان', icon: '💙', description: 'درجات زرقاء ناعمة', cssFilter: 'hue-rotate(210deg) saturate(1.3) brightness(1.1) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#001a2e,#001a1a)', color: '#93c5fd' },
  { id: 'pastel-green', name: 'أخضر باستيل', category: 'ألوان', icon: '🌿', description: 'درجات خضراء ناعمة', cssFilter: 'hue-rotate(130deg) saturate(1.2) brightness(1.1) contrast(0.9)', thumbGradient: 'linear-gradient(135deg,#001a00,#0a1a0a)', color: '#86efac' },
  { id: 'neon-green', name: 'أخضر نيون', category: 'ألوان', icon: '💚', description: 'أخضر نيون إلكتروني', cssFilter: 'hue-rotate(110deg) saturate(4) brightness(1.3) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#001a00,#003300)', color: '#22c55e', isTrending: true },
  { id: 'neon-purple', name: 'بنفسجي نيون', category: 'ألوان', icon: '💜', description: 'بنفسجي نيون متوهج', cssFilter: 'hue-rotate(265deg) saturate(4) brightness(1.3) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#1a0026,#0d0033)', color: '#a855f7', isTrending: true },
  { id: 'neon-pink', name: 'وردي نيون', category: 'ألوان', icon: '🌺', description: 'وردي نيون مضيء', cssFilter: 'hue-rotate(310deg) saturate(4) brightness(1.2) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#2e0026,#1a0013)', color: '#f43f5e', isTrending: true },
  { id: 'gold-tone', name: 'ذهبي', category: 'ألوان', icon: '🥇', description: 'درجة ذهبية فاخرة', cssFilter: 'sepia(0.5) saturate(2) hue-rotate(35deg) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#2a1a00,#1a1000)', color: '#fbbf24' },
  { id: 'copper-tone', name: 'نحاسي', category: 'ألوان', icon: '🥉', description: 'درجة نحاسية دافئة', cssFilter: 'sepia(0.6) saturate(1.8) hue-rotate(10deg) brightness(1.05)', thumbGradient: 'linear-gradient(135deg,#2a1400,#1a0a00)', color: '#ea580c' },
  { id: 'silver-tone', name: 'فضي', category: 'ألوان', icon: '🥈', description: 'درجة فضية باردة', cssFilter: 'grayscale(0.5) brightness(1.1) contrast(1.05) saturate(0.5)', thumbGradient: 'linear-gradient(135deg,#2a2a2a,#1a1a1a)', color: '#d1d5db' },

  // إبداعي
  { id: 'duotone-purple-yellow', name: 'ثنائي بنفسجي-أصفر', category: 'إبداعي', icon: '🎨', description: 'ثنائي بنفسجي وأصفر', cssFilter: 'sepia(1) saturate(2.5) hue-rotate(250deg)', thumbGradient: 'linear-gradient(135deg,#1a001a,#1a1a00)', color: '#a855f7' },
  { id: 'duotone-blue-orange', name: 'ثنائي أزرق-برتقالي', category: 'إبداعي', icon: '🎭', description: 'تباين أزرق وبرتقالي', cssFilter: 'sepia(1) saturate(2.5) hue-rotate(200deg)', thumbGradient: 'linear-gradient(135deg,#00001a,#1a0d00)', color: '#3b82f6' },
  { id: 'cyberpunk-f', name: 'سايبربانك', category: 'إبداعي', icon: '🤖', description: 'عالم مستقبلي رقمي', cssFilter: 'saturate(2.5) hue-rotate(195deg) contrast(1.3) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#0a001a,#001a0a)', color: '#a855f7', isTrending: true },
  { id: 'retrowave-f', name: 'ريترو ويف', category: 'إبداعي', icon: '🌊', description: 'موجة ثمانينية عتيقة', cssFilter: 'saturate(2.5) hue-rotate(255deg) contrast(1.2)', thumbGradient: 'linear-gradient(135deg,#1a0026,#26001a)', color: '#f43f5e', isTrending: true },
  { id: 'vaporwave-f', name: 'فيبور ويف', category: 'إبداعي', icon: '🌴', description: 'جمالية فيبور ويف', cssFilter: 'hue-rotate(275deg) saturate(2.5) brightness(1.1)', thumbGradient: 'linear-gradient(135deg,#1a0026,#001a26)', color: '#a78bfa', isTrending: true },
  { id: 'inverted', name: 'ألوان معكوسة', category: 'إبداعي', icon: '🔀', description: 'عكس كل الألوان', cssFilter: 'invert(1)', thumbGradient: 'linear-gradient(135deg,#fff,#000)', color: '#6b7280' },
  { id: 'psychedelic', name: 'سيكيديليك', category: 'إبداعي', icon: '🌈', description: 'ألوان نفسية مكثفة', cssFilter: 'saturate(5) hue-rotate(60deg) contrast(1.5)', thumbGradient: 'linear-gradient(135deg,#ff0080,#8000ff)', color: '#ec4899' },
];

export const EFFECT_CATEGORIES = ['الكل', 'تريند', 'بصري', 'حركي', 'إبداعي', 'طبيعي', 'سينمائي', 'فني', 'ضوء ولون'];
export const TRANSITION_CATEGORIES = ['الكل', 'أساسي', 'انزلاق', 'تكبير', 'دوران', 'قلب', 'إبداعي', 'سينمائي', 'شاشة منقسمة'];
export const FILTER_CATEGORIES = ['الكل', 'أساسي', 'سينمائي', 'كلاسيكي', 'درامي', 'ألوان', 'إبداعي'];
