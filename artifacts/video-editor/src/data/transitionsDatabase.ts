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
  source?: string;
}

// ===================== REAL UNIQUE TRANSITIONS =====================
// Based on: CapCut, Premiere Pro, After Effects, DaVinci Resolve, Final Cut Pro

const TRANSITIONS: TransitionItem[] = [

  // ═══════════════════════════════════════════
  // 🔥 CapCut / TikTok الأكثر تداولاً
  // ═══════════════════════════════════════════
  { id: 'cc-zoom-flash', name: 'زووم فلاش', category: 'CapCut', icon: '⚡', description: 'تكبير مفاجئ مع وميض ضوء، الأكثر شيوعاً في TikTok', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#fff,#1a1aff)', color: '#60a5fa', isTrending: true, source: 'CapCut' },
  { id: 'cc-glitter', name: 'بريق متلألئ', category: 'CapCut', icon: '✨', description: 'جسيمات بريق متناثرة تملأ الشاشة أثناء الانتقال', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#ffd700,#ff69b4)', color: '#fbbf24', isTrending: true, source: 'CapCut' },
  { id: 'cc-shake', name: 'هزة الكاميرا', category: 'CapCut', icon: '📳', description: 'اهتزاز سريع للكاميرا مع انتقال بين المشاهد', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#ff0000)', color: '#ef4444', isTrending: true, source: 'CapCut' },
  { id: 'cc-bounce-in', name: 'ارتداد دخول', category: 'CapCut', icon: '🏀', description: 'المشهد الجديد يقفز من الأسفل بحركة ارتداد مرنة', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#ff6b35,#f7c59f)', color: '#f97316', isTrending: true, source: 'CapCut' },
  { id: 'cc-swirl', name: 'دوامة سريعة', category: 'CapCut', icon: '🌀', description: 'دوران دوامي سريع ينتهي بالمشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#7c3aed,#06b6d4)', color: '#a855f7', isTrending: true, source: 'CapCut' },
  { id: 'cc-neon-flash', name: 'وميض نيون', category: 'CapCut', icon: '💡', description: 'وميض بألوان النيون الصارخة مع انتقال بين المشاهد', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#ff006e,#8338ec)', color: '#f472b6', isTrending: true, source: 'CapCut' },
  { id: 'cc-split-h', name: 'انقسام أفقي', category: 'CapCut', icon: '↔️', description: 'الشاشة تنقسم أفقياً، كل نصف يتحرك بعيداً ليظهر المشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1a1a1a 50%,#2a2a2a 50%)', color: '#6b7280', isTrending: true, source: 'CapCut' },
  { id: 'cc-split-v', name: 'انقسام عمودي', category: 'CapCut', icon: '↕️', description: 'الشاشة تنقسم عمودياً من المنتصف', duration: 0.4, thumbGradient: 'linear-gradient(180deg,#1a1a1a 50%,#2a2a2a 50%)', color: '#9ca3af', source: 'CapCut' },
  { id: 'cc-flash-white', name: 'وميض أبيض', category: 'CapCut', icon: '⬜', description: 'وميض أبيض ناصع يملأ الشاشة ثم يُظهر المشهد الجديد', duration: 0.25, thumbGradient: 'linear-gradient(135deg,#fff,#e0e0e0)', color: '#d1d5db', isTrending: true, source: 'CapCut' },
  { id: 'cc-flash-black', name: 'وميض أسود', category: 'CapCut', icon: '⬛', description: 'وميض أسود مفاجئ ينتهي بالمشهد الجديد', duration: 0.25, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#374151', source: 'CapCut' },
  { id: 'cc-rgb-split', name: 'انفصال RGB', category: 'CapCut', icon: '🎨', description: 'قنوات الألوان الأحمر الأخضر الأزرق تنفصل وتعود معاً', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#ff0000,#00ff00,#0000ff)', color: '#f43f5e', isTrending: true, source: 'CapCut' },
  { id: 'cc-zoom-blur', name: 'تكبير ضبابي', category: 'CapCut', icon: '🔍', description: 'تكبير مع ضبابية حركية نحو المركز', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0f0c29,#302b63)', color: '#818cf8', isTrending: true, source: 'CapCut' },
  { id: 'cc-slide-left', name: 'انزلاق يسار', category: 'CapCut', icon: '◀️', description: 'المشهد الحالي ينزلق لليسار ويأتي المشهد الجديد من اليمين', duration: 0.35, thumbGradient: 'linear-gradient(90deg,#1e3a5f,#0d2035)', color: '#3b82f6', isTrending: true, source: 'CapCut' },
  { id: 'cc-slide-right', name: 'انزلاق يمين', category: 'CapCut', icon: '▶️', description: 'المشهد الحالي ينزلق لليمين ويأتي المشهد الجديد من اليسار', duration: 0.35, thumbGradient: 'linear-gradient(270deg,#1e3a5f,#0d2035)', color: '#60a5fa', source: 'CapCut' },
  { id: 'cc-roll', name: 'لفافة عمودية', category: 'CapCut', icon: '📜', description: 'المشهد يُلف للأعلى كالورقة ويكشف المشهد الجديد', duration: 0.5, thumbGradient: 'linear-gradient(180deg,#1a1200,#2e2000)', color: '#d97706', source: 'CapCut' },
  { id: 'cc-mirror', name: 'مرآة', category: 'CapCut', icon: '🪞', description: 'المشهد يتضاعف كمرآة ثم يندمج مع المشهد الجديد', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0f172a,#1e293b)', color: '#94a3b8', isNew: true, source: 'CapCut' },
  { id: 'cc-stretch-h', name: 'تمدد أفقي', category: 'CapCut', icon: '↔', description: 'المشهد يتمدد أفقياً ثم يضيق ويختفي ليظهر المشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1a0030,#0030aa)', color: '#6366f1', source: 'CapCut' },
  { id: 'cc-stretch-v', name: 'تمدد عمودي', category: 'CapCut', icon: '↕', description: 'المشهد يتمدد عمودياً ثم يتلاشى', duration: 0.4, thumbGradient: 'linear-gradient(180deg,#001a30,#0a3060)', color: '#38bdf8', source: 'CapCut' },
  { id: 'cc-heart-reveal', name: 'كشف قلب', category: 'CapCut', icon: '❤️', description: 'المشهد الجديد يُكشف على شكل قلب من المركز', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#ff006e,#fe7f2d)', color: '#f43f5e', isNew: true, source: 'CapCut' },
  { id: 'cc-star-reveal', name: 'كشف نجمة', category: 'CapCut', icon: '⭐', description: 'المشهد الجديد يظهر على شكل نجمة تتمدد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#ffd700,#ff8c00)', color: '#fbbf24', isNew: true, source: 'CapCut' },
  { id: 'cc-spin-zoom', name: 'دوران مع تكبير', category: 'CapCut', icon: '🔄', description: 'دوران سريع مصحوب بتكبير ينتهي بالمشهد الجديد', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0c0032,#7c3aed)', color: '#a855f7', isTrending: true, source: 'CapCut' },
  { id: 'cc-pixel-dissolve', name: 'تفكك بكسل', category: 'CapCut', icon: '🕹️', description: 'المشهد يتفكك إلى بكسلات ثم يُجمع مشهداً جديداً', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001a00,#003300)', color: '#4ade80', isNew: true, source: 'CapCut' },
  { id: 'cc-ink-wash', name: 'غسيل حبري', category: 'CapCut', icon: '🖌️', description: 'موجة من الحبر تمر وتكشف المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#000,#1a1a00)', color: '#78716c', source: 'CapCut' },
  { id: 'cc-dust', name: 'غبار', category: 'CapCut', icon: '💨', description: 'جسيمات غبار تذري المشهد وتكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#2d1500,#4a2800)', color: '#d4a574', source: 'CapCut' },
  { id: 'cc-flicker', name: 'وميض متكرر', category: 'CapCut', icon: '💫', description: 'المشهد يومض عدة مرات سريعة قبل الانتقال', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#fff,#000)', color: '#9ca3af', isTrending: true, source: 'CapCut' },
  { id: 'cc-color-pop', name: 'انفجار لوني', category: 'CapCut', icon: '🎆', description: 'انفجار لوني في منتصف الشاشة يكشف المشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#ff006e,#ffd700)', color: '#f43f5e', isTrending: true, source: 'CapCut' },
  { id: 'cc-wave', name: 'موجة أفقية', category: 'CapCut', icon: '🌊', description: 'موجة تمر من اليسار لليمين تكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(90deg,#00b4db,#0083b0)', color: '#38bdf8', source: 'CapCut' },
  { id: 'cc-lens', name: 'عدسة كاميرا', category: 'CapCut', icon: '📷', description: 'تأثير عدسة الكاميرا تفتح وتغلق للانتقال', duration: 0.5, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#6b7280', source: 'CapCut' },
  { id: 'cc-film-grain', name: 'حبيبات فيلم', category: 'CapCut', icon: '🎞️', description: 'انتقال مع حبيبات الفيلم القديم على الشاشة', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e1f00)', color: '#a16207', source: 'CapCut' },
  { id: 'cc-kaleidoscope', name: 'كاليدوسكوب', category: 'CapCut', icon: '🔮', description: 'المشهد يتكرر في أنماط متماثلة كالكاليدوسكوب', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)', color: '#818cf8', isNew: true, source: 'CapCut' },
  { id: 'cc-blitz', name: 'بليتز', category: 'CapCut', icon: '⚡', description: 'وميضات برق متعددة تملأ الشاشة', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#facc15,#1a1a00)', color: '#facc15', isTrending: true, source: 'CapCut' },
  { id: 'cc-freeze-frame', name: 'تجميد اللقطة', category: 'CapCut', icon: '🎯', description: 'تجميد مؤقت للمشهد ثم انطلاق للمشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#e0e8ff,#c0cfff)', color: '#818cf8', source: 'CapCut' },
  { id: 'cc-radial-blur', name: 'ضبابية دائرية', category: 'CapCut', icon: '🎯', description: 'ضبابية دائرية تنطلق من المركز للخارج', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff 0%,#000 100%)', color: '#94a3b8', source: 'CapCut' },
  { id: 'cc-mosaic', name: 'فسيفساء', category: 'CapCut', icon: '🧩', description: 'المشهد يتكسر إلى بلاطات فسيفساء ثم ينتقل', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a0030,#301a00)', color: '#c084fc', isNew: true, source: 'CapCut' },
  { id: 'cc-stutter', name: 'تشنج', category: 'CapCut', icon: '📳', description: 'حركة متشنجة ومتقطعة للانتقال بين المشاهد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2a2a2a)', color: '#6b7280', isTrending: true, source: 'CapCut' },
  { id: 'cc-portal', name: 'بوابة', category: 'CapCut', icon: '🌐', description: 'المشهد الجديد يظهر عبر بوابة دائرية تتمدد', duration: 0.6, thumbGradient: 'radial-gradient(circle,#7c3aed,#000)', color: '#a855f7', isNew: true, source: 'CapCut' },
  { id: 'cc-split-diagonal', name: 'قطع قطري', category: 'CapCut', icon: '⧄', description: 'قطع قطري من الزاوية العلوية للسفلية', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a1a1a 50%,#2a2a2a 50%)', color: '#94a3b8', source: 'CapCut' },
  { id: 'cc-stamp', name: 'طابع', category: 'CapCut', icon: '🖊️', description: 'المشهد الجديد يُختم على الشاشة كالطابع', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#001a30,#003366)', color: '#3b82f6', source: 'CapCut' },
  { id: 'cc-broadcast', name: 'بث مباشر', category: 'CapCut', icon: '📡', description: 'انتقال بأسلوب البث التلفزيوني مع خطوط المسح', duration: 0.3, thumbGradient: 'linear-gradient(90deg,#000,#1a1a1a)', color: '#4ade80', source: 'CapCut' },
  { id: 'cc-glide', name: 'انسياب', category: 'CapCut', icon: '🛷', description: 'انزلاق ناعم وبطيء كالانسياب على الجليد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', color: '#38bdf8', source: 'CapCut' },
  { id: 'cc-twirl', name: 'التواء', category: 'CapCut', icon: '🌀', description: 'المشهد يلتوي على نفسه كالبرغي ثم يُكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', color: '#818cf8', isNew: true, source: 'CapCut' },
  { id: 'cc-speed-ramp', name: 'تسريع لحظي', category: 'CapCut', icon: '🏎️', description: 'تسارع مفاجئ في نهاية المشهد ينتقل للمشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1a0500,#ff4500)', color: '#f97316', isTrending: true, source: 'CapCut' },
  { id: 'cc-droplet', name: 'قطرة ماء', category: 'CapCut', icon: '💧', description: 'قطرة ماء تسقط وتنشر المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001020,#00303a)', color: '#06b6d4', source: 'CapCut' },
  { id: 'cc-shockwave', name: 'موجة صدمة', category: 'CapCut', icon: '💥', description: 'موجة صدمة تنطلق من المركز وتحطم المشهد', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#fff,#ff4500)', color: '#f97316', isTrending: true, source: 'CapCut' },
  { id: 'cc-zoom-rotate', name: 'تكبير دوار', category: 'CapCut', icon: '🔄', description: 'تكبير مصحوب بدوران 45 درجة للانتقال', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0c0032,#320070)', color: '#c084fc', source: 'CapCut' },
  { id: 'cc-paper-tear', name: 'تمزيق ورق', category: 'CapCut', icon: '📄', description: 'الشاشة تُمزق كالورقة لتكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#f5f5f5,#e0e0e0)', color: '#6b7280', isNew: true, source: 'CapCut' },
  { id: 'cc-liquid-fill', name: 'ملء سائل', category: 'CapCut', icon: '🧪', description: 'سائل يملأ الشاشة ليكشف المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(180deg,#000 50%,#0ea5e9 50%)', color: '#0ea5e9', isNew: true, source: 'CapCut' },
  { id: 'cc-neon-lines', name: 'خطوط نيون', category: 'CapCut', icon: '📊', description: 'خطوط نيون تتحرك عبر الشاشة للانتقال', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#ff006e,#8338ec,#3a86ff)', color: '#a855f7', isNew: true, source: 'CapCut' },

  // ═══════════════════════════════════════════
  // 🎬 Adobe Premiere Pro انتقالات بريمير
  // ═══════════════════════════════════════════
  { id: 'pr-cross-dissolve', name: 'تداخل متقاطع', category: 'بريمير', icon: '🎭', description: 'Cross Dissolve - تداخل الشفافية بين مشهدين، الانتقال الكلاسيكي الأساسي', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280', isTrending: true, source: 'Premiere' },
  { id: 'pr-dip-black', name: 'غوص للأسود', category: 'بريمير', icon: '⬛', description: 'Dip to Black - الشاشة تتلاشى للأسود ثم تبدأ من الأسود', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#374151', source: 'Premiere' },
  { id: 'pr-dip-white', name: 'غوص للأبيض', category: 'بريمير', icon: '⬜', description: 'Dip to White - الشاشة تتلاشى للأبيض ثم تعود', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#fff,#f0f0f0)', color: '#d1d5db', source: 'Premiere' },
  { id: 'pr-film-dissolve', name: 'تلاشي فيلمي', category: 'بريمير', icon: '🎞️', description: 'Film Dissolve - تلاشي بتدرج ضوء طبيعي كالأفلام الإيجابية', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e1f00)', color: '#a16207', source: 'Premiere' },
  { id: 'pr-additive-dissolve', name: 'تلاشي تراكمي', category: 'بريمير', icon: '✨', description: 'Additive Dissolve - تداخل تراكمي يرفع السطوع أثناء الانتقال', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a3d,#3d3d7a)', color: '#818cf8', source: 'Premiere' },
  { id: 'pr-clock-wipe', name: 'مسح ساعة', category: 'بريمير', icon: '🕐', description: 'Clock Wipe - مسح دائري يشبه عقرب الساعة ينكشف المشهد الجديد', duration: 0.7, thumbGradient: 'radial-gradient(circle,#1a1a1a,#2e2e2e)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-gradient-wipe', name: 'مسح تدرجي', category: 'بريمير', icon: '🌅', description: 'Gradient Wipe - مسح يتبع خريطة تدرج مخصصة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#ff6b35,#004e92)', color: '#f97316', source: 'Premiere' },
  { id: 'pr-barn-doors', name: 'أبواب حظيرة', category: 'بريمير', icon: '🚪', description: 'Barn Doors - لوحتان تنفتحان من المنتصف كأبواب المزرعة', duration: 0.7, thumbGradient: 'linear-gradient(90deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-venetian-blinds', name: 'شرائح ستارة', category: 'بريمير', icon: '🪟', description: 'Venetian Blinds - شرائح أفقية تتفتح كستائر الشرائح', duration: 0.6, thumbGradient: 'linear-gradient(180deg,#1a1a1a,#0d0d0d,#1a1a1a,#0d0d0d)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-iris-round', name: 'قزحية دائرية', category: 'بريمير', icon: '👁️', description: 'Iris Round - دائرة تتوسع من المركز لتكشف المشهد الجديد', duration: 0.6, thumbGradient: 'radial-gradient(circle,#0ea5e9,#000)', color: '#38bdf8', source: 'Premiere' },
  { id: 'pr-iris-box', name: 'قزحية مربع', category: 'بريمير', icon: '⬛', description: 'Iris Box - مربع يتوسع من المركز', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0ea5e9,#000)', color: '#60a5fa', source: 'Premiere' },
  { id: 'pr-iris-cross', name: 'قزحية صليب', category: 'بريمير', icon: '➕', description: 'Iris Cross - شكل صليب يتوسع لكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0ea5e9,#1a1a1a)', color: '#38bdf8', source: 'Premiere' },
  { id: 'pr-push-left', name: 'دفع لليسار', category: 'بريمير', icon: '◀️', description: 'Push - المشهد الجديد يدفع المشهد الحالي لليسار كتحريك الشرائح', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1e3a5f,#0d2035)', color: '#3b82f6', source: 'Premiere' },
  { id: 'pr-push-right', name: 'دفع لليمين', category: 'بريمير', icon: '▶️', description: 'Push - المشهد الجديد يدفع المشهد الحالي لليمين', duration: 0.4, thumbGradient: 'linear-gradient(270deg,#1e3a5f,#0d2035)', color: '#60a5fa', source: 'Premiere' },
  { id: 'pr-push-up', name: 'دفع للأعلى', category: 'بريمير', icon: '▲', description: 'Push - المشهد الجديد يدفع المشهد الحالي للأعلى', duration: 0.4, thumbGradient: 'linear-gradient(0deg,#1e3a5f,#0d2035)', color: '#93c5fd', source: 'Premiere' },
  { id: 'pr-push-down', name: 'دفع للأسفل', category: 'بريمير', icon: '▼', description: 'Push - المشهد الجديد يدفع المشهد الحالي للأسفل', duration: 0.4, thumbGradient: 'linear-gradient(180deg,#1e3a5f,#0d2035)', color: '#bfdbfe', source: 'Premiere' },
  { id: 'pr-slide-left', name: 'انزلاق يسار', category: 'بريمير', icon: '↩️', description: 'Slide - المشهد الجديد ينزلق من اليمين بينما يبقى المشهد الحالي ثابتاً', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#0d2035,#1e3a5f)', color: '#3b82f6', source: 'Premiere' },
  { id: 'pr-slide-right', name: 'انزلاق يمين', category: 'بريمير', icon: '↪️', description: 'Slide - المشهد الجديد ينزلق من اليسار', duration: 0.5, thumbGradient: 'linear-gradient(270deg,#0d2035,#1e3a5f)', color: '#60a5fa', source: 'Premiere' },
  { id: 'pr-zoom-center', name: 'تكبير من المركز', category: 'بريمير', icon: '🎯', description: 'Center Merge - المشهدان يتقاربان من الأطراف للمركز', duration: 0.5, thumbGradient: 'radial-gradient(circle,#1a1a1a,#0d0d0d)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-split-h', name: 'تقسيم أفقي', category: 'بريمير', icon: '⊟', description: 'Split - الشاشة تنقسم أفقياً والجزءان يتحركان', duration: 0.5, thumbGradient: 'linear-gradient(180deg,#1a1a1a 50%,#0d0d0d 50%)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-wipe-left', name: 'مسح يسار', category: 'بريمير', icon: '⬅️', description: 'Linear Wipe - خط عمودي يمسح المشهد من اليمين لليسار', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-wipe-right', name: 'مسح يمين', category: 'بريمير', icon: '➡️', description: 'Linear Wipe - خط عمودي يمسح المشهد من اليسار لليمين', duration: 0.5, thumbGradient: 'linear-gradient(270deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-wipe-up', name: 'مسح للأعلى', category: 'بريمير', icon: '⬆️', description: 'Linear Wipe - خط أفقي يمسح المشهد من الأسفل للأعلى', duration: 0.5, thumbGradient: 'linear-gradient(0deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-wipe-down', name: 'مسح للأسفل', category: 'بريمير', icon: '⬇️', description: 'Linear Wipe - خط أفقي يمسح المشهد من الأعلى للأسفل', duration: 0.5, thumbGradient: 'linear-gradient(180deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-pinwheel', name: 'دوار ريح', category: 'بريمير', icon: '🌀', description: 'Pinwheel - دوار ريح يدور ليكشف المشهد الجديد', duration: 0.7, thumbGradient: 'conic-gradient(#1a1a1a,#2e2e2e,#1a1a1a)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-stretch-in', name: 'شد للداخل', category: 'بريمير', icon: '🔲', description: 'Stretch - المشهد يتمدد للداخل كالمطاط', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0f0c29,#1a1545)', color: '#818cf8', source: 'Premiere' },
  { id: 'pr-tumble-away', name: 'تدحرج', category: 'بريمير', icon: '⬜', description: 'Tumble Away - المشهد الحالي يتدحرج للأسفل في الفضاء ثلاثي الأبعاد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d2e)', color: '#818cf8', source: 'Premiere' },
  { id: 'pr-swap', name: 'مقايضة', category: 'بريمير', icon: '🔁', description: 'Swap - المشهدان يتبادلان الأماكن في حركة متزامنة', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1e3a5f,#5f1e1e)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-doors', name: 'أبواب', category: 'بريمير', icon: '🚪', description: 'Doors - بابان يتفتحان أو يتقاربان عند الانتقال', duration: 0.7, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#000,#1a1a1a)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-morph-cut', name: 'قطع تحويلي', category: 'بريمير', icon: '✂️', description: 'Morph Cut - انتقال سلس لتوصيل أجزاء المقابلات بدون قطع واضح', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-center-split', name: 'انقسام مركزي', category: 'بريمير', icon: '⊞', description: 'Center Split - الشاشة تنقسم من المركز للخارج', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1a1a1a 50%,#0d0d0d 50%)', color: '#9ca3af', source: 'Premiere' },
  { id: 'pr-cross-zoom', name: 'تكبير متقاطع', category: 'بريمير', icon: '🔍', description: 'Cross Zoom - التكبير في نهاية المشهد والتصغير في بداية الجديد', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff,#000)', color: '#94a3b8', isTrending: true, source: 'Premiere' },
  { id: 'pr-cube-spin', name: 'تدوير مكعب', category: 'بريمير', icon: '📦', description: 'Cube Spin - مكعب ثلاثي الأبعاد يدور للانتقال', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d2e)', color: '#818cf8', source: 'Premiere' },
  { id: 'pr-page-peel', name: 'تقشير صفحة', category: 'بريمير', icon: '📃', description: 'Page Peel - زاوية الصفحة تتقشر كالكتاب', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#f5f5f5,#e0e0e0)', color: '#6b7280', source: 'Premiere' },
  { id: 'pr-page-roll', name: 'لف صفحة', category: 'بريمير', icon: '📄', description: 'Page Roll - الصفحة تُلف للكشف عن الجزء التالي', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e2000)', color: '#d97706', source: 'Premiere' },
  { id: 'pr-sphere', name: 'كرة', category: 'بريمير', icon: '🌐', description: 'Sphere - المشهد يُلف على كرة ثلاثية الأبعاد', duration: 1.0, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#60a5fa', source: 'Premiere' },
  { id: 'pr-swing-in', name: 'تأرجح للداخل', category: 'بريمير', icon: '🎠', description: 'Swing In - المشهد الجديد يتأرجح للداخل كباب', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a0030,#2e0060)', color: '#c084fc', source: 'Premiere' },

  // ═══════════════════════════════════════════
  // 🎨 Adobe After Effects انتقالات آفتر إفكت
  // ═══════════════════════════════════════════
  { id: 'ae-block-dissolve', name: 'تفكك كتل', category: 'آفتر إفكت', icon: '🧱', description: 'Block Dissolve - المشهد يتفكك إلى كتل مستطيلة عشوائية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d0d)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-card-wipe', name: 'مسح بطاقات', category: 'آفتر إفكت', icon: '🃏', description: 'Card Wipe - المشهد يتفكك إلى بطاقات تتقلب لتكشف المشهد الجديد', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#001a30,#002e50)', color: '#38bdf8', source: 'After Effects' },
  { id: 'ae-cc-light-wipe', name: 'مسح ضوئي CC', category: 'آفتر إفكت', icon: '💡', description: 'CC Light Wipe - مسح بتأثير ضوئي مدهش من مركز واحد', duration: 0.7, thumbGradient: 'radial-gradient(circle,#ffd700,#ff4500,#000)', color: '#fbbf24', isTrending: true, source: 'After Effects' },
  { id: 'ae-cc-twister', name: 'مزلاج CC', category: 'آفتر إفكت', icon: '🌪️', description: 'CC Twister - المشهد يلتف كالإعصار', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0f0c29,#302b63)', color: '#818cf8', source: 'After Effects' },
  { id: 'ae-cc-grid-wipe', name: 'مسح شبكي CC', category: 'آفتر إفكت', icon: '⊞', description: 'CC Grid Wipe - شبكة من المستطيلات تتفتح لكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001a00,#002e00)', color: '#4ade80', source: 'After Effects' },
  { id: 'ae-radial-wipe', name: 'مسح شعاعي', category: 'آفتر إفكت', icon: '☀️', description: 'Radial Wipe - مسح دائري بشعاع من نقطة مركزية', duration: 0.6, thumbGradient: 'conic-gradient(#1a1a1a,#3a3a3a,#1a1a1a)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-venetian-blinds', name: 'ستائر فينيسية', category: 'آفتر إفكت', icon: '🪟', description: 'Venetian Blinds - شرائح أفقية تتبدل كستائر البندقية', duration: 0.6, thumbGradient: 'repeating-linear-gradient(0deg,#1a1a1a,#1a1a1a 5px,#2e2e2e 5px,#2e2e2e 10px)', color: '#6b7280', source: 'After Effects' },
  { id: 'ae-checker-wipe', name: 'مسح رقعة شطرنج', category: 'آفتر إفكت', icon: '♟️', description: 'Checker Wipe - مربعات رقعة الشطرنج تتبادل لتكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1a1a 25%,#2e2e2e 25%,#2e2e2e 50%,#1a1a1a 50%)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-linear-wipe', name: 'مسح خطي', category: 'آفتر إفكت', icon: '📏', description: 'Linear Wipe - خط مستقيم يمر بزاوية قابلة للضبط', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280', source: 'After Effects' },
  { id: 'ae-luma-key', name: 'مفتاح لومينانس', category: 'آفتر إفكت', icon: '🌟', description: 'Luma Key Transition - استخدام سطوع الصورة كقناع للانتقال', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#fff,#000)', color: '#d1d5db', source: 'After Effects' },
  { id: 'ae-motion-tile', name: 'بلاط متحرك', category: 'آفتر إفكت', icon: '🧩', description: 'Motion Tile - المشهد يتكرر كبلاط متحرك', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-polar-coordinates', name: 'إحداثيات قطبية', category: 'آفتر إفكت', icon: '🎯', description: 'Polar Coordinates - تحويل المشهد لإحداثيات قطبية', duration: 0.8, thumbGradient: 'conic-gradient(from 0deg,#1a1a1a,#3a3a3a)', color: '#818cf8', source: 'After Effects' },
  { id: 'ae-shatter', name: 'تحطيم', category: 'آفتر إفكت', icon: '💥', description: 'Shatter - المشهد يتحطم إلى قطع تتطاير في الفضاء ثلاثي الأبعاد', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d0d)', color: '#f43f5e', isTrending: true, source: 'After Effects' },
  { id: 'ae-wave-warp', name: 'تلويح موجي', category: 'آفتر إفكت', icon: '🌊', description: 'Wave Warp Transition - موجات تشوه المشهد قبل الانتقال', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001020,#00203a)', color: '#0ea5e9', source: 'After Effects' },
  { id: 'ae-turbulent-displace', name: 'تشتيت مضطرب', category: 'آفتر إفكت', icon: '🌪️', description: 'Turbulent Displace - تشويه عشوائي مضطرب للمشهد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#0f0c29,#24243e)', color: '#a78bfa', source: 'After Effects' },
  { id: 'ae-fractal-noise', name: 'ضوضاء كسورية', category: 'آفتر إفكت', icon: '🔮', description: 'Fractal Noise - انتقال عبر ضوضاء كسورية جميلة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#818cf8', source: 'After Effects' },
  { id: 'ae-glitch-displace', name: 'تشويش خلل', category: 'آفتر إفكت', icon: '📺', description: 'Glitch Displacement - خلل رقمي يشوه المشهد قبل الانتقال', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#ff0000,#00ff00,#0000ff)', color: '#f43f5e', isTrending: true, source: 'After Effects' },
  { id: 'ae-cc-page-turn', name: 'قلب صفحة CC', category: 'آفتر إفكت', icon: '📖', description: 'CC Page Turn - صفحة تنقلب بشكل ثلاثي الأبعاد واقعي', duration: 0.9, thumbGradient: 'linear-gradient(135deg,#f5f5f5,#e0e0e0)', color: '#6b7280', source: 'After Effects' },
  { id: 'ae-optical-flares', name: 'انعكاسات بصرية', category: 'آفتر إفكت', icon: '☀️', description: 'Optical Flares Transition - انعكاسات عدسة بصرية أثناء الانتقال', duration: 0.6, thumbGradient: 'radial-gradient(circle,#fff8dc,#1a1400)', color: '#fbbf24', isTrending: true, source: 'After Effects' },
  { id: 'ae-particular', name: 'جسيمات Trapcode', category: 'آفتر إفكت', icon: '✨', description: 'Trapcode Particular - جسيمات جميلة تتشكل لتكوّن المشهد الجديد', duration: 1.2, thumbGradient: 'radial-gradient(circle,#ffd700,#000)', color: '#fbbf24', isNew: true, source: 'After Effects' },
  { id: 'ae-glow', name: 'توهج خارجي', category: 'آفتر إفكت', icon: '🌟', description: 'Glow Transition - توهج يتمدد من حواف الصورة', duration: 0.6, thumbGradient: 'radial-gradient(circle,#fff,#1a1a1a)', color: '#fde68a', source: 'After Effects' },
  { id: 'ae-echo', name: 'صدى', category: 'آفتر إفكت', icon: '👥', description: 'Echo Transition - طبقات متعددة من المشهد بتأخيرات مختلفة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-time-displacement', name: 'إزاحة زمنية', category: 'آفتر إفكت', icon: '⏰', description: 'Time Displacement - انتقال عبر خريطة تزيح الإطارات زمنياً', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0f0c29,#302b63)', color: '#818cf8', isNew: true, source: 'After Effects' },
  { id: 'ae-corner-pin', name: 'تثبيت الزوايا', category: 'آفتر إفكت', icon: '📌', description: 'Corner Pin - المشهد يتحول لمستطيل منظوري قبل الانتقال', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d2e)', color: '#818cf8', source: 'After Effects' },
  { id: 'ae-bulge', name: 'انتفاخ', category: 'آفتر إفكت', icon: '🫧', description: 'Bulge - المشهد ينتفخ من المركز قبل الانتقال', duration: 0.5, thumbGradient: 'radial-gradient(circle,#2e2e2e,#1a1a1a)', color: '#9ca3af', source: 'After Effects' },
  { id: 'ae-liquify', name: 'تسييل', category: 'آفتر إفكت', icon: '🌊', description: 'Liquify - المشهد يُسال ويتحول إلى سائل', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#001020,#003040)', color: '#38bdf8', isNew: true, source: 'After Effects' },
  { id: 'ae-stretch-dissolve', name: 'تمدد وتلاشٍ', category: 'آفتر إفكت', icon: '↔️', description: 'Stretch Dissolve - المشهد يتمدد ويتلاشى في نفس الوقت', duration: 0.6, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#2e2e2e)', color: '#6b7280', source: 'After Effects' },
  { id: 'ae-3d-flip', name: 'قلب ثلاثي الأبعاد', category: 'آفتر إفكت', icon: '🔄', description: '3D Flip - المشهد يقلب في الفضاء ثلاثي الأبعاد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d2e)', color: '#818cf8', isTrending: true, source: 'After Effects' },
  { id: 'ae-cube-rotate', name: 'مكعب دوار', category: 'آفتر إفكت', icon: '📦', description: 'Cube Rotation - مكعب ثلاثي الأبعاد يدور بين المشهدين', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0a0a0a,#1a1a2e)', color: '#818cf8', source: 'After Effects' },
  { id: 'ae-reveal-mask', name: 'كشف بالقناع', category: 'آفتر إفكت', icon: '🎭', description: 'Reveal with Animated Mask - قناع متحرك يكشف المشهد الجديد تدريجياً', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#9ca3af', source: 'After Effects' },

  // ═══════════════════════════════════════════
  // 🎬 DaVinci Resolve / Final Cut Pro
  // ═══════════════════════════════════════════
  { id: 'dv-cross-dissolve', name: 'تداخل داVinci', category: 'DaVinci', icon: '🎬', description: 'تداخل DaVinci Resolve الاحترافي بمعالجة لونية دقيقة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0a0a,#0a0a1a)', color: '#6b7280', source: 'DaVinci' },
  { id: 'dv-ink-well', name: 'حوض حبر', category: 'DaVinci', icon: '🖊️', description: 'Ink Well - موجة حبر تنساب لتغطية المشهد وتكشف الجديد', duration: 0.8, thumbGradient: 'linear-gradient(180deg,#000,#1a1a00)', color: '#78716c', isNew: true, source: 'DaVinci' },
  { id: 'dv-film-burn', name: 'احتراق فيلم', category: 'DaVinci', icon: '🔥', description: 'Film Burn - الفيلم يحترق من المنتصف ليكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a0500,#3d1000)', color: '#f97316', isTrending: true, source: 'DaVinci' },
  { id: 'dv-smooth-cut', name: 'قطع سلس', category: 'DaVinci', icon: '✂️', description: 'Smooth Cut - قطع احترافي بتمزيج ذكي بين المشاهد', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280', source: 'DaVinci' },
  { id: 'dv-subtitles-wipe', name: 'مسح ترجمة', category: 'DaVinci', icon: '📝', description: 'خط أفقي يمسح المشهد كتقليد شاشة الأخبار', duration: 0.4, thumbGradient: 'linear-gradient(0deg,#1a1a1a 50%,#2e2e2e 50%)', color: '#9ca3af', source: 'DaVinci' },
  { id: 'dv-prism', name: 'منشور ضوئي', category: 'DaVinci', icon: '🌈', description: 'المشهد يمر عبر منشور ضوئي يكسر الألوان', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#ff006e,#ffd700,#00ff00,#0000ff)', color: '#f43f5e', isNew: true, source: 'DaVinci' },
  { id: 'fc-fly-in', name: 'طيران للداخل', category: 'DaVinci', icon: '✈️', description: 'Final Cut Pro - المشهد الجديد يطير للداخل بمنظور ثلاثي الأبعاد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#001020,#001a30)', color: '#38bdf8', source: 'Final Cut' },
  { id: 'fc-mosaic', name: 'فسيفساء FC', category: 'DaVinci', icon: '🧩', description: 'Final Cut Pro - المشهد يتجمع من قطع فسيفساء متطايرة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a001a,#001a1a)', color: '#c084fc', source: 'Final Cut' },
  { id: 'fc-light-tunnel', name: 'نفق ضوئي', category: 'DaVinci', icon: '🕳️', description: 'Final Cut - المشهد يمر عبر نفق من الضوء المتدفق', duration: 0.7, thumbGradient: 'radial-gradient(circle,#fff,#0000ff)', color: '#818cf8', isNew: true, source: 'Final Cut' },
  { id: 'fc-spin-out', name: 'دوران خروج', category: 'DaVinci', icon: '🌀', description: 'Final Cut - المشهد يدور ويخرج بينما يدخل الجديد', duration: 0.5, thumbGradient: 'conic-gradient(#1a1a1a,#2e2e2e)', color: '#6b7280', source: 'Final Cut' },

  // ═══════════════════════════════════════════
  // 💫 تلاشي - Fades (unique styles)
  // ═══════════════════════════════════════════
  { id: 'fade-black', name: 'تلاشي أسود', category: 'تلاشي', icon: '⬛', description: 'التلاشي الأكثر شيوعاً - يتلاشى للأسود ويظهر من الأسود', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#374151' },
  { id: 'fade-white', name: 'تلاشي أبيض', category: 'تلاشي', icon: '⬜', description: 'يتلاشى للأبيض الناصع، شعور بالنعومة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#fff,#f0f0f0)', color: '#d1d5db' },
  { id: 'fade-luminance', name: 'تلاشي سطوع', category: 'تلاشي', icon: '✨', description: 'تلاشي يعتمد على قيم السطوع لانتقال طبيعي', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#2a2a2a,#1a1a1a)', color: '#9ca3af' },
  { id: 'fade-warm', name: 'تلاشي دافئ', category: 'تلاشي', icon: '🌅', description: 'يتلاشى بدرجة برتقالية/ذهبية دافئة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0800,#2d1400)', color: '#f97316' },
  { id: 'fade-cold', name: 'تلاشي بارد', category: 'تلاشي', icon: '❄️', description: 'يتلاشى بدرجة زرقاء باردة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#001a3d,#000d20)', color: '#60a5fa' },
  { id: 'fade-purple', name: 'تلاشي بنفسجي', category: 'تلاشي', icon: '💜', description: 'يتلاشى بدرجة بنفسجية ملكية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0030,#0d0020)', color: '#a855f7' },
  { id: 'fade-green', name: 'تلاشي أخضر', category: 'تلاشي', icon: '💚', description: 'يتلاشى بدرجة خضراء طبيعية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#001a00,#000d00)', color: '#22c55e' },
  { id: 'fade-red', name: 'تلاشي أحمر', category: 'تلاشي', icon: '❤️', description: 'يتلاشى بدرجة حمراء مكثفة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0000,#0d0000)', color: '#ef4444' },
  { id: 'fade-pink', name: 'تلاشي وردي', category: 'تلاشي', icon: '🌸', description: 'يتلاشى بدرجة وردية رومانسية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a001a,#0d000d)', color: '#f472b6' },
  { id: 'fade-gold', name: 'تلاشي ذهبي', category: 'تلاشي', icon: '✨', description: 'يتلاشى بلمعان ذهبي فاخر', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0d00,#0d0700)', color: '#fbbf24' },
  { id: 'fade-cross', name: 'تداخل متصاعد', category: 'تلاشي', icon: '🔀', description: 'المشهد الجديد يظهر بينما يختفي القديم تدريجياً', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280' },
  { id: 'fade-blur', name: 'تلاشي ضبابي', category: 'تلاشي', icon: '🌫️', description: 'يتلاشى مع ضبابية تدريجية قبل الانتقال', duration: 0.9, thumbGradient: 'linear-gradient(135deg,#1e1e2e,#0d0d1a)', color: '#818cf8' },
  { id: 'fade-sparkle', name: 'تلاشي بريقي', category: 'تلاشي', icon: '✨', description: 'يتلاشى مع نثر جسيمات بريق ذهبية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1200,#2d1f00)', color: '#fbbf24', isNew: true },
  { id: 'fade-iris', name: 'تلاشي قزحي', category: 'تلاشي', icon: '👁️', description: 'يتلاشى عبر تضييق دائرة من المركز', duration: 0.7, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#9ca3af' },
  { id: 'fade-slow', name: 'تلاشي بطيء جداً', category: 'تلاشي', icon: '🐌', description: 'تلاشي بطيء للغاية لمشاهد التأمل والهدوء', duration: 2.0, thumbGradient: 'linear-gradient(135deg,#0a0a0a,#000)', color: '#374151' },
  { id: 'fade-fast', name: 'تلاشي خاطف', category: 'تلاشي', icon: '⚡', description: 'تلاشي فوري حاد للمشاهد الإجرائية السريعة', duration: 0.15, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#000)', color: '#9ca3af' },
  { id: 'fade-sepia', name: 'تلاشي سيبيا', category: 'تلاشي', icon: '🟤', description: 'يتلاشى بلون السيبيا الدافئ لأجواء تاريخية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#2d1b00,#1a1000)', color: '#d97706' },
  { id: 'fade-dream', name: 'تلاشي حلمي', category: 'تلاشي', icon: '💭', description: 'تلاشي مع تأثير حلمي ناعم جداً', duration: 1.2, thumbGradient: 'linear-gradient(135deg,#1a0030,#0d1a30)', color: '#c084fc' },

  // ═══════════════════════════════════════════
  // 🎞️ انزلاق احترافي - Professional Slides
  // ═══════════════════════════════════════════
  { id: 'slide-cover-left', name: 'تغطية يسار', category: 'انزلاق', icon: '◀️', description: 'المشهد الجديد يغطي المشهد الحالي من اليمين نحو اليسار', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#1e3a5f,#0d2035)', color: '#3b82f6' },
  { id: 'slide-cover-right', name: 'تغطية يمين', category: 'انزلاق', icon: '▶️', description: 'المشهد الجديد يغطي المشهد الحالي من اليسار نحو اليمين', duration: 0.4, thumbGradient: 'linear-gradient(270deg,#1e3a5f,#0d2035)', color: '#60a5fa' },
  { id: 'slide-cover-up', name: 'تغطية للأعلى', category: 'انزلاق', icon: '▲', description: 'المشهد الجديد يغطي من الأسفل نحو الأعلى', duration: 0.4, thumbGradient: 'linear-gradient(0deg,#1e3a5f,#0d2035)', color: '#93c5fd' },
  { id: 'slide-cover-down', name: 'تغطية للأسفل', category: 'انزلاق', icon: '▼', description: 'المشهد الجديد يغطي من الأعلى نحو الأسفل', duration: 0.4, thumbGradient: 'linear-gradient(180deg,#1e3a5f,#0d2035)', color: '#bfdbfe' },
  { id: 'slide-reveal-left', name: 'كشف يسار', category: 'انزلاق', icon: '🔓', description: 'المشهد الحالي ينزلق يساراً ليكشف المشهد الجديد الثابت خلفه', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#0d2035,#1e3a5f)', color: '#3b82f6' },
  { id: 'slide-reveal-right', name: 'كشف يمين', category: 'انزلاق', icon: '🔓', description: 'المشهد الحالي ينزلق يميناً ليكشف المشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(270deg,#0d2035,#1e3a5f)', color: '#60a5fa' },
  { id: 'slide-parallax-left', name: 'منظور متوازٍ يسار', category: 'انزلاق', icon: '↩️', description: 'انزلاق بمنظور متوازٍ - المشهد الجديد أسرع من المشهد القديم', duration: 0.6, thumbGradient: 'linear-gradient(90deg,#1e1e1e,#2e2e2e)', color: '#9ca3af', isTrending: true },
  { id: 'slide-parallax-right', name: 'منظور متوازٍ يمين', category: 'انزلاق', icon: '↪️', description: 'انزلاق منظور متوازٍ نحو اليمين', duration: 0.6, thumbGradient: 'linear-gradient(270deg,#1e1e1e,#2e2e2e)', color: '#9ca3af' },
  { id: 'slide-elastic-left', name: 'انزلاق مطاطي يسار', category: 'انزلاق', icon: '🎾', description: 'انزلاق بحركة مطاطية منبثقة من اليمين', duration: 0.6, thumbGradient: 'linear-gradient(90deg,#0f2e0f,#0a1f0a)', color: '#22c55e', isNew: true },
  { id: 'slide-elastic-right', name: 'انزلاق مطاطي يمين', category: 'انزلاق', icon: '🎾', description: 'انزلاق مطاطي من اليسار', duration: 0.6, thumbGradient: 'linear-gradient(270deg,#0f2e0f,#0a1f0a)', color: '#22c55e' },
  { id: 'slide-diagonal-tl', name: 'قطري أعلى يسار', category: 'انزلاق', icon: '↖️', description: 'انزلاق قطري من الزاوية السفلية اليمنى نحو الأعلى اليسار', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1e3a5f,#0d2035)', color: '#38bdf8' },
  { id: 'slide-diagonal-tr', name: 'قطري أعلى يمين', category: 'انزلاق', icon: '↗️', description: 'انزلاق قطري نحو الأعلى اليمين', duration: 0.5, thumbGradient: 'linear-gradient(45deg,#1e3a5f,#0d2035)', color: '#60a5fa' },
  { id: 'slide-diagonal-bl', name: 'قطري أسفل يسار', category: 'انزلاق', icon: '↙️', description: 'انزلاق قطري نحو الأسفل اليسار', duration: 0.5, thumbGradient: 'linear-gradient(225deg,#1e3a5f,#0d2035)', color: '#93c5fd' },
  { id: 'slide-diagonal-br', name: 'قطري أسفل يمين', category: 'انزلاق', icon: '↘️', description: 'انزلاق قطري نحو الأسفل اليمين', duration: 0.5, thumbGradient: 'linear-gradient(315deg,#1e3a5f,#0d2035)', color: '#bfdbfe' },
  { id: 'slide-accordion-h', name: 'أكورديون أفقي', category: 'انزلاق', icon: '🪗', description: 'المشهد يُكوّر أفقياً كالأكورديون', duration: 0.7, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#000,#1a1a1a)', color: '#9ca3af', isNew: true },
  { id: 'slide-accordion-v', name: 'أكورديون عمودي', category: 'انزلاق', icon: '🪗', description: 'المشهد يُكوّر عمودياً كالأكورديون', duration: 0.7, thumbGradient: 'linear-gradient(0deg,#1a1a1a,#000,#1a1a1a)', color: '#9ca3af' },
  { id: 'slide-bounce-left', name: 'ارتداد يسار', category: 'انزلاق', icon: '🏀', description: 'انزلاق مع ارتداد مرن عند نهاية الحركة', duration: 0.7, thumbGradient: 'linear-gradient(90deg,#1a3a1a,#0d2035)', color: '#22c55e', isTrending: true },
  { id: 'slide-bounce-right', name: 'ارتداد يمين', category: 'انزلاق', icon: '🏀', description: 'انزلاق مع ارتداد مرن من اليسار', duration: 0.7, thumbGradient: 'linear-gradient(270deg,#1a3a1a,#0d2035)', color: '#4ade80' },

  // ═══════════════════════════════════════════
  // 🔍 تكبير وتصغير - Zoom Transitions
  // ═══════════════════════════════════════════
  { id: 'zoom-in-center', name: 'تكبير من المركز', category: 'تكبير', icon: '🔍', description: 'المشهد الجديد يتكبر من نقطة المركز ليملأ الشاشة', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff,#000)', color: '#94a3b8', isTrending: true },
  { id: 'zoom-out-center', name: 'تصغير للمركز', category: 'تكبير', icon: '🔎', description: 'المشهد الحالي يتصغر نحو المركز ثم يأتي المشهد الجديد', duration: 0.5, thumbGradient: 'radial-gradient(circle,#000,#fff)', color: '#94a3b8' },
  { id: 'zoom-in-top-left', name: 'تكبير من أعلى يسار', category: 'تكبير', icon: '↖️', description: 'المشهد الجديد يتكبر من الزاوية العلوية اليسرى', duration: 0.5, thumbGradient: 'radial-gradient(ellipse at 0% 0%,#fff,#000)', color: '#9ca3af' },
  { id: 'zoom-in-top-right', name: 'تكبير من أعلى يمين', category: 'تكبير', icon: '↗️', description: 'تكبير من الزاوية العلوية اليمنى', duration: 0.5, thumbGradient: 'radial-gradient(ellipse at 100% 0%,#fff,#000)', color: '#9ca3af' },
  { id: 'zoom-blur-in', name: 'تكبير ضبابي للداخل', category: 'تكبير', icon: '🌀', description: 'تكبير مع ضبابية حركية قوية نحو الداخل', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff 0%,#1a1a1a 100%)', color: '#818cf8', isTrending: true },
  { id: 'zoom-blur-out', name: 'تصغير ضبابي للخارج', category: 'تكبير', icon: '💫', description: 'تصغير مع ضبابية حركية قوية نحو الخارج', duration: 0.5, thumbGradient: 'radial-gradient(circle,#1a1a1a 0%,#fff 100%)', color: '#818cf8' },
  { id: 'zoom-dolly', name: 'تتبع بالكاميرا', category: 'تكبير', icon: '🎥', description: 'Dolly Zoom - الكاميرا تقترب بينما العدسة تتباعد', duration: 0.8, thumbGradient: 'radial-gradient(circle,#1a3a5f,#000)', color: '#3b82f6', isNew: true },
  { id: 'zoom-ken-burns', name: 'كين بيرنز', category: 'تكبير', icon: '🎞️', description: 'Ken Burns - تكبير وتحريك ناعم مصحوب بالانتقال', duration: 1.5, thumbGradient: 'linear-gradient(135deg,#1e3a5f,#0d2035)', color: '#60a5fa' },
  { id: 'zoom-punch', name: 'تكبير صدمة', category: 'تكبير', icon: '👊', description: 'تكبير مفاجئ صادم ثم ارتداد للحجم الطبيعي', duration: 0.3, thumbGradient: 'radial-gradient(circle,#ff4500,#000)', color: '#f97316', isTrending: true },
  { id: 'zoom-spin-in', name: 'دخول تكبير دوار', category: 'تكبير', icon: '🌀', description: 'تكبير مصحوب بدوران للدخول', duration: 0.6, thumbGradient: 'radial-gradient(circle,#7c3aed,#000)', color: '#a855f7' },
  { id: 'zoom-heart', name: 'تكبير من القلب', category: 'تكبير', icon: '❤️', description: 'التكبير ينطلق من منتصف الصورة بشكل قلب', duration: 0.6, thumbGradient: 'radial-gradient(circle,#ff006e,#000)', color: '#f43f5e', isNew: true },
  { id: 'zoom-split', name: 'تكبير منقسم', category: 'تكبير', icon: '⧉', description: 'الصورة تنقسم لربعين متكبّرَين ثم تندمج', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#000)', color: '#9ca3af' },

  // ═══════════════════════════════════════════
  // 🔄 دوران - Rotation Transitions
  // ═══════════════════════════════════════════
  { id: 'rotate-cw-90', name: 'دوران 90° يميناً', category: 'دوران', icon: '↻', description: 'المشهد يدور 90 درجة في اتجاه عقارب الساعة', duration: 0.5, thumbGradient: 'linear-gradient(45deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'rotate-ccw-90', name: 'دوران 90° يساراً', category: 'دوران', icon: '↺', description: 'دوران 90 درجة عكس عقارب الساعة', duration: 0.5, thumbGradient: 'linear-gradient(315deg,#1a1a1a,#2e2e2e)', color: '#6b7280' },
  { id: 'rotate-180', name: 'قلب 180°', category: 'دوران', icon: '🔃', description: 'المشهد يقلب كاملاً 180 درجة', duration: 0.6, thumbGradient: 'linear-gradient(180deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'rotate-360-cw', name: 'دوران 360° يميناً', category: 'دوران', icon: '🔄', description: 'دوران كامل 360 درجة في اتجاه عقارب الساعة', duration: 0.8, thumbGradient: 'conic-gradient(#1a1a1a,#2e2e2e)', color: '#9ca3af', isTrending: true },
  { id: 'rotate-spin-fast', name: 'دوران خاطف', category: 'دوران', icon: '⚡', description: 'دوران سريع جداً ثم توقف مفاجئ', duration: 0.3, thumbGradient: 'conic-gradient(#ff4500,#1a1a1a)', color: '#f97316', isTrending: true },
  { id: 'rotate-flip-x', name: 'قلب أفقي', category: 'دوران', icon: '↔️', description: 'المشهد ينقلب على المحور الأفقي (Y)', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#2e2e2e)', color: '#6b7280' },
  { id: 'rotate-flip-y', name: 'قلب عمودي', category: 'دوران', icon: '↕️', description: 'المشهد ينقلب على المحور العمودي (X)', duration: 0.5, thumbGradient: 'linear-gradient(0deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'rotate-whirl', name: 'دوامة', category: 'دوران', icon: '🌪️', description: 'دوران متسارع كالدوامة ثم تفكك وظهور المشهد الجديد', duration: 0.7, thumbGradient: 'conic-gradient(from 0deg,#0f0c29,#302b63)', color: '#818cf8' },
  { id: 'rotate-barrel-roll', name: 'لفة برميل', category: 'دوران', icon: '🛩️', description: 'دوران ثلاثي الأبعاد كلفة البرميل الجوية', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#001a30,#1a3060)', color: '#60a5fa', isNew: true },
  { id: 'rotate-pendulum', name: 'بندول', category: 'دوران', icon: '⏱️', description: 'تأرجح البندول مع الانتقال بين المشاهد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e2000)', color: '#d97706' },
  { id: 'rotate-spiral', name: 'حلزون', category: 'دوران', icon: '🐚', description: 'دوران حلزوني يبتلع المشهد ويخرج بالجديد', duration: 0.8, thumbGradient: 'conic-gradient(from 0deg,#7c3aed,#000)', color: '#a855f7', isNew: true },
  { id: 'rotate-pinwheel', name: 'حلقة دوارة', category: 'دوران', icon: '🎡', description: 'دوران عدة شرائح كدوار الريح', duration: 0.7, thumbGradient: 'conic-gradient(#1a1a1a,#2e2e2e,#1a1a1a,#2e2e2e)', color: '#6b7280' },

  // ═══════════════════════════════════════════
  // 📦 ثلاثي الأبعاد - 3D Transitions
  // ═══════════════════════════════════════════
  { id: '3d-cube-right', name: 'مكعب يمين', category: 'ثلاثي الأبعاد', icon: '📦', description: 'مكعب ثلاثي الأبعاد يدور يميناً للكشف عن المشهد التالي', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0a0a1e,#1a1a3d)', color: '#818cf8', isTrending: true },
  { id: '3d-cube-left', name: 'مكعب يسار', category: 'ثلاثي الأبعاد', icon: '📦', description: 'مكعب يدور يساراً', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0a0a,#3d1a1a)', color: '#f87171' },
  { id: '3d-cube-up', name: 'مكعب للأعلى', category: 'ثلاثي الأبعاد', icon: '📦', description: 'مكعب يدور للأعلى', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0a1a0a,#1a3d1a)', color: '#4ade80' },
  { id: '3d-cube-down', name: 'مكعب للأسفل', category: 'ثلاثي الأبعاد', icon: '📦', description: 'مكعب يدور للأسفل', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a1a0a,#3d3d1a)', color: '#fbbf24' },
  { id: '3d-flip-horizontal', name: 'قلب أفقي 3D', category: 'ثلاثي الأبعاد', icon: '🔄', description: 'قلب أفقي في الفضاء ثلاثي الأبعاد', duration: 0.6, thumbGradient: 'linear-gradient(90deg,#0a0a1e,#1e0a1e)', color: '#c084fc' },
  { id: '3d-flip-vertical', name: 'قلب عمودي 3D', category: 'ثلاثي الأبعاد', icon: '🔄', description: 'قلب عمودي في الفضاء ثلاثي الأبعاد', duration: 0.6, thumbGradient: 'linear-gradient(0deg,#0a0a1e,#1e0a1e)', color: '#a78bfa' },
  { id: '3d-door-open', name: 'باب يفتح 3D', category: 'ثلاثي الأبعاد', icon: '🚪', description: 'باب ثلاثي الأبعاد يفتح للكشف عن المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#000,#1a1a1a)', color: '#6b7280', isNew: true },
  { id: '3d-sphere-wrap', name: 'لف كروي', category: 'ثلاثي الأبعاد', icon: '🌐', description: 'المشهد يُلف على كرة ثلاثية الأبعاد تدور لتكشف الجديد', duration: 1.0, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#60a5fa', isNew: true },
  { id: '3d-fold', name: 'طي 3D', category: 'ثلاثي الأبعاد', icon: '📐', description: 'المشهد يُطوى كالورق ثم يُفرد مشهداً جديداً', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#f5f5f5,#e0e0e0)', color: '#6b7280' },
  { id: '3d-accordion', name: 'أكورديون 3D', category: 'ثلاثي الأبعاد', icon: '🪗', description: 'المشهد يُكوّر بحركة أكورديون ثلاثية الأبعاد', duration: 0.8, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#000,#1a1a1a,#000)', color: '#9ca3af' },
  { id: '3d-drop', name: 'سقوط 3D', category: 'ثلاثي الأبعاد', icon: '⬇️', description: 'المشهد يسقط للأمام ثم يُستبدل بالجديد', duration: 0.7, thumbGradient: 'linear-gradient(180deg,#1a1a1a,#000)', color: '#9ca3af' },
  { id: '3d-warp-speed', name: 'سرعة الضوء', category: 'ثلاثي الأبعاد', icon: '🚀', description: 'تأثير سرعة الضوء - المشهد يتمدد للخلف كالسفر الفضائي', duration: 0.5, thumbGradient: 'radial-gradient(circle,#000 0%,#fff 80%,#000 100%)', color: '#818cf8', isTrending: true },

  // ═══════════════════════════════════════════
  // 📺 جلتش ورقمي - Glitch & Digital
  // ═══════════════════════════════════════════
  { id: 'glitch-rgb-shift', name: 'انزياح RGB', category: 'جلتش', icon: '🔴', description: 'قنوات الألوان تنزاح لمسافات مختلفة للحظات', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#ff0000,#00ff00,#0000ff)', color: '#f43f5e', isTrending: true },
  { id: 'glitch-vhs', name: 'خلل VHS', category: 'جلتش', icon: '📼', description: 'تأثير تشويش شريط VHS القديم', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#0a0a1e,#1e0a0a)', color: '#4ade80', isTrending: true },
  { id: 'glitch-scanlines', name: 'خطوط مسح', category: 'جلتش', icon: '📺', description: 'خطوط مسح تلفزيونية تمر على الشاشة', duration: 0.4, thumbGradient: 'repeating-linear-gradient(0deg,#0a0a0a,#0a0a0a 2px,#1a1a1a 2px,#1a1a1a 4px)', color: '#9ca3af' },
  { id: 'glitch-pixel-sort', name: 'فرز بكسل', category: 'جلتش', icon: '🕹️', description: 'البكسلات تُرتَّب عشوائياً في أعمدة قبل الانتقال', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#001a00,#001a1a)', color: '#34d399', isNew: true },
  { id: 'glitch-data-corrupt', name: 'تلف بيانات', category: 'جلتش', icon: '💾', description: 'الصورة تتفكك كالبيانات التالفة', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a001a,#001a1a)', color: '#a855f7', isNew: true },
  { id: 'glitch-noise', name: 'ضوضاء', category: 'جلتش', icon: '📡', description: 'ضوضاء عشوائية كأمواج الراديو تغطي الشاشة', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0a0a0a)', color: '#6b7280' },
  { id: 'glitch-chromatic', name: 'انزياح كروماتي', category: 'جلتش', icon: '🌈', description: 'انزياح لوني كروماتي قوي في جميع الاتجاهات', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#ff0000,#0000ff)', color: '#f43f5e', isTrending: true },
  { id: 'glitch-matrix', name: 'مصفوفة', category: 'جلتش', icon: '💻', description: 'أحرف المصفوفة تتدفق على الشاشة قبل الانتقال', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#000,#001a00)', color: '#4ade80', isNew: true },
  { id: 'glitch-hologram', name: 'هولوغرام', category: 'جلتش', icon: '🔮', description: 'تأثير الهولوغرام المزعزع بألوان نيون', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#00ffff,#ff00ff)', color: '#22d3ee', isNew: true },
  { id: 'glitch-circuit', name: 'دوائر إلكترونية', category: 'جلتش', icon: '⚡', description: 'خطوط الدوائر الإلكترونية تنتشر على الشاشة', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#001a00,#00330a)', color: '#4ade80', isNew: true },
  { id: 'glitch-crt', name: 'شاشة CRT', category: 'جلتش', icon: '🖥️', description: 'تأثير الشاشة المنحنية القديمة CRT', duration: 0.4, thumbGradient: 'radial-gradient(ellipse,#1a1a2e,#000)', color: '#818cf8' },
  { id: 'glitch-analog', name: 'إشارة تناظرية', category: 'جلتش', icon: '📻', description: 'تذبذب الإشارة التناظرية القديمة', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e1a)', color: '#a3e635' },

  // ═══════════════════════════════════════════
  // 💡 ضوئي - Light Effects
  // ═══════════════════════════════════════════
  { id: 'light-flash', name: 'وميض', category: 'ضوئي', icon: '⚡', description: 'وميض أبيض ساطع يملأ الشاشة لحظة الانتقال', duration: 0.2, thumbGradient: 'linear-gradient(135deg,#fff,#1a1a1a)', color: '#fde68a', isTrending: true },
  { id: 'light-lens-flare', name: 'انعكاس عدسة', category: 'ضوئي', icon: '☀️', description: 'انعكاس ضوء العدسة الذهبي يمر على الشاشة', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff8dc,#1a1400)', color: '#fbbf24', isTrending: true },
  { id: 'light-light-leak', name: 'تسرب ضوء', category: 'ضوئي', icon: '🌟', description: 'ضوء يتسرب من حافة الإطار لإعطاء طابع فيلمي', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#fff8dc,#1a0000)', color: '#fbbf24' },
  { id: 'light-overexpose', name: 'تعريض مفرط', category: 'ضوئي', icon: '🔆', description: 'الصورة تبيّض تدريجياً بتعريض مفرط للضوء', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#fff,#ffffe0)', color: '#fde68a' },
  { id: 'light-burn', name: 'احتراق بالضوء', category: 'ضوئي', icon: '🔥', description: 'الصورة تحترق ببياض من المركز للخارج', duration: 0.6, thumbGradient: 'radial-gradient(circle,#fff,#ff8c00,#000)', color: '#f97316' },
  { id: 'light-strobe', name: 'ستروب', category: 'ضوئي', icon: '💡', description: 'وميضات متكررة سريعة كالستروب', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#fff,#000,#fff)', color: '#d1d5db', isTrending: true },
  { id: 'light-bokeh', name: 'بوكيه', category: 'ضوئي', icon: '🔮', description: 'دوائر بوكيه ضبابية تملأ الشاشة قبل الانتقال', duration: 0.8, thumbGradient: 'radial-gradient(circle,#ffd700,#000)', color: '#fbbf24', isNew: true },
  { id: 'light-ray', name: 'أشعة ضوئية', category: 'ضوئي', icon: '✨', description: 'أشعة ضوء تنبثق من نقطة مركزية', duration: 0.6, thumbGradient: 'conic-gradient(from 0deg,#fff,#000)', color: '#fde68a' },
  { id: 'light-halo', name: 'هالة', category: 'ضوئي', icon: '😇', description: 'هالة مضيئة تتمدد من المركز', duration: 0.5, thumbGradient: 'radial-gradient(circle,#fff 0%,transparent 60%,#000 100%)', color: '#fde68a' },
  { id: 'light-neon-sweep', name: 'اجتياح نيون', category: 'ضوئي', icon: '🌈', description: 'شعاع نيون ملون يجتاح الشاشة من طرف لطرف', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#ff006e,#8338ec,#3a86ff)', color: '#a855f7', isNew: true },
  { id: 'light-dusk', name: 'غسق', category: 'ضوئي', icon: '🌆', description: 'إضاءة الغسق الذهبية تسيطر على الانتقال', duration: 1.0, thumbGradient: 'linear-gradient(180deg,#ff6b35,#f7c59f,#000)', color: '#f97316' },

  // ═══════════════════════════════════════════
  // 💧 سائل - Liquid Transitions
  // ═══════════════════════════════════════════
  { id: 'liquid-ink', name: 'حبر', category: 'سائل', icon: '🖊️', description: 'حبر أسود ينتشر على الشاشة ليكشف المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#000,#1a1a00)', color: '#78716c', isTrending: true },
  { id: 'liquid-paint', name: 'طلاء', category: 'سائل', icon: '🎨', description: 'لون طلاء ملون يسيل على الشاشة', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#ff006e,#7c3aed)', color: '#f43f5e' },
  { id: 'liquid-mercury', name: 'زئبق', category: 'سائل', icon: '⚗️', description: 'كرات الزئبق تتدحرج وتندمج لتكشف المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#c0c0c0,#1a1a1a)', color: '#9ca3af', isNew: true },
  { id: 'liquid-slime', name: 'طحلب', category: 'سائل', icon: '🟢', description: 'سائل لزج أخضر ينزلق على الشاشة', duration: 0.9, thumbGradient: 'linear-gradient(135deg,#001a00,#003300)', color: '#4ade80', isNew: true },
  { id: 'liquid-milk', name: 'حليب', category: 'سائل', icon: '🥛', description: 'سائل أبيض كالحليب يسيل على الشاشة', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#f0f0f0,#fff)', color: '#d1d5db' },
  { id: 'liquid-lava', name: 'حمم بركانية', category: 'سائل', icon: '🌋', description: 'حمم بركانية بطيئة تتدفق عبر الشاشة', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a0500,#ff4500)', color: '#f97316', isNew: true },
  { id: 'liquid-ripple', name: 'تموجات', category: 'سائل', icon: '🌊', description: 'تموجات مائية تنتشر من نقطة تُكشف منها المشهد الجديد', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#001020,#00203a)', color: '#0ea5e9' },
  { id: 'liquid-splash', name: 'رشاش', category: 'سائل', icon: '💦', description: 'رشاشات مائية تملأ الشاشة في لحظة الانتقال', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#001a30,#0a1a3d)', color: '#38bdf8', isTrending: true },
  { id: 'liquid-smoke', name: 'دخان', category: 'سائل', icon: '💨', description: 'دخان كثيف يتصاعد ليغطي المشهد قبل الانتقال', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)', color: '#9ca3af' },
  { id: 'liquid-sand', name: 'رمال', category: 'سائل', icon: '🏜️', description: 'حبيبات رمال تتناثر وتجمّع مشهداً جديداً', duration: 0.9, thumbGradient: 'linear-gradient(135deg,#2d1500,#4a2800)', color: '#d4a574', isNew: true },

  // ═══════════════════════════════════════════
  // 🌿 طبيعي - Nature Transitions
  // ═══════════════════════════════════════════
  { id: 'nature-fire', name: 'نار', category: 'طبيعي', icon: '🔥', description: 'لهب النار يحرق المشهد ليكشف ما خلفه', duration: 0.8, thumbGradient: 'linear-gradient(180deg,#1a0500,#ff4500)', color: '#f97316', isTrending: true },
  { id: 'nature-water', name: 'ماء', category: 'طبيعي', icon: '💧', description: 'موجة مائية تمر وتكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(180deg,#001020,#0a3060)', color: '#38bdf8' },
  { id: 'nature-wind', name: 'ريح', category: 'طبيعي', icon: '💨', description: 'ريح قوية تكتسح المشهد من جهة لأخرى', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#001a1a,#1a1a00)', color: '#a0c4ff' },
  { id: 'nature-snow', name: 'ثلج', category: 'طبيعي', icon: '❄️', description: 'ثلج يتساقط ببطء ليغطي المشهد ويكشف الجديد', duration: 1.2, thumbGradient: 'linear-gradient(135deg,#e0f0ff,#c0d8f0)', color: '#bae6fd' },
  { id: 'nature-rain', name: 'مطر', category: 'طبيعي', icon: '🌧️', description: 'قطرات المطر تتساقط على الشاشة', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#0a0a1a,#0a1a1a)', color: '#60a5fa' },
  { id: 'nature-lightning', name: 'برق', category: 'طبيعي', icon: '⚡', description: 'صاعقة برق تخترق الشاشة وتكشف المشهد الجديد', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#1a1a00,#0a0a00)', color: '#facc15', isTrending: true },
  { id: 'nature-fog', name: 'ضباب', category: 'طبيعي', icon: '🌫️', description: 'ضباب كثيف يتصاعد تدريجياً ليكشف المشهد الجديد', duration: 1.5, thumbGradient: 'linear-gradient(135deg,#1e1e1e,#2e2e2e)', color: '#9ca3af' },
  { id: 'nature-sun', name: 'شروق الشمس', category: 'طبيعي', icon: '🌅', description: 'ضوء الشمس يتصاعد ببطء في انتقال هادئ', duration: 1.5, thumbGradient: 'linear-gradient(180deg,#001020,#ff6b35)', color: '#f97316' },
  { id: 'nature-night', name: 'ظلام الليل', category: 'طبيعي', icon: '🌙', description: 'ظلام الليل ينزل تدريجياً ثم يرتفع مع الصبح', duration: 1.2, thumbGradient: 'linear-gradient(180deg,#000,#001030)', color: '#818cf8' },
  { id: 'nature-petals', name: 'بتلات ورد', category: 'طبيعي', icon: '🌸', description: 'بتلات الورد تتساقط لتغطي المشهد وتكشف الجديد', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#3d0025,#1a0010)', color: '#f472b6', isNew: true },
  { id: 'nature-leaves', name: 'أوراق شجر', category: 'طبيعي', icon: '🍃', description: 'أوراق الشجر المتساقطة تملأ الشاشة', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#0a2a0a,#0d3d0d)', color: '#22c55e' },
  { id: 'nature-butterflies', name: 'فراشات', category: 'طبيعي', icon: '🦋', description: 'أسراب الفراشات تملأ الشاشة أثناء الانتقال', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a0030,#300a1a)', color: '#c084fc', isNew: true },

  // ═══════════════════════════════════════════
  // 🔺 هندسي - Geometric Transitions
  // ═══════════════════════════════════════════
  { id: 'geo-diamond-reveal', name: 'كشف ماسي', category: 'هندسي', icon: '♦️', description: 'شكل ماسي يتمدد من المركز ليكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#818cf8' },
  { id: 'geo-star-reveal', name: 'كشف نجمة', category: 'هندسي', icon: '⭐', description: 'نجمة تتمدد من المركز ليظهر المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e2000)', color: '#fbbf24', isNew: true },
  { id: 'geo-hexagon', name: 'سداسيات', category: 'هندسي', icon: '⬡', description: 'أشكال سداسية تتشكل من عدة نقاط لتكشف المشهد الجديد', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#001a00,#002e00)', color: '#4ade80', isNew: true },
  { id: 'geo-triangle-wipe', name: 'مسح مثلثي', category: 'هندسي', icon: '△', description: 'مثلث يتمدد لمسح المشهد الحالي وكشف الجديد', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a0030,#0d0020)', color: '#a855f7' },
  { id: 'geo-circle-wipe', name: 'مسح دائري', category: 'هندسي', icon: '⭕', description: 'دائرة تتوسع من نقطة مركزية', duration: 0.5, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#9ca3af', isTrending: true },
  { id: 'geo-stripe-h', name: 'شرائط أفقية', category: 'هندسي', icon: '☰', description: 'شرائط أفقية تنزلق للكشف عن المشهد الجديد', duration: 0.5, thumbGradient: 'repeating-linear-gradient(0deg,#1a1a1a,#1a1a1a 10px,#2e2e2e 10px,#2e2e2e 20px)', color: '#6b7280' },
  { id: 'geo-stripe-v', name: 'شرائط عمودية', category: 'هندسي', icon: '|||', description: 'شرائط عمودية تنزلق للكشف عن المشهد الجديد', duration: 0.5, thumbGradient: 'repeating-linear-gradient(90deg,#1a1a1a,#1a1a1a 10px,#2e2e2e 10px,#2e2e2e 20px)', color: '#9ca3af' },
  { id: 'geo-grid', name: 'شبكة', category: 'هندسي', icon: '⊞', description: 'شبكة من المربعات تتفتح لكشف المشهد الجديد', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d0d)', color: '#9ca3af', isNew: true },
  { id: 'geo-spiral-wipe', name: 'مسح حلزوني', category: 'هندسي', icon: '🌀', description: 'مسح يتبع منحنى حلزونياً من المركز للخارج', duration: 0.7, thumbGradient: 'conic-gradient(from 0deg,#1a1a1a,#2e2e2e)', color: '#9ca3af', isNew: true },
  { id: 'geo-zigzag', name: 'تعرج', category: 'هندسي', icon: '⚡', description: 'خط متعرج يمسح الشاشة للانتقال', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'geo-cross-hatch', name: 'شبكة متقاطعة', category: 'هندسي', icon: '#', description: 'خطوط متقاطعة تمسح الشاشة في اتجاهين', duration: 0.6, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0d0d0d)', color: '#6b7280' },

  // ═══════════════════════════════════════════
  // 🎭 إبداعي - Creative Transitions
  // ═══════════════════════════════════════════
  { id: 'creative-shatter', name: 'تحطم زجاجي', category: 'إبداعي', icon: '💎', description: 'المشهد يتحطم كالزجاج وتتطاير الشظايا', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#e0f0ff,#1a1a1a)', color: '#67e8f9', isTrending: true },
  { id: 'creative-explode', name: 'انفجار', category: 'إبداعي', icon: '💥', description: 'المشهد ينفجر من المركز وتتطاير قطعه', duration: 0.6, thumbGradient: 'radial-gradient(circle,#ff4500,#1a0500)', color: '#f97316', isTrending: true },
  { id: 'creative-origami', name: 'أوريغامي', category: 'إبداعي', icon: '🦢', description: 'المشهد يُطوى كأوريغامي ثلاثي الأبعاد', duration: 0.9, thumbGradient: 'linear-gradient(135deg,#0a1a00,#001a0a)', color: '#86efac' },
  { id: 'creative-book-flip', name: 'قلب كتاب', category: 'إبداعي', icon: '📖', description: 'المشهد يُقلب كصفحة كتاب', duration: 0.7, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e2000)', color: '#d97706' },
  { id: 'creative-magazine', name: 'مجلة', category: 'إبداعي', icon: '📰', description: 'الصفحة تُقلب كمجلة عصرية', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#f5f5f5,#e0e0e0)', color: '#6b7280' },
  { id: 'creative-tv-off', name: 'إغلاق تلفاز', category: 'إبداعي', icon: '📺', description: 'الشاشة تُطوى للمنتصف كإغلاق شاشة تلفاز قديم', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#9ca3af', isTrending: true },
  { id: 'creative-roll-up', name: 'لف للأعلى', category: 'إبداعي', icon: '🗞️', description: 'الصورة تُلف للأعلى كالصحيفة', duration: 0.7, thumbGradient: 'linear-gradient(180deg,#1a1200,#2e2000)', color: '#d97706' },
  { id: 'creative-shockwave', name: 'موجة صدمة', category: 'إبداعي', icon: '💥', description: 'موجة صدمة تمر على الشاشة بتشويه ضوئي', duration: 0.4, thumbGradient: 'radial-gradient(circle,#fff,#ff4500,#000)', color: '#f97316' },
  { id: 'creative-paint-reveal', name: 'كشف بالطلاء', category: 'إبداعي', icon: '🖌️', description: 'فرشاة طلاء تكشف المشهد الجديد تدريجياً', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#1a0a3d,#0a1a3d)', color: '#818cf8', isNew: true },
  { id: 'creative-neon-sweep', name: 'اجتياح نيون', category: 'إبداعي', icon: '⚡', description: 'خط نيون يجتاح الشاشة ليكشف المشهد الجديد', duration: 0.4, thumbGradient: 'linear-gradient(90deg,#ff006e,#8338ec,#3a86ff)', color: '#a855f7', isNew: true },
  { id: 'creative-confetti', name: 'كونفيتي', category: 'إبداعي', icon: '🎉', description: 'حبوب كونفيتي ملونة تتطاير خلال الانتقال', duration: 0.8, thumbGradient: 'linear-gradient(135deg,#ff006e,#ffd700,#00ff00)', color: '#f43f5e', isNew: true },
  { id: 'creative-puzzle', name: 'بازل', category: 'إبداعي', icon: '🧩', description: 'قطع البازل تنفصل وتعاد تجميعها لتكوّن المشهد الجديد', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a001a,#001a1a)', color: '#c084fc', isNew: true },

  // ═══════════════════════════════════════════
  // 🌌 كوني - Cosmic Transitions
  // ═══════════════════════════════════════════
  { id: 'cosmic-stars', name: 'نجوم الفضاء', category: 'كوني', icon: '⭐', description: 'نجوم الفضاء تتجمع وتتفرق خلال الانتقال', duration: 1.0, thumbGradient: 'radial-gradient(circle,#000010,#000030)', color: '#818cf8', isNew: true },
  { id: 'cosmic-nebula', name: 'سديم', category: 'كوني', icon: '🌌', description: 'ألوان السديم الكوني تتدفق بين المشاهد', duration: 1.2, thumbGradient: 'radial-gradient(circle,#4a0072,#000)', color: '#a855f7', isNew: true },
  { id: 'cosmic-wormhole', name: 'ثقب دودي', category: 'كوني', icon: '🕳️', description: 'المشهد يُبتلع في ثقب دودي ويخرج من الآخر', duration: 0.8, thumbGradient: 'radial-gradient(circle,#fff,#7c3aed,#000)', color: '#a855f7', isNew: true },
  { id: 'cosmic-supernova', name: 'مستعر أعظم', category: 'كوني', icon: '💫', description: 'انفجار ضوئي كالمستعر الأعظم يملأ الشاشة', duration: 0.6, thumbGradient: 'radial-gradient(circle,#fff,#ffd700,#ff4500,#000)', color: '#fbbf24', isNew: true },
  { id: 'cosmic-galaxy-spin', name: 'دوران مجرة', category: 'كوني', icon: '🌀', description: 'دوران مجري ببطء أثناء الانتقال', duration: 1.5, thumbGradient: 'conic-gradient(from 0deg,#000010,#1a0030,#000010)', color: '#818cf8', isNew: true },
  { id: 'cosmic-aurora', name: 'أضواء الشفق', category: 'كوني', icon: '🌈', description: 'أضواء الشفق القطبي تتدفق بين المشاهد', duration: 1.2, thumbGradient: 'linear-gradient(135deg,#001a10,#1a003a,#003a1a)', color: '#4ade80', isNew: true },

  // ═══════════════════════════════════════════
  // 📽️ سينمائي - Cinematic Transitions
  // ═══════════════════════════════════════════
  { id: 'cinema-match-cut', name: 'قطع متطابق', category: 'سينمائي', icon: '✂️', description: 'قطع مباشر بين مشهدين بتطابق بصري مقصود', duration: 0.1, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#6b7280', isTrending: true },
  { id: 'cinema-smash-cut', name: 'قطع صادم', category: 'سينمائي', icon: '💥', description: 'قطع مفاجئ بين مشهدين متناقضين تماماً', duration: 0.05, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#374151' },
  { id: 'cinema-j-cut', name: 'قطع J', category: 'سينمائي', icon: '🎬', description: 'صوت المشهد التالي يبدأ قبل أن تبدأ صورته', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'cinema-l-cut', name: 'قطع L', category: 'سينمائي', icon: '🎬', description: 'صوت المشهد الحالي يستمر بعد بداية المشهد الجديد', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#2e2e2e,#1a1a1a)', color: '#6b7280' },
  { id: 'cinema-whip-pan', name: 'تحريك سريع', category: 'سينمائي', icon: '💨', description: 'Whip Pan - تحريك أفقي سريع جداً للكاميرا', duration: 0.3, thumbGradient: 'linear-gradient(90deg,#1a1a1a,#fff,#1a1a1a)', color: '#d1d5db', isTrending: true },
  { id: 'cinema-jump-cut', name: 'قطع قفز', category: 'سينمائي', icon: '⏭️', description: 'Jump Cut - قطع بين نفس المشهد بإزالة جزء', duration: 0.1, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#2e2e2e)', color: '#9ca3af' },
  { id: 'cinema-eyeline-match', name: 'اتطابق نظرة', category: 'سينمائي', icon: '👀', description: 'انتقال يتبع اتجاه نظرة الشخصية', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#001a2e,#000d1a)', color: '#60a5fa' },
  { id: 'cinema-rack-focus', name: 'تغيير التركيز', category: 'سينمائي', icon: '🎯', description: 'Rack Focus - تغيير نقطة التركيز تدريجياً للانتقال', duration: 0.6, thumbGradient: 'radial-gradient(circle,#fff,#1a1a1a)', color: '#94a3b8' },
  { id: 'cinema-long-take', name: 'لقطة طويلة', category: 'سينمائي', icon: '🎥', description: 'تلاشي طويل وهادئ كأسلوب الأفلام السينمائية', duration: 2.0, thumbGradient: 'linear-gradient(135deg,#000,#1a1a1a)', color: '#374151' },
  { id: 'cinema-film-strip', name: 'شريط فيلم', category: 'سينمائي', icon: '🎞️', description: 'شريط الفيلم يمر لتغيير اللقطة', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#1a1200,#2e2000,#1a1200)', color: '#a16207' },

  // ═══════════════════════════════════════════
  // 🎵 موسيقي - Music Beat Transitions
  // ═══════════════════════════════════════════
  { id: 'music-beat-drop', name: 'إسقاط الإيقاع', category: 'موسيقي', icon: '🎵', description: 'انتقال مفاجئ متزامن مع ضربة الإيقاع', duration: 0.1, thumbGradient: 'linear-gradient(135deg,#1a0030,#300a00)', color: '#f43f5e', isTrending: true },
  { id: 'music-bass-shake', name: 'اهتزاز الباس', category: 'موسيقي', icon: '🔊', description: 'اهتزاز الكاميرا مع الضربات القوية', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#0a001a,#1a000a)', color: '#a855f7', isTrending: true },
  { id: 'music-strobe-beat', name: 'ستروب إيقاعي', category: 'موسيقي', icon: '💡', description: 'وميضات ستروب متزامنة مع ضربات الموسيقى', duration: 0.2, thumbGradient: 'linear-gradient(135deg,#fff,#000)', color: '#d1d5db' },
  { id: 'music-wave-sync', name: 'تزامن موجي', category: 'موسيقي', icon: '〰️', description: 'موجات مرئية تتزامن مع موجات الصوت', duration: 0.5, thumbGradient: 'linear-gradient(90deg,#001a30,#1a0030)', color: '#818cf8', isNew: true },
  { id: 'music-zoom-beat', name: 'تكبير إيقاعي', category: 'موسيقي', icon: '🎯', description: 'تكبير متزامن مع النبضة الموسيقية', duration: 0.2, thumbGradient: 'radial-gradient(circle,#ff006e,#000)', color: '#f43f5e', isTrending: true },

  // ═══════════════════════════════════════════
  // 📱 شبكات التواصل - Social Media Transitions
  // ═══════════════════════════════════════════
  { id: 'social-tiktok-zoom', name: 'زووم TikTok', category: 'سوشيال ميديا', icon: '📱', description: 'انتقال التكبير الشهير على TikTok', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#000,#ff0050)', color: '#f43f5e', isTrending: true },
  { id: 'social-insta-swipe', name: 'سحب Instagram', category: 'سوشيال ميديا', icon: '📷', description: 'سحب قصص Instagram الأنيق', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)', color: '#f97316', isTrending: true },
  { id: 'social-snap-fade', name: 'تلاشي Snapchat', category: 'سوشيال ميديا', icon: '👻', description: 'تلاشي بأسلوب Snapchat المميز', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#fffc00,#1a1a00)', color: '#fbbf24', isTrending: true },
  { id: 'social-reel-transition', name: 'انتقال Reels', category: 'سوشيال ميديا', icon: '🎬', description: 'انتقال أنيق بأسلوب Instagram Reels', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#833ab4,#fd1d1d)', color: '#f43f5e', isNew: true },
  { id: 'social-yt-shorts', name: 'YouTube Shorts', category: 'سوشيال ميديا', icon: '▶️', description: 'انتقال بأسلوب YouTube Shorts', duration: 0.3, thumbGradient: 'linear-gradient(135deg,#ff0000,#1a0000)', color: '#ef4444', isNew: true },

  // ═══════════════════════════════════════════
  // 🎮 كلاسيكي قديم - Retro & Classic
  // ═══════════════════════════════════════════
  { id: 'retro-8bit', name: '8-بت', category: 'كلاسيكي', icon: '🕹️', description: 'انتقال بأسلوب ألعاب الفيديو القديمة 8-بت', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#001a00,#003300)', color: '#4ade80' },
  { id: 'retro-vhs-rewind', name: 'إرجاع VHS', category: 'كلاسيكي', icon: '⏮️', description: 'تأثير إرجاع شريط VHS المميز', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#0a0a1e,#1e0a0a)', color: '#9ca3af', isTrending: true },
  { id: 'retro-film-scratch', name: 'خدش فيلم', category: 'كلاسيكي', icon: '🎞️', description: 'خدوش وتلف فيلم أثناء الانتقال', duration: 0.5, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e1f00)', color: '#a16207' },
  { id: 'retro-static', name: 'تشويش قديم', category: 'كلاسيكي', icon: '📺', description: 'تشويش تلفاز قديم أثناء تغيير القناة', duration: 0.4, thumbGradient: 'linear-gradient(135deg,#1a1a1a,#0a0a0a)', color: '#6b7280' },
  { id: 'retro-typewriter', name: 'آلة طباعة', category: 'كلاسيكي', icon: '⌨️', description: 'النص يُكتب كآلة الطباعة القديمة خلال الانتقال', duration: 1.0, thumbGradient: 'linear-gradient(135deg,#1a1200,#2e2000)', color: '#d97706', isNew: true },
  { id: 'retro-projector-click', name: 'صفقة العارض', category: 'كلاسيكي', icon: '📽️', description: 'صوت وتأثير صفقة العارض الشرائحي عند تغيير الشريحة', duration: 0.2, thumbGradient: 'linear-gradient(135deg,#000,#1a1200)', color: '#a16207' },
  { id: 'retro-iris', name: 'قزحية قديمة', category: 'كلاسيكي', icon: '👁️', description: 'إغلاق وفتح قزحية العدسة بأسلوب أفلام الصامتة', duration: 0.7, thumbGradient: 'radial-gradient(circle,#1a1a1a,#000)', color: '#9ca3af' },
];

// ===== EXPORTS =====
export const TRANSITIONS_DB: TransitionItem[] = TRANSITIONS;
export const TRANSITION_CATEGORIES_LIST: string[] = [...new Set(TRANSITIONS.map(t => t.category))];
