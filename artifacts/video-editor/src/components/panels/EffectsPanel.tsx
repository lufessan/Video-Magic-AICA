import { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import ItemPreviewDrawer, { PreviewItem } from '../ItemPreviewDrawer';
import { Sparkles, Layers, Check, Zap } from 'lucide-react';

const EFFECT_TO_CSS_FILTER: Record<string, string> = {
  blur: 'blur(4px)',
  glow: 'brightness(1.3) saturate(1.8) contrast(1.1)',
  vignette: 'brightness(0.85) contrast(1.2)',
  sharpen: 'contrast(1.5) brightness(1.05)',
  'lens-flare': 'brightness(1.4) saturate(1.5)',
  shake: '',
  zoom: '',
  spin: '',
  bounce: '',
  float: '',
  glitch: 'saturate(2) hue-rotate(15deg) contrast(1.4)',
  vhs: 'saturate(0.7) contrast(1.3) brightness(0.9) sepia(0.3)',
  film: 'grayscale(0.3) contrast(1.2) brightness(0.95) sepia(0.2)',
  'rgb-split': 'saturate(1.8) hue-rotate(5deg)',
  scanlines: 'contrast(1.1) brightness(0.9)',
  hologram: 'hue-rotate(180deg) saturate(2) brightness(1.2)',
  rain: '',
  snow: '',
  fire: 'saturate(2) brightness(1.1) sepia(0.3)',
  particles: 'brightness(1.1) saturate(1.3)',
  'light-leak': 'brightness(1.3) saturate(1.4) sepia(0.2)',
  mosaic: 'blur(2px) contrast(1.5)',
  mirror: '',
  'tilt-shift': 'blur(1px) saturate(1.4) contrast(1.1)',
};

// CSS thumbnail generators for each effect
const EFFECT_THUMB_STYLE = (effect: EffectDef) => ({
  background: effect.thumbBg || 'linear-gradient(135deg, #4c1d95, #1e1b4b)',
  animation: effect.animation,
  filter: effect.cssFilter,
});

interface EffectDef {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  thumbBg?: string;
  animation?: string;
  cssFilter?: string;
  color?: string;
}

const EFFECTS: EffectDef[] = [
  // بصري
  { id: 'blur', name: 'ضبابية', icon: '🌫️', category: 'بصري', description: 'تأثير ضبابية ناعم على المقطع', thumbBg: 'linear-gradient(135deg,#1e3a5f,#0d1b2a)', animation: 'effect-blur 2s ease-in-out infinite', color: '#3b82f6' },
  { id: 'glow', name: 'توهج', icon: '✨', category: 'بصري', description: 'توهج نيون متوهج حول الكليب', thumbBg: 'linear-gradient(135deg,#2e1065,#0c0032)', animation: 'effect-glow 1.5s ease-in-out infinite', color: '#a855f7' },
  { id: 'vignette', name: 'حواف داكنة', icon: '⚫', category: 'بصري', description: 'تأثير تعتيم الحواف', thumbBg: 'linear-gradient(135deg,#1f1f1f,#000)', animation: 'effect-vignette 2s ease-in-out infinite', color: '#374151' },
  { id: 'sharpen', name: 'حدة', icon: '🔪', category: 'بصري', description: 'زيادة حدة تفاصيل الصورة', thumbBg: 'linear-gradient(135deg,#1a3a2e,#0d2018)', cssFilter: 'contrast(1.3) brightness(1.05)', color: '#10b981' },
  { id: 'lens-flare', name: 'انعكاس عدسة', icon: '💥', category: 'بصري', description: 'انعكاس ضوء العدسة الاحترافي', thumbBg: 'linear-gradient(135deg,#1a1a00,#3d3d00)', animation: 'effect-lens-flare 2.5s ease-in-out infinite', color: '#eab308' },
  // حركي
  { id: 'shake', name: 'اهتزاز', icon: '📳', category: 'حركي', description: 'اهتزاز الكاميرا الديناميكي', thumbBg: 'linear-gradient(135deg,#1e1b4b,#312e81)', animation: 'effect-shake 0.4s ease-in-out infinite', color: '#6366f1' },
  { id: 'zoom', name: 'تكبير', icon: '🔍', category: 'حركي', description: 'تأثير تكبير تدريجي وانسيابي', thumbBg: 'linear-gradient(135deg,#1c1917,#292524)', animation: 'effect-zoom 2s ease-in-out infinite', color: '#a16207' },
  { id: 'spin', name: 'دوران', icon: '🔄', category: 'حركي', description: 'دوران كامل حول المحور المركزي', thumbBg: 'linear-gradient(135deg,#042f2e,#134e4a)', animation: 'effect-spin 3s linear infinite', color: '#0d9488' },
  { id: 'bounce', name: 'ارتداد', icon: '⬆️', category: 'حركي', description: 'حركة ارتدادية مرنة وحيوية', thumbBg: 'linear-gradient(135deg,#1a1700,#2e2800)', animation: 'effect-bounce 1s ease-in-out infinite', color: '#ca8a04' },
  { id: 'float', name: 'طفو', icon: '🪶', category: 'حركي', description: 'حركة طفو ناعمة صعوداً وهبوطاً', thumbBg: 'linear-gradient(135deg,#0c1445,#0f0c29)', animation: 'effect-float 3s ease-in-out infinite', color: '#60a5fa' },
  // إبداعي
  { id: 'glitch', name: 'خلل رقمي', icon: '⚡', category: 'إبداعي', description: 'تأثير خلل رقمي مدروس', thumbBg: 'linear-gradient(135deg,#0f0f0f,#1a0000)', animation: 'effect-glitch 0.8s step-end infinite', color: '#ef4444' },
  { id: 'vhs', name: 'VHS كلاسيك', icon: '📼', category: 'إبداعي', description: 'تأثير شريط فيديو قديم أصيل', thumbBg: 'linear-gradient(135deg,#0a0a1a,#000014)', animation: 'effect-vhs 0.1s step-end infinite', color: '#8b5cf6' },
  { id: 'film', name: 'حبيبات فيلم', icon: '🎞️', category: 'إبداعي', description: 'حبيبات الفيلم الاحترافية', thumbBg: 'linear-gradient(135deg,#1c1917,#0c0a09)', animation: 'effect-film 0.08s step-end infinite', color: '#78716c' },
  { id: 'rgb-split', name: 'انقسام RGB', icon: '🎨', category: 'إبداعي', description: 'تفريق قنوات الألوان الثلاثة', thumbBg: 'linear-gradient(135deg,#1a0000,#000a1a)', animation: 'effect-rgb 1s ease-in-out infinite', color: '#f43f5e' },
  { id: 'scanlines', name: 'خطوط مسح', icon: '📺', category: 'إبداعي', description: 'خطوط مسح تليفزيونية كلاسيكية', thumbBg: 'linear-gradient(135deg,#050505,#0a0a0a)', animation: 'effect-scanlines 0.5s linear infinite', color: '#6b7280' },
  { id: 'hologram', name: 'هولوجرام', icon: '💠', category: 'إبداعي', description: 'تأثير عرض هولوجرامي مستقبلي', thumbBg: 'linear-gradient(135deg,#001a1a,#002626)', animation: 'effect-hologram 2s ease-in-out infinite', color: '#06b6d4' },
  // طبيعي
  { id: 'rain', name: 'مطر', icon: '🌧️', category: 'طبيعي', description: 'تأثير قطرات المطر المتساقطة', thumbBg: 'linear-gradient(135deg,#0c1a2e,#162d48)', animation: 'effect-rain 1s linear infinite', color: '#3b82f6' },
  { id: 'snow', name: 'ثلج', icon: '❄️', category: 'طبيعي', description: 'تأثير الثلج الأبيض المتساقط', thumbBg: 'linear-gradient(135deg,#e0e7ef,#b8d0e8)', animation: 'effect-snow 2s linear infinite', color: '#93c5fd' },
  { id: 'fire', name: 'نار', icon: '🔥', category: 'طبيعي', description: 'ألسنة اللهب والنار المتوهجة', thumbBg: 'linear-gradient(135deg,#1a0500,#2d0a00)', animation: 'effect-fire 0.5s step-end infinite', color: '#f97316' },
  { id: 'particles', name: 'جزيئات متطايرة', icon: '✨', category: 'طبيعي', description: 'جزيئات ذهبية متطايرة ومتلألئة', thumbBg: 'linear-gradient(135deg,#1a1400,#2a2000)', animation: 'effect-particles 2s ease-in-out infinite', color: '#fbbf24' },
  // تلاشي
  { id: 'light-leak', name: 'تسريب ضوء', icon: '🌟', category: 'فني', description: 'تسريبات الضوء الاحترافية', thumbBg: 'linear-gradient(135deg,#2d1700,#1a0d00)', animation: 'effect-light-leak 3s ease-in-out infinite', color: '#fb923c' },
  { id: 'mosaic', name: 'فسيفساء', icon: '🧩', category: 'فني', description: 'تأثير البكسل والفسيفساء', thumbBg: 'linear-gradient(135deg,#1a001a,#0d000d)', cssFilter: 'blur(0px)', animation: 'effect-mosaic 2s step-end infinite', color: '#c084fc' },
  { id: 'mirror', name: 'مرآة', icon: '🪞', category: 'فني', description: 'تأثير الانعكاس المرآوي', thumbBg: 'linear-gradient(135deg,#0f172a,#1e293b)', animation: 'effect-mirror 3s ease-in-out infinite', color: '#94a3b8' },
  { id: 'tilt-shift', name: 'إزاحة الميل', icon: '🎯', category: 'فني', description: 'مصغّر الميدان البؤري', thumbBg: 'linear-gradient(135deg,#00160a,#001a0d)', animation: 'effect-tilt-shift 2s ease-in-out infinite', color: '#22c55e' },
];

const TRANSITIONS: EffectDef[] = [
  { id: 'fade', name: 'تلاشي', icon: '⬛', category: 'أساسي', description: 'انتقال تلاشي ناعم وأنيق', thumbBg: 'linear-gradient(135deg,#1e1b4b,#312e81)', animation: 'trans-fade 2s ease-in-out infinite', duration: 0.5, color: '#6366f1' } as unknown as EffectDef,
  { id: 'slide-right', name: 'انزلاق يمين', icon: '➡️', category: 'أساسي', description: 'انتقال بالانزلاق من اليمين', thumbBg: 'linear-gradient(135deg,#1a3a5c,#0d2035)', animation: 'trans-slide-right 1.5s ease-in-out infinite', duration: 0.4, color: '#3b82f6' } as unknown as EffectDef,
  { id: 'slide-left', name: 'انزلاق يسار', icon: '⬅️', category: 'أساسي', description: 'انتقال بالانزلاق من اليسار', thumbBg: 'linear-gradient(135deg,#0d2035,#1a3a5c)', animation: 'trans-slide-left 1.5s ease-in-out infinite', duration: 0.4, color: '#0ea5e9' } as unknown as EffectDef,
  { id: 'slide-up', name: 'انزلاق أعلى', icon: '⬆️', category: 'أساسي', description: 'انتقال صعودي من الأسفل', thumbBg: 'linear-gradient(180deg,#1a3a5c,#0d2035)', animation: 'trans-slide-up 1.5s ease-in-out infinite', duration: 0.4, color: '#22d3ee' } as unknown as EffectDef,
  { id: 'slide-down', name: 'انزلاق أسفل', icon: '⬇️', category: 'أساسي', description: 'انتقال نزولي من الأعلى', thumbBg: 'linear-gradient(180deg,#0d2035,#1a3a5c)', animation: 'trans-slide-down 1.5s ease-in-out infinite', duration: 0.4, color: '#38bdf8' } as unknown as EffectDef,
  { id: 'zoom-in', name: 'تكبير تدريجي', icon: '🔭', category: 'حيوي', description: 'انتقال بتكبير تدريجي ومثير', thumbBg: 'linear-gradient(135deg,#1c1917,#292524)', animation: 'trans-zoom-in 2s ease-in-out infinite', duration: 0.6, color: '#f59e0b' } as unknown as EffectDef,
  { id: 'zoom-out', name: 'تصغير تدريجي', icon: '🔬', category: 'حيوي', description: 'انتقال بتصغير تدريجي مدروس', thumbBg: 'linear-gradient(135deg,#292524,#1c1917)', animation: 'trans-zoom-out 2s ease-in-out infinite', duration: 0.6, color: '#d97706' } as unknown as EffectDef,
  { id: 'flip', name: 'قلب', icon: '🔄', category: 'حيوي', description: 'انقلاب درامي حول المحور', thumbBg: 'linear-gradient(135deg,#042f2e,#134e4a)', animation: 'trans-flip 1.5s ease-in-out infinite', duration: 0.5, color: '#0d9488' } as unknown as EffectDef,
  { id: 'spin', name: 'دوران', icon: '🌀', category: 'حيوي', description: 'دوران كامل ومثير حول المحور', thumbBg: 'linear-gradient(135deg,#2e1065,#1a0040)', animation: 'effect-spin 2s linear infinite', duration: 0.6, color: '#a855f7' } as unknown as EffectDef,
  { id: 'wipe', name: 'مسح', icon: '📏', category: 'احترافي', description: 'انتقال بالمسح الاحترافي', thumbBg: 'linear-gradient(135deg,#14532d,#166534)', animation: 'trans-wipe 1.5s ease-in-out infinite', duration: 0.5, color: '#22c55e' } as unknown as EffectDef,
  { id: 'dissolve', name: 'ذوبان', icon: '💧', category: 'احترافي', description: 'ذوبان تدريجي وانسيابي', thumbBg: 'linear-gradient(135deg,#0c1445,#0f172a)', animation: 'trans-fade 1s ease-in-out infinite', duration: 0.8, color: '#60a5fa' } as unknown as EffectDef,
  { id: 'glitch', name: 'خلل رقمي', icon: '⚡', category: 'إبداعي', description: 'انتقال خلل رقمي صارخ', thumbBg: 'linear-gradient(135deg,#0f0f0f,#1a0000)', animation: 'effect-glitch 0.8s step-end infinite', duration: 0.3, color: '#ef4444' } as unknown as EffectDef,
  { id: 'cube', name: 'مكعب 3D', icon: '📦', category: 'إبداعي', description: 'انتقال ثلاثي الأبعاد كمكعب', thumbBg: 'linear-gradient(135deg,#1e1b4b,#0f0c29)', animation: 'trans-cube 2s ease-in-out infinite', duration: 0.7, color: '#818cf8' } as unknown as EffectDef,
  { id: 'ripple', name: 'تموج', icon: '〰️', category: 'إبداعي', description: 'تموج ماء مميز عند الانتقال', thumbBg: 'linear-gradient(135deg,#0c1445,#162032)', animation: 'trans-ripple 2s ease-in-out infinite', duration: 0.8, color: '#06b6d4' } as unknown as EffectDef,
  { id: 'curtain', name: 'ستارة', icon: '🎭', category: 'إبداعي', description: 'انتقال ستارة مسرحية', thumbBg: 'linear-gradient(135deg,#1a0505,#2d0000)', animation: 'trans-wipe 1.8s ease-in-out infinite', duration: 0.9, color: '#dc2626' } as unknown as EffectDef,
  { id: 'mosaic', name: 'فسيفساء', icon: '🧩', category: 'فني', description: 'انتقال فسيفساء بكسل مثير', thumbBg: 'linear-gradient(135deg,#1a001a,#2d002d)', animation: 'effect-mosaic 1.5s step-end infinite', duration: 0.5, color: '#c084fc' } as unknown as EffectDef,
  { id: 'light-sweep', name: 'كشاف ضوئي', icon: '💡', category: 'فني', description: 'مسح ضوئي أنيق وساحر', thumbBg: 'linear-gradient(135deg,#2d1700,#1a0d00)', animation: 'effect-light-leak 2s ease-in-out infinite', duration: 0.6, color: '#fb923c' } as unknown as EffectDef,
];

const EFFECT_CATEGORIES = ['الكل', 'بصري', 'حركي', 'إبداعي', 'طبيعي', 'فني'];
const TRANSITION_CATEGORIES = ['الكل', 'أساسي', 'حيوي', 'احترافي', 'إبداعي', 'فني'];

function EffectThumb({ effect, onClick, isActive }: { effect: EffectDef; onClick: () => void; isActive: boolean }) {
  return (
    <button
      onClick={onClick}
      className="relative rounded-xl overflow-hidden transition-all hover:scale-[1.04] hover:brightness-110 group"
      style={isActive ? {
        outline: '2px solid hsl(var(--primary))',
        outlineOffset: '2px',
        boxShadow: '0 0 16px hsl(var(--primary) / 0.4)',
      } : {}}
    >
      {/* Thumbnail */}
      <div
        className="aspect-square flex items-center justify-center text-2xl relative overflow-hidden"
        style={{ background: effect.thumbBg || 'linear-gradient(135deg,#1e1b4b,#312e81)' }}
      >
        <div
          style={{
            animation: effect.animation,
            filter: effect.cssFilter,
            fontSize: '1.5rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {effect.icon}
        </div>

        {/* Shimmer overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.1),transparent)', pointerEvents: 'none' }}
        />

        {isActive && (
          <div
            className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center"
            style={{ background: 'hsl(var(--primary))' }}
          >
            <Check size={8} className="text-white" />
          </div>
        )}
      </div>

      {/* Label */}
      <div
        className="py-1.5 px-1 text-center"
        style={{ background: 'hsl(var(--secondary))' }}
      >
        <p className="text-[10px] font-medium truncate leading-tight">{effect.name}</p>
      </div>
    </button>
  );
}

export default function EffectsPanel() {
  const { selectedClipId, project, updateClip, addClip, addTrack } = useEditorStore();
  const [tab, setTab] = useState<'effects' | 'transitions'>('effects');
  const [category, setCategory] = useState('الكل');
  const [applied, setApplied] = useState<string[]>([]);
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);

  const categories = tab === 'effects' ? EFFECT_CATEGORIES : TRANSITION_CATEGORIES;
  const items = tab === 'effects' ? EFFECTS : TRANSITIONS;
  const filtered = items.filter(e => category === 'الكل' || e.category === category);

  const handleClick = (effect: EffectDef) => {
    const item: PreviewItem = {
      id: effect.id,
      name: effect.name,
      description: effect.description,
      category: effect.category,
      type: tab === 'effects' ? 'effect' : 'transition',
      animationClass: effect.id,
      previewGradient: effect.thumbBg,
      duration: (effect as unknown as { duration?: number }).duration,
      color: effect.color,
    };
    setPreviewItem(item);
  };

  const handleApply = (item: PreviewItem) => {
    const isRemoving = applied.includes(item.id);
    setApplied(prev => isRemoving ? prev.filter(e => e !== item.id) : [...prev, item.id]);

    if (tab === 'effects') {
      const cssFilter = EFFECT_TO_CSS_FILTER[item.id];
      if (selectedClipId) {
        const selectedClip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
        if (selectedClip) {
          if (isRemoving) {
            const current = selectedClip.filters || [];
            updateClip(selectedClipId, { filters: current.filter(f => !f.includes(cssFilter || item.id)) });
          } else if (cssFilter) {
            const current = selectedClip.filters || [];
            updateClip(selectedClipId, { filters: [...current.filter(f => f !== cssFilter), cssFilter] });
          }
        }
      } else {
        let effectTrack = project.tracks.find(t => t.type === 'effect');
        if (!effectTrack) {
          addTrack('effect');
          effectTrack = project.tracks.find(t => t.type === 'effect');
        }
        if (effectTrack && !isRemoving) {
          addClip(effectTrack.id, {
            type: 'effect',
            name: item.name,
            startTime: 0,
            duration: project.duration,
            color: item.color || '#dc2626',
            filters: cssFilter ? [cssFilter] : [],
          });
        }
      }
    } else {
      if (selectedClipId && !isRemoving) {
        updateClip(selectedClipId, { transition: item.id });
      }
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div
        className="flex border-b shrink-0"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        {[
          { id: 'effects', label: 'تأثيرات', count: EFFECTS.length, icon: <Sparkles size={12} /> },
          { id: 'transitions', label: 'انتقالات', count: TRANSITIONS.length, icon: <Zap size={12} /> },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id as 'effects' | 'transitions'); setCategory('الكل'); }}
            className="flex-1 py-2.5 text-xs font-medium transition-all flex items-center justify-center gap-1.5"
            style={tab === t.id ? {
              borderBottom: '2px solid hsl(var(--primary))',
              color: 'hsl(var(--primary))',
              marginBottom: -1,
            } : {
              color: 'hsl(var(--muted-foreground))',
              borderBottom: '2px solid transparent',
            }}
          >
            {t.icon}
            {t.label}
            <span
              className="text-[9px] px-1 py-0.5 rounded-full"
              style={{
                background: tab === t.id ? 'hsl(var(--primary) / 0.2)' : 'hsl(var(--muted))',
                color: tab === t.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              }}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Category filter */}
      <div
        className="px-3 py-2 border-b overflow-x-auto shrink-0"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="flex gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all"
              style={category === cat ? {
                background: 'hsl(var(--primary))',
                color: 'hsl(var(--primary-foreground))',
              } : {
                background: 'hsl(var(--secondary))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Applied count */}
      {applied.length > 0 && (
        <div
          className="px-3 py-1.5 flex items-center justify-between shrink-0"
          style={{ background: 'hsl(var(--primary) / 0.08)', borderBottom: '1px solid hsl(var(--primary) / 0.2)' }}
        >
          <span className="text-[10px]" style={{ color: 'hsl(var(--primary))' }}>
            {applied.length} {tab === 'effects' ? 'تأثير' : 'انتقال'} مفعّل
          </span>
          <button
            onClick={() => setApplied([])}
            className="text-[10px] hover:underline"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            مسح الكل
          </button>
        </div>
      )}

      {/* Grid */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        <div className="grid grid-cols-3 gap-2">
          {filtered.map(effect => (
            <EffectThumb
              key={effect.id}
              effect={effect}
              onClick={() => handleClick(effect)}
              isActive={applied.includes(effect.id)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 gap-2">
            <Layers size={24} style={{ color: 'hsl(var(--muted-foreground))' }} />
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>لا توجد عناصر</p>
          </div>
        )}
      </div>

      {/* Preview Drawer */}
      {previewItem && (
        <ItemPreviewDrawer
          item={previewItem}
          onClose={() => setPreviewItem(null)}
          onApply={handleApply}
        />
      )}
    </div>
  );
}
