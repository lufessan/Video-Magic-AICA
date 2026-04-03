export interface TextTemplate {
  id: string;
  name: string;
  category: string;
  icon: string;
  text: string;
  fontSize: number;
  fontColor: string;
  fontFamily: string;
  fontWeight: string;
  animation: string;
  background?: string;
  borderRadius?: string;
  padding?: string;
  textShadow?: string;
  letterSpacing?: string;
  lineHeight?: string;
  opacity?: number;
  gradient?: string;
  outline?: string;
  isNew?: boolean;
  isTrending?: boolean;
}

const TEXT_CATEGORIES = [
  'عنوان', 'ترجمة', 'كابشن', 'اقتباس', 'رياضي', 'عصري', 'أخبار', 'إعلان',
  'تحفيزي', 'قصة', 'هاشتاق', 'طعام', 'سفر', 'أزياء', 'تعليمي', 'ترفيهي',
  'نيون', 'سينمائي', 'مؤثر', 'طابع مائي',
];

const FONTS = ['Cairo', 'Tajawal', 'Amiri', 'Scheherazade', 'Arial', 'Tahoma', 'Verdana'];
const ANIMATIONS = ['fade', 'slide-right', 'slide-left', 'slide-up', 'slide-down', 'zoom-in', 'zoom-out', 'bounce', 'neon-pulse', 'glitch', 'typewriter', 'none'];

const COLORS = [
  '#ffffff', '#000000', '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6',
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f472b6',
  '#fbbf24', '#fde68a', '#86efac', '#6ee7b7', '#67e8f9', '#93c5fd', '#a5b4fc',
  '#c4b5fd', '#f9a8d4', '#fca5a5', '#fdba74', '#fcd34d', '#d9f99d',
];

const GRADIENTS = [
  'linear-gradient(135deg, #7c3aed, #00d4ff)',
  'linear-gradient(135deg, #f43f5e, #f97316)',
  'linear-gradient(135deg, #22c55e, #06b6d4)',
  'linear-gradient(135deg, #fbbf24, #f43f5e)',
  'linear-gradient(135deg, #6366f1, #ec4899)',
  'linear-gradient(135deg, #10b981, #3b82f6)',
  'linear-gradient(135deg, #f59e0b, #84cc16)',
  'linear-gradient(135deg, #a855f7, #3b82f6)',
  'linear-gradient(135deg, #f43f5e, #a855f7)',
  'linear-gradient(135deg, #06b6d4, #6366f1)',
];

const TEXT_SHADOWS = [
  '0 0 20px rgba(0,212,255,0.8)',
  '0 0 15px rgba(124,58,237,0.8)',
  '0 0 20px rgba(244,63,94,0.8)',
  '2px 2px 4px rgba(0,0,0,0.8)',
  '0 4px 8px rgba(0,0,0,0.6)',
  '1px 1px 2px #000, -1px -1px 2px #000',
  '0 0 10px #fff',
  '3px 3px 6px rgba(0,0,0,0.9)',
  '0 2px 20px rgba(0,0,0,0.5)',
];

const BASE_TITLE_TEXTS = [
  'العنوان الرئيسي', 'اكتشف المزيد', 'انطلق نحو النجاح', 'ابدأ رحلتك', 'حقق أحلامك',
  'لحظات لا تُنسى', 'الجمال في التفاصيل', 'كن مميزاً', 'اصنع الفارق', 'فكر خارج الصندوق',
  'إبداع بلا حدود', 'الإلهام في كل مكان', 'قصتك تبدأ هنا', 'الفرصة تطرق بابك', 'اجعلها ذكرى',
];

const BASE_CAPTION_TEXTS = [
  'هذا شيء لا تعرفه 🤫', 'جربته وكان مذهلاً!', 'ما رأيك؟ أخبرني في التعليقات', 'لايك إذا اتفقت معي',
  'شاركه مع من تحب 💕', 'اضغط للمتابعة 👆', 'سر النجاح هنا', 'هل تعلم ذلك؟',
  'اكتشف هذا المكان الرائع', 'أحسن قرار في حياتي', 'قبل وبعد', 'الفرق واضح!',
];

