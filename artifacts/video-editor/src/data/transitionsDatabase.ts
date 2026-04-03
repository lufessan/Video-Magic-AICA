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
  isNew?: boolean;
}

const TRANSITION_CATEGORIES = [
  'تلاشي', 'انزلاق', 'تكبير', 'مسح', 'شكل', 'عصري', 'ثلاثي الأبعاد', 'ضوئي', 'ديناميكي', 'إبداعي',
  'كلاسيكي', 'رقمي', 'دوران', 'تشويه', 'كوني', 'طبيعي', 'تداخل', 'هندسي', 'كوميكس', 'سينمائي',
];

const FADE_TYPES = [
  { id: 'fade-black', name: 'تلاشي أسود', grad: 'linear-gradient(135deg,#1a1a1a,#000)', color: '#374151' },
  { id: 'fade-white', name: 'تلاشي أبيض', grad: 'linear-gradient(135deg,#fff,#e0e0e0)', color: '#d1d5db' },
  { id: 'fade-color-purple', name: 'تلاشي بنفسجي', grad: 'linear-gradient(135deg,#1a0030,#0d0020)', color: '#7c3aed' },
  { id: 'fade-color-blue', name: 'تلاشي أزرق', grad: 'linear-gradient(135deg,#001030,#000820)', color: '#3b82f6' },
  { id: 'fade-color-red', name: 'تلاشي أحمر', grad: 'linear-gradient(135deg,#1a0000,#0d0000)', color: '#ef4444' },
  { id: 'fade-color-gold', name: 'تلاشي ذهبي', grad: 'linear-gradient(135deg,#1a0d00,#0d0700)', color: '#f59e0b' },
  { id: 'fade-color-green', name: 'تلاشي أخضر', grad: 'linear-gradient(135deg,#001a00,#000d00)', color: '#22c55e' },
  { id: 'fade-color-pink', name: 'تلاشي وردي', grad: 'linear-gradient(135deg,#1a001a,#0d000d)', color: '#f472b6' },
  { id: 'fade-luminance', name: 'تلاشي سطوع', grad: 'linear-gradient(135deg,#2a2a2a,#1a1a1a)', color: '#9ca3af' },
  { id: 'fade-additive', name: 'تلاشي تراكمي', grad: 'linear-gradient(135deg,#1a1a3d,#0d0d1a)', color: '#6366f1' },
  { id: 'cross-dissolve', name: 'تداخل متقاطع', grad: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280' },
  { id: 'dip', name: 'غوص', grad: 'linear-gradient(135deg,#0a0a0a,#000)', color: '#374151' },
];

const SLIDE_DIRECTIONS = [
  { id: 'left', name: 'يسار', icon: '◀️' },
  { id: 'right', name: 'يمين', icon: '▶️' },
  { id: 'up', name: 'أعلى', icon: '▲' },
  { id: 'down', name: 'أسفل', icon: '▼' },
  { id: 'top-left', name: 'أعلى يسار', icon: '↖️' },
  { id: 'top-right', name: 'أعلى يمين', icon: '↗️' },
  { id: 'bottom-left', name: 'أسفل يسار', icon: '↙️' },
  { id: 'bottom-right', name: 'أسفل يمين', icon: '↘️' },
];

const SLIDE_TYPES = [
  { id: 'slide', name: 'انزلاق', grad: 'linear-gradient(135deg,#1e3a5f,#0d2035)', color: '#3b82f6' },
  { id: 'push', name: 'دفع', grad: 'linear-gradient(135deg,#1a1a3d,#0d0d20)', color: '#6366f1' },
  { id: 'pull', name: 'سحب', grad: 'linear-gradient(135deg,#0d1a3d,#080d20)', color: '#818cf8' },
  { id: 'wipe', name: 'مسح', grad: 'linear-gradient(135deg,#001a3d,#000d20)', color: '#60a5fa' },
  { id: 'reveal', name: 'كشف', grad: 'linear-gradient(135deg,#001030,#000820)', color: '#93c5fd' },
];

const ZOOM_TYPES = [
  { id: 'zoom-in', name: 'تكبير للداخل', icon: '🔍', grad: 'linear-gradient(135deg,#1a1a00,#0d0d00)', color: '#eab308' },
  { id: 'zoom-out', name: 'تصغير للخارج', icon: '🔎', grad: 'linear-gradient(135deg,#1a1000,#0d0800)', color: '#f59e0b' },
  { id: 'zoom-cross', name: 'تكبير متقاطع', icon: '⊕', grad: 'linear-gradient(135deg,#001a1a,#000d0d)', color: '#06b6d4' },
  { id: 'zoom-blur', name: 'تكبير ضبابي', icon: '💨', grad: 'linear-gradient(135deg,#0d0030,#070020)', color: '#a78bfa' },
  { id: 'zoom-punch', name: 'تكبير صدمة', icon: '👊', grad: 'linear-gradient(135deg,#1a0500,#0d0300)', color: '#f97316' },
];

const SHAPE_TYPES = [
  { id: 'circle', name: 'دائرة', icon: '⭕' },
  { id: 'diamond', name: 'ماسي', icon: '♦️' },
  { id: 'star', name: 'نجمة', icon: '⭐' },
  { id: 'heart', name: 'قلب', icon: '❤️' },
  { id: 'cross', name: 'صليب', icon: '➕' },
  { id: 'triangle', name: 'مثلث', icon: '▲' },
  { id: 'hexagon', name: 'سداسي', icon: '⬡' },
  { id: 'spiral', name: 'حلزون', icon: '🌀' },
];

const ROTATION_AXES = [
  { id: 'x', name: 'محور X', icon: '↔️' },
  { id: 'y', name: 'محور Y', icon: '↕️' },
  { id: 'z', name: 'محور Z', icon: '🔄' },
  { id: 'xyz', name: 'ثلاثي الأبعاد', icon: '🎲' },
];

const LIGHT_TRANSITIONS = [
  { id: 'flash', name: 'وميض', icon: '⚡', grad: 'linear-gradient(135deg,#fff,#1a1a1a)', color: '#fde68a' },
  { id: 'flare', name: 'انعكاس', icon: '✨', grad: 'linear-gradient(135deg,#fff8dc,#1a1a00)', color: '#fbbf24' },
  { id: 'burn', name: 'احتراق', icon: '🔥', grad: 'linear-gradient(135deg,#1a0500,#0d0200)', color: '#f97316' },
  { id: 'overexpose', name: 'تعريض مفرط', icon: '☀️', grad: 'linear-gradient(135deg,#fff,#ffffe0)', color: '#fde68a' },
  { id: 'lens-burst', name: 'انفجار عدسة', icon: '💥', grad: 'linear-gradient(135deg,#fff8dc,#1a1a00)', color: '#f59e0b' },
  { id: 'light-leak', name: 'تسرب ضوء', icon: '🌟', grad: 'linear-gradient(135deg,#1a1400,#2e2300)', color: '#fbbf24' },
];

const GLITCH_TRANSITIONS = [
  { id: 'rgb-glitch', name: 'خلل RGB', icon: '🔴', grad: 'linear-gradient(135deg,#1a0000,#00001a)', color: '#f43f5e' },
  { id: 'vhs-glitch', name: 'خلل VHS', icon: '📼', grad: 'linear-gradient(135deg,#0a0a1e,#1e0a0a)', color: '#4ade80' },
  { id: 'pixel-glitch', name: 'خلل بكسل', icon: '🕹️', grad: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#34d399' },
  { id: 'scan-glitch', name: 'خلل ماسح', icon: '📡', grad: 'linear-gradient(135deg,#0a0a0a,#1a1a1a)', color: '#94a3b8' },
  { id: 'noise-glitch', name: 'خلل ضوضاء', icon: '📺', grad: 'linear-gradient(135deg,#1a1a1a,#0a0a0a)', color: '#6b7280' },
  { id: 'morph-glitch', name: 'خلل تحويل', icon: '🌀', grad: 'linear-gradient(135deg,#1a0030,#300a00)', color: '#d946ef' },
];

const CREATIVE_TRANSITIONS = [
  { id: 'page-turn', name: 'قلب صفحة', icon: '📄', grad: 'linear-gradient(135deg,#1a1a00,#2e2e00)', color: '#eab308' },
  { id: 'cube-rotate', name: 'تدوير مكعب', icon: '📦', grad: 'linear-gradient(135deg,#001a1a,#1a001a)', color: '#06b6d4' },
  { id: 'film-roll', name: 'لفافة فيلم', icon: '🎞️', grad: 'linear-gradient(135deg,#1a1200,#0d0900)', color: '#d97706' },
  { id: 'morph', name: 'تحويل شكل', icon: '🔮', grad: 'linear-gradient(135deg,#1a0030,#0d0020)', color: '#7c3aed' },
  { id: 'particles', name: 'جسيمات', icon: '✨', grad: 'linear-gradient(135deg,#0d0d2e,#0d2e0d)', color: '#818cf8' },
  { id: 'shatter', name: 'تحطيم', icon: '💎', grad: 'linear-gradient(135deg,#1a1a1a,#0d0d0d)', color: '#67e8f9' },
  { id: 'ripple', name: 'تموج', icon: '🌊', grad: 'linear-gradient(135deg,#001a2e,#0a0010)', color: '#0ea5e9' },
  { id: 'ink', name: 'حبر', icon: '🖊️', grad: 'linear-gradient(135deg,#000,#1a1a00)', color: '#64748b' },
  { id: 'paint', name: 'دهان', icon: '🎨', grad: 'linear-gradient(135deg,#1a0a3d,#0a1a3d)', color: '#818cf8' },
  { id: 'origami', name: 'أوريغامي', icon: '🦢', grad: 'linear-gradient(135deg,#0a1a00,#001a0a)', color: '#86efac' },
];

const NATURE_TRANSITIONS = [
  { id: 'wind', name: 'ريح', icon: '💨', grad: 'linear-gradient(135deg,#001a1a,#1a1a00)', color: '#a0c4ff' },
  { id: 'fire', name: 'نار', icon: '🔥', grad: 'linear-gradient(135deg,#1a0500,#2e1000)', color: '#f97316' },
  { id: 'water', name: 'ماء', icon: '💧', grad: 'linear-gradient(135deg,#001020,#00201a)', color: '#38bdf8' },
  { id: 'earth', name: 'تراب', icon: '🌍', grad: 'linear-gradient(135deg,#1a0800,#0d1000)', color: '#a16207' },
  { id: 'snow', name: 'ثلج', icon: '❄️', grad: 'linear-gradient(135deg,#e0e8f0,#d0dce8)', color: '#bae6fd' },
  { id: 'lightning', name: 'برق', icon: '⚡', grad: 'linear-gradient(135deg,#1a1a00,#0a0a00)', color: '#facc15' },
  { id: 'fog', name: 'ضباب', icon: '🌫️', grad: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)', color: '#9ca3af' },
  { id: 'rain', name: 'مطر', icon: '🌧️', grad: 'linear-gradient(135deg,#0a0a1a,#0a1a1a)', color: '#60a5fa' },
];

const SPEED_LEVELS = [
  { id: '0.3s', name: 'سريع جداً', duration: 0.3 },
  { id: '0.5s', name: 'سريع', duration: 0.5 },
  { id: '0.8s', name: 'عادي', duration: 0.8 },
  { id: '1.2s', name: 'بطيء', duration: 1.2 },
  { id: '2.0s', name: 'بطيء جداً', duration: 2.0 },
];

const DURATIONS = [0.3, 0.5, 0.8, 1.0, 1.5, 2.0];

function buildTransitions(): TransitionItem[] {
  const items: TransitionItem[] = [];

  // 1. Fade × color × duration (12 × 5 = 60)
  FADE_TYPES.forEach(fade => {
    SPEED_LEVELS.slice(0, 5).forEach(speed => {
      items.push({
        id: `${fade.id}-${speed.id}`,
        name: `${fade.name} ${speed.name}`,
        category: 'تلاشي',
        icon: '🌫️',
        description: `${fade.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: fade.grad,
        color: fade.color,
        isTrending: speed.id === '0.8s',
      });
    });
  });

  // 2. Slide × type × direction (5 × 8 = 40)
  SLIDE_TYPES.forEach(stype => {
    SLIDE_DIRECTIONS.forEach(dir => {
      items.push({
        id: `${stype.id}-${dir.id}`,
        name: `${stype.name} ${dir.name}`,
        category: 'انزلاق',
        icon: dir.icon,
        description: `${stype.name} من ${dir.name}`,
        duration: 0.5,
        thumbGradient: stype.grad,
        color: stype.color,
        isTrending: dir.id === 'left' || dir.id === 'right',
      });
    });
  });

  // 3. Slide × duration (40 × 5 = 200 → 40 to not overdo)
  SLIDE_TYPES.forEach(stype => {
    SPEED_LEVELS.forEach(speed => {
      SLIDE_DIRECTIONS.slice(0, 4).forEach(dir => {
        if (items.length < 800) {
          items.push({
            id: `${stype.id}-${dir.id}-${speed.id}`,
            name: `${stype.name} ${dir.name} ${speed.name}`,
            category: 'انزلاق',
            icon: dir.icon,
            description: `${stype.name} ${dir.name} - ${speed.name}`,
            duration: speed.duration,
            thumbGradient: stype.grad,
            color: stype.color,
          });
        }
      });
    });
  });

  // 4. Zoom × type × speed (5 × 5 = 25)
  ZOOM_TYPES.forEach(z => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `${z.id}-${speed.id}`,
        name: `${z.name} ${speed.name}`,
        category: 'تكبير',
        icon: z.icon,
        description: `${z.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: z.grad,
        color: z.color,
        isTrending: speed.id === '0.5s',
      });
    });
  });

  // 5. Shape × reveal direction (8 × 4 = 32)
  SHAPE_TYPES.forEach(shape => {
    DURATIONS.slice(0, 4).forEach(dur => {
      const grad = `radial-gradient(circle, hsl(${SHAPE_TYPES.indexOf(shape) * 45}deg 70% 15%), hsl(${SHAPE_TYPES.indexOf(shape) * 45 + 30}deg 70% 8%))`;
      const col = `hsl(${SHAPE_TYPES.indexOf(shape) * 45}deg 70% 60%)`;
      items.push({
        id: `shape-${shape.id}-${dur}s`,
        name: `${shape.name} ${dur}ث`,
        category: 'شكل',
        icon: shape.icon,
        description: `انتقال ${shape.name} - ${dur} ثانية`,
        duration: dur,
        thumbGradient: grad,
        color: col,
        isNew: true,
      });
    });
  });

  // 6. 3D Rotation × axis × speed (4 × 5 = 20)
  ROTATION_AXES.forEach(axis => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `rotate-${axis.id}-${speed.id}`,
        name: `دوران ${axis.name} ${speed.name}`,
        category: 'ثلاثي الأبعاد',
        icon: axis.icon,
        description: `دوران ثلاثي الأبعاد على ${axis.name}`,
        duration: speed.duration,
        thumbGradient: `linear-gradient(135deg, hsl(${ROTATION_AXES.indexOf(axis) * 90}deg 60% 12%), hsl(${ROTATION_AXES.indexOf(axis) * 90 + 45}deg 60% 8%))`,
        color: `hsl(${ROTATION_AXES.indexOf(axis) * 90}deg 70% 60%)`,
        isNew: true,
      });
    });
  });

  // 7. Light transitions × speed (6 × 5 = 30)
  LIGHT_TRANSITIONS.forEach(lt => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `${lt.id}-${speed.id}`,
        name: `${lt.name} ${speed.name}`,
        category: 'ضوئي',
        icon: lt.icon,
        description: `${lt.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: lt.grad,
        color: lt.color,
        isTrending: lt.id === 'flash',
      });
    });
  });

  // 8. Glitch transitions × speed (6 × 5 = 30)
  GLITCH_TRANSITIONS.forEach(g => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `${g.id}-${speed.id}`,
        name: `${g.name} ${speed.name}`,
        category: 'رقمي',
        icon: g.icon,
        description: `${g.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: g.grad,
        color: g.color,
        isNew: true,
      });
    });
  });

  // 9. Creative transitions × speed (10 × 5 = 50)
  CREATIVE_TRANSITIONS.forEach(c => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `${c.id}-${speed.id}`,
        name: `${c.name} ${speed.name}`,
        category: 'إبداعي',
        icon: c.icon,
        description: `${c.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: c.grad,
        color: c.color,
        isTrending: c.id === 'morph' || c.id === 'shatter',
      });
    });
  });

  // 10. Nature transitions × speed (8 × 5 = 40)
  NATURE_TRANSITIONS.forEach(n => {
    SPEED_LEVELS.forEach(speed => {
      items.push({
        id: `${n.id}-${speed.id}`,
        name: `${n.name} ${speed.name}`,
        category: 'طبيعي',
        icon: n.icon,
        description: `${n.name} - ${speed.name}`,
        duration: speed.duration,
        thumbGradient: n.grad,
        color: n.color,
      });
    });
  });

  // 11. Hue-based extra transitions
  for (let hue = 0; hue < 360 && items.length < 900; hue += 15) {
    const cat = TRANSITION_CATEGORIES[Math.floor(hue / 15) % TRANSITION_CATEGORIES.length];
    const dur = DURATIONS[Math.floor(hue / 60) % DURATIONS.length];
    items.push({
      id: `hue-trans-${hue}`,
      name: `انتقال لوني ${hue}°`,
      category: cat,
      icon: '🌈',
      description: `انتقال بدرجة لون ${hue}°`,
      duration: dur,
      thumbGradient: `linear-gradient(${hue}deg, hsl(${hue}deg 60% 12%), hsl(${(hue + 120) % 360}deg 60% 6%))`,
      color: `hsl(${hue}deg 70% 60%)`,
    });
  }

  // Pad to 1000
  let padIdx = 0;
  while (items.length < 1000) {
    const hue = (padIdx * 41) % 360;
    const dur = DURATIONS[padIdx % DURATIONS.length];
    const cat = TRANSITION_CATEGORIES[padIdx % TRANSITION_CATEGORIES.length];
    items.push({
      id: `gen-trans-${padIdx}`,
      name: `انتقال مخصص ${padIdx + 1}`,
      category: cat,
      icon: ['✨', '🌀', '💫', '⚡', '🔮', '💥', '🌊', '🎭'][padIdx % 8],
      description: `انتقال مخصص ${padIdx + 1}`,
      duration: dur,
      thumbGradient: `linear-gradient(${padIdx * 13}deg, hsl(${hue}deg 60% 10%), hsl(${(hue + 60) % 360}deg 60% 5%))`,
      color: `hsl(${hue}deg 70% 60%)`,
    });
    padIdx++;
  }

  return items;
}

export const TRANSITIONS_DB: TransitionItem[] = buildTransitions();
export const TRANSITION_CATEGORIES_LIST = [...new Set(TRANSITIONS_DB.map(t => t.category))];
