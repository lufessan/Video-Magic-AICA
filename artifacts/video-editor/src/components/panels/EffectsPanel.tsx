import { useState } from 'react';
import { Sparkles, Plus } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

const EFFECTS = [
  { id: 'blur', name: 'ضبابية', icon: '🌫️', category: 'بصري', description: 'تأثير الضبابية' },
  { id: 'glow', name: 'توهج', icon: '✨', category: 'بصري', description: 'تأثير توهج النيون' },
  { id: 'shake', name: 'اهتزاز', icon: '📳', category: 'حركي', description: 'اهتزاز الكاميرا' },
  { id: 'zoom', name: 'تكبير', icon: '🔍', category: 'حركي', description: 'تأثير تكبير تدريجي' },
  { id: 'spin', name: 'دوران', icon: '🔄', category: 'حركي', description: 'دوران حول المحور' },
  { id: 'bounce', name: 'ارتداد', icon: '⬆️', category: 'حركي', description: 'حركة ارتدادية' },
  { id: 'glitch', name: 'خلل رقمي', icon: '⚡', category: 'إبداعي', description: 'تأثير خلل رقمي' },
  { id: 'vhs', name: 'VHS', icon: '📼', category: 'إبداعي', description: 'تأثير شريط قديم' },
  { id: 'film', name: 'فيلم', icon: '🎞️', category: 'إبداعي', description: 'حبيبات الفيلم' },
  { id: 'rain', name: 'مطر', icon: '🌧️', category: 'طبيعي', description: 'تأثير قطرات المطر' },
  { id: 'snow', name: 'ثلج', icon: '❄️', category: 'طبيعي', description: 'تأثير الثلج المتساقط' },
  { id: 'fire', name: 'نار', icon: '🔥', category: 'طبيعي', description: 'تأثير لهب النار' },
  { id: 'particles', name: 'جزيئات', icon: '✨', category: 'طبيعي', description: 'جزيئات متطايرة' },
  { id: 'lens-flare', name: 'انعكاس عدسة', icon: '💥', category: 'بصري', description: 'انعكاس ضوء العدسة' },
  { id: 'scanlines', name: 'خطوط مسح', icon: '📺', category: 'إبداعي', description: 'خطوط المسح' },
  { id: 'rgb-split', name: 'انقسام RGB', icon: '🎨', category: 'إبداعي', description: 'تفريق الألوان الثلاثة' },
];

const TRANSITIONS = [
  { id: 'fade', name: 'تلاشي', icon: '⬛', duration: 0.5 },
  { id: 'slide-right', name: 'انزلاق يمين', icon: '➡️', duration: 0.4 },
  { id: 'slide-left', name: 'انزلاق يسار', icon: '⬅️', duration: 0.4 },
  { id: 'slide-up', name: 'انزلاق أعلى', icon: '⬆️', duration: 0.4 },
  { id: 'slide-down', name: 'انزلاق أسفل', icon: '⬇️', duration: 0.4 },
  { id: 'zoom-in', name: 'تكبير تدريجي', icon: '🔭', duration: 0.6 },
  { id: 'zoom-out', name: 'تصغير تدريجي', icon: '🔬', duration: 0.6 },
  { id: 'wipe', name: 'مسح', icon: '📏', duration: 0.5 },
  { id: 'dissolve', name: 'ذوبان', icon: '💧', duration: 0.8 },
  { id: 'flip', name: 'قلب', icon: '🔄', duration: 0.5 },
  { id: 'spin', name: 'دوران', icon: '🌀', duration: 0.6 },
  { id: 'glitch', name: 'خلل رقمي', icon: '⚡', duration: 0.3 },
];

const CATEGORIES = ['الكل', 'بصري', 'حركي', 'إبداعي', 'طبيعي'];

export default function EffectsPanel() {
  const [tab, setTab] = useState<'effects' | 'transitions'>('effects');
  const [category, setCategory] = useState('الكل');
  const [applied, setApplied] = useState<string[]>([]);

  const filteredEffects = EFFECTS.filter(e => category === 'الكل' || e.category === category);

  const applyEffect = (id: string) => {
    setApplied(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <button
          onClick={() => setTab('effects')}
          className={`flex-1 py-2 text-xs font-medium transition-all ${tab === 'effects' ? 'border-b-2' : 'opacity-60'}`}
          style={tab === 'effects' ? { borderColor: 'hsl(var(--primary))', color: 'hsl(var(--primary))' } : { color: 'hsl(var(--muted-foreground))' }}
        >
          تأثيرات
        </button>
        <button
          onClick={() => setTab('transitions')}
          className={`flex-1 py-2 text-xs font-medium transition-all ${tab === 'transitions' ? 'border-b-2' : 'opacity-60'}`}
          style={tab === 'transitions' ? { borderColor: 'hsl(var(--primary))', color: 'hsl(var(--primary))' } : { color: 'hsl(var(--muted-foreground))' }}
        >
          انتقالات
        </button>
      </div>

      {tab === 'effects' && (
        <>
          <div className="p-2 border-b overflow-x-auto" style={{ borderColor: 'hsl(var(--border))' }}>
            <div className="flex gap-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className="shrink-0 px-2 py-1 rounded text-[10px] transition-all"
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
          <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
            <div className="grid grid-cols-2 gap-2">
              {filteredEffects.map(effect => (
                <button
                  key={effect.id}
                  onClick={() => applyEffect(effect.id)}
                  className="p-2.5 rounded-xl text-right transition-all hover:scale-[1.02] border"
                  style={applied.includes(effect.id) ? {
                    background: 'hsl(var(--primary) / 0.15)',
                    borderColor: 'hsl(var(--primary))',
                    boxShadow: '0 0 10px hsl(var(--primary) / 0.2)',
                  } : {
                    background: 'hsl(var(--secondary))',
                    borderColor: 'hsl(var(--border))',
                  }}
                >
                  <div className="text-2xl mb-1">{effect.icon}</div>
                  <p className="text-[11px] font-medium">{effect.name}</p>
                  <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{effect.description}</p>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'transitions' && (
        <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
          <div className="grid grid-cols-2 gap-2">
            {TRANSITIONS.map(t => (
              <button
                key={t.id}
                className="p-2.5 rounded-xl text-right transition-all hover:scale-[1.02] border"
                style={{
                  background: 'hsl(var(--secondary))',
                  borderColor: 'hsl(var(--border))',
                }}
              >
                <div className="text-2xl mb-1">{t.icon}</div>
                <p className="text-[11px] font-medium">{t.name}</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{t.duration}ث</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