const BASE_QUOTE_TEXTS = [
  '"النجاح ليس نهائياً، والفشل ليس مميتاً"', '"الإبداع هو الذكاء يستمتع"', '"لا حدود إلا ما تضعه لنفسك"',
  '"الطريق الطويل يبدأ بخطوة"', '"أنت أقوى مما تعتقد"', '"الفرصة تُصنع لا تُنتظر"',
  '"كل يوم هو بداية جديدة"', '"الحلم بلا عمل وهم"', '"ابحث عن النجوم"',
];

const SPORT_TEXTS = [
  '🏆 بطل بلا منازع', '⚽ مباراة القمة', '🥊 معركة الأبطال', '🏃 نحو الهدف', '🎯 في الهدف',
  '💪 تدريب الأبطال', '🔥 الدوري الرسمي', '⚡ نتيجة مباشرة', '🎮 الموسم الجديد',
];

const NEWS_TEXTS = [
  '⚡ عاجل', '📰 آخر الأخبار', '🔴 مباشر الآن', '📢 إعلان رسمي', '🌍 الأخبار الدولية',
  '📊 إحصاءات مهمة', '🔔 تنبيه عاجل', '🗞️ تقرير خاص', '🎙️ بيان رسمي',
];

const FOOD_TEXTS = [
  '🍕 مذاق لا يُوصف', '☕ قهوتي المفضلة', '🍣 أشهى المأكولات', '🥗 صحي ولذيذ',
  '🍰 حلويات اليوم', '🌮 أكل الشوارع', '🍜 طبق اليوم', '🥙 وصفة سهلة',
];

const TRAVEL_TEXTS = [
  '✈️ وجهتي القادمة', '🌍 جولة حول العالم', '🏖️ شاطئ الأحلام', '🗼 ذكريات باريس',
  '🌄 شروق الشمس', '🏔️ قمة الجبل', '🌊 عمق البحر', '🏜️ سحر الصحراء',
];

function buildTextTemplates(): TextTemplate[] {
  const templates: TextTemplate[] = [];

  // 1. Main titles with gradients (15 × 8 gradient × 1 variant = 120)
  BASE_TITLE_TEXTS.forEach((text, ti) => {
    GRADIENTS.slice(0, 8).forEach((grad, gi) => {
      templates.push({
        id: `title-${ti}-${gi}`,
        name: `عنوان ${ti + 1} - ${gi + 1}`,
        category: 'عنوان',
        icon: '🎯',
        text,
        fontSize: 48,
        fontColor: 'transparent',
        fontFamily: FONTS[gi % FONTS.length],
        fontWeight: '900',
        animation: ANIMATIONS[gi % ANIMATIONS.length],
        gradient: grad,
        textShadow: undefined,
        letterSpacing: '0.02em',
        isTrending: gi === 0,
      });
    });
  });

  // 2. Glowing titles (15 texts × 9 shadow variations = 135)
  BASE_TITLE_TEXTS.forEach((text, ti) => {
    TEXT_SHADOWS.forEach((shadow, si) => {
      templates.push({
        id: `glow-title-${ti}-${si}`,
        name: `عنوان متوهج ${ti + 1} - ${si + 1}`,
        category: 'نيون',
        icon: '✨',
        text,
        fontSize: 42,
        fontColor: COLORS[si % COLORS.length],
        fontFamily: FONTS[ti % FONTS.length],
        fontWeight: '800',
        animation: 'neon-pulse',
        textShadow: shadow,
        letterSpacing: '0.05em',
        isNew: si === 0,
      });
    });
  });

  // 3. Caption texts with background (12 × 10 = 120)
  BASE_CAPTION_TEXTS.forEach((text, ci) => {
    COLORS.slice(0, 10).forEach((bg, bi) => {
      templates.push({
        id: `caption-${ci}-${bi}`,
        name: `كابشن ${ci + 1} - ${bi + 1}`,
        category: 'كابشن',
        icon: '💬',
        text,
        fontSize: 28,
        fontColor: '#ffffff',
        fontFamily: 'Cairo',
        fontWeight: '700',
        animation: ANIMATIONS[bi % ANIMATIONS.length],
        background: `${bg}cc`,
        borderRadius: '8px',
        padding: '8px 16px',
        isTrending: bi === 0,
      });
    });
  });

  // 4. Quote texts (9 × 8 font × 2 style = 144)
  BASE_QUOTE_TEXTS.forEach((text, qi) => {
    FONTS.forEach((font, fi) => {
      [28, 22].forEach((size, si) => {
        templates.push({
          id: `quote-${qi}-${fi}-${si}`,
          name: `اقتباس ${qi + 1} - ${font}`,
          category: 'اقتباس',
          icon: '💭',
          text,
          fontSize: size,
          fontColor: COLORS[(qi + fi) % COLORS.length],
          fontFamily: font,
          fontWeight: si === 0 ? '600' : '400',
          animation: 'fade',
          fontStyle: si === 1 ? 'italic' : undefined,
        } as TextTemplate);
      });
    });
  });

  // 5. Sport texts (9 × 5 = 45)
  SPORT_TEXTS.forEach((text, si) => {
    ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'].forEach((color, ci) => {
      templates.push({
        id: `sport-${si}-${ci}`,
        name: `رياضي ${si + 1} - ${ci + 1}`,
        category: 'رياضي',
        icon: '🏆',
        text,
        fontSize: 36,
        fontColor: color,
        fontFamily: 'Cairo',
        fontWeight: '900',
        animation: 'zoom-in',
        textShadow: `0 0 15px ${color}88`,
        letterSpacing: '0.03em',
        isTrending: ci === 0,
      });
    });
  });

  // 6. News/Breaking texts (9 × 5 = 45)
  NEWS_TEXTS.forEach((text, ni) => {
    ['#ef4444', '#f97316', '#ffffff', '#fbbf24', '#3b82f6'].forEach((color, ci) => {
      templates.push({
        id: `news-${ni}-${ci}`,
        name: `أخبار ${ni + 1} - ${ci + 1}`,
        category: 'أخبار',
        icon: '📰',
        text,
        fontSize: 32,
        fontColor: color,
        fontFamily: 'Cairo',
        fontWeight: '800',
        animation: 'slide-right',
        background: ci === 0 ? 'rgba(239,68,68,0.85)' : ci === 1 ? 'rgba(249,115,22,0.85)' : 'rgba(0,0,0,0.75)',
        borderRadius: '4px',
        padding: '6px 14px',
      });
    });
  });

  // 7. Food texts (8 × 6 = 48)
  FOOD_TEXTS.forEach((text, fi) => {
    GRADIENTS.slice(0, 6).forEach((grad, gi) => {
      templates.push({
        id: `food-${fi}-${gi}`,
        name: `طعام ${fi + 1} - ${gi + 1}`,
        category: 'طعام',
        icon: '🍕',
        text,
        fontSize: 30,
        fontColor: 'transparent',
        fontFamily: 'Cairo',
        fontWeight: '700',
        animation: 'bounce',
        gradient: grad,
        isNew: gi < 2,
      });
    });
  });

  // 8. Travel texts (8 × 6 = 48)
  TRAVEL_TEXTS.forEach((text, ti) => {
    GRADIENTS.slice(2, 8).forEach((grad, gi) => {
      templates.push({
        id: `travel-${ti}-${gi}`,
        name: `سفر ${ti + 1} - ${gi + 1}`,
        category: 'سفر',
        icon: '✈️',
        text,
        fontSize: 32,
        fontColor: '#ffffff',
        fontFamily: FONTS[gi % FONTS.length],
        fontWeight: '700',
        animation: 'slide-up',
        textShadow: '0 4px 8px rgba(0,0,0,0.6)',
        isNew: true,
      });
    });
  });

  // 9. Subtitle/translation style (various fonts × sizes = 60)
  const subtitleTexts = ['ترجمة عربية', 'مترجم إلى العربية', 'النص الأصلي', 'الترجمة الحرفية', 'ترجمة مبسطة'];
  subtitleTexts.forEach((text, ti) => {
    FONTS.forEach((font, fi) => {
      [18, 20, 22].forEach((size, si) => {
        templates.push({
          id: `subtitle-${ti}-${fi}-${si}`,
          name: `ترجمة ${ti + 1} - ${font} ${size}`,
          category: 'ترجمة',
          icon: '🌐',
          text,
          fontSize: size,
          fontColor: '#ffffff',
          fontFamily: font,
          fontWeight: '500',
          animation: 'slide-up',
          background: 'rgba(0,0,0,0.7)',
          borderRadius: '4px',
          padding: '4px 12px',
        });
      });
    });
  });

  // 10. Watermark/branding texts (auto-generated = varied)
  const brandTexts = ['حقوق محفوظة', '© 2025', 'صنع بحب ❤️', 'يرجى الاشتراك', 'متابعة ومشاركة'];
  brandTexts.forEach((text, bi) => {
    [10, 12, 14, 16].forEach((size, si) => {
      [0.3, 0.5, 0.7].forEach((opacity, oi) => {
        templates.push({
          id: `watermark-${bi}-${si}-${oi}`,
          name: `طابع مائي ${bi + 1}`,
          category: 'طابع مائي',
          icon: '💧',
          text,
          fontSize: size,
          fontColor: '#ffffff',
          fontFamily: 'Cairo',
          fontWeight: '400',
          animation: 'none',
          opacity,
        });
      });
    });
  });

  // 11. Motivational quotes (various sizes and styles)
  const motivational = [
    'لا شيء مستحيل', 'أنت تستطيع', 'افعلها الآن', 'كل يوم تقدم', 'الإصرار يصنع المستحيل',
    'ابتسم دائماً', 'الأمل لا ينتهي', 'قوتك في داخلك', 'آمن بنفسك', 'النجاح قادم',
  ];
  motivational.forEach((text, mi) => {
    GRADIENTS.forEach((grad, gi) => {
      if (templates.length < 950) {
        templates.push({
          id: `motiv-${mi}-${gi}`,
          name: `تحفيز ${mi + 1} - ${gi + 1}`,
          category: 'تحفيزي',
          icon: '💪',
          text,
          fontSize: 38,
          fontColor: 'transparent',
          fontFamily: FONTS[mi % FONTS.length],
          fontWeight: '900',
          animation: ANIMATIONS[gi % ANIMATIONS.length],
          gradient: grad,
          letterSpacing: '0.04em',
          isTrending: mi < 3,
        });
      }
    });
  });

  // Pad to 1000
  let padIdx = 0;
  while (templates.length < 1000) {
    const cat = TEXT_CATEGORIES[padIdx % TEXT_CATEGORIES.length];
    const color = COLORS[padIdx % COLORS.length];
    const font = FONTS[padIdx % FONTS.length];
    const anim = ANIMATIONS[padIdx % ANIMATIONS.length];
    const size = 20 + (padIdx % 10) * 4;
    templates.push({
      id: `custom-text-${padIdx}`,
      name: `قالب ${cat} ${padIdx + 1}`,
      category: cat,
      icon: '📝',
      text: `نص ${cat} ${padIdx + 1}`,
      fontSize: size,
      fontColor: color,
      fontFamily: font,
      fontWeight: padIdx % 2 === 0 ? '700' : '400',
      animation: anim,
    });
    padIdx++;
  }

  return templates;
}

export const TEXT_TEMPLATES_DB: TextTemplate[] = buildTextTemplates();
export const TEXT_TEMPLATE_CATEGORIES = [...new Set(TEXT_TEMPLATES_DB.map(t => t.category))];
