import { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import ItemPreviewDrawer, { PreviewItem } from '../ItemPreviewDrawer';
import { SlidersHorizontal, Check } from 'lucide-react';

interface FilterDef {
  id: string;
  name: string;
  category: string;
  css: string;
  thumbBg: string;
  description: string;
}

const FILTERS: FilterDef[] = [
  // أساسي
  { id: 'none', name: 'بدون فلتر', category: 'أساسي', css: 'none', thumbBg: 'linear-gradient(135deg,#ff6b6b,#4ecdc4,#45b7d1)', description: 'بدون أي فلتر — الألوان الأصلية' },
  { id: 'vivid', name: 'حيوي', category: 'أساسي', css: 'saturate(2) contrast(1.15)', thumbBg: 'linear-gradient(135deg,#ff4e50,#f9d423)', description: 'ألوان نابضة وحيوية جداً' },
  { id: 'sharp', name: 'حاد', category: 'أساسي', css: 'contrast(1.4) brightness(1.05)', thumbBg: 'linear-gradient(135deg,#2c3e50,#3498db)', description: 'صورة حادة وعالية الوضوح' },
  { id: 'soft', name: 'ناعم', category: 'أساسي', css: 'brightness(1.08) saturate(0.85) contrast(0.95)', thumbBg: 'linear-gradient(135deg,#ffd89b,#19547b)', description: 'لمسة ناعمة وهادئة للصورة' },
  { id: 'natural', name: 'طبيعي', category: 'أساسي', css: 'saturate(1.1) brightness(1.02)', thumbBg: 'linear-gradient(135deg,#56ab2f,#a8e063)', description: 'ألوان طبيعية محسّنة قليلاً' },
  // سينمائي
  { id: 'cinematic', name: 'سينمائي', category: 'سينمائي', css: 'contrast(1.2) brightness(0.88) saturate(0.8)', thumbBg: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', description: 'تدرج سينمائي احترافي' },
  { id: 'noir', name: 'نوار', category: 'سينمائي', css: 'grayscale(1) contrast(1.3) brightness(0.85)', thumbBg: 'linear-gradient(135deg,#000,#1a1a1a)', description: 'أبيض وأسود سينمائي درامي' },
  { id: 'film-look', name: 'مظهر فيلمي', category: 'سينمائي', css: 'sepia(0.25) contrast(1.1) saturate(0.9)', thumbBg: 'linear-gradient(135deg,#1a1a00,#2d2d00)', description: 'مظهر الأفلام الاحترافية' },
  { id: 'blockbuster', name: 'بلوكباستر', category: 'سينمائي', css: 'hue-rotate(-10deg) saturate(1.4) contrast(1.15)', thumbBg: 'linear-gradient(135deg,#1a0000,#000d1a)', description: 'تأثير أفلام هوليوود الكبرى' },
  { id: 'teal-orange', name: 'تيل وبرتقالي', category: 'سينمائي', css: 'hue-rotate(-20deg) saturate(1.6) contrast(1.1)', thumbBg: 'linear-gradient(135deg,#ff6b35,#00b4d8)', description: 'التدرج الهوليووي الشهير' },
  // كلاسيكي
  { id: 'bw', name: 'أبيض وأسود', category: 'كلاسيكي', css: 'grayscale(1)', thumbBg: 'linear-gradient(135deg,#fff,#888,#000)', description: 'تحويل كامل لتدرج الرمادي' },
  { id: 'sepia', name: 'سيبيا', category: 'كلاسيكي', css: 'sepia(0.85)', thumbBg: 'linear-gradient(135deg,#c8a96e,#8b6914,#4a3500)', description: 'لون سيبيا دافئ كلاسيكي' },
  { id: 'vintage', name: 'عتيق', category: 'كلاسيكي', css: 'sepia(0.45) contrast(0.88) brightness(0.93) saturate(0.8)', thumbBg: 'linear-gradient(135deg,#bf953f,#512c00)', description: 'نكهة صور الماضي العريق' },
  { id: 'kodachrome', name: 'كوداكروم', category: 'كلاسيكي', css: 'saturate(1.3) hue-rotate(-10deg) contrast(1.2)', thumbBg: 'linear-gradient(135deg,#cc3300,#006600,#000066)', description: 'ألوان كوداك الشهيرة في الثمانينات' },
  { id: 'polaroid', name: 'بولارويد', category: 'كلاسيكي', css: 'brightness(1.1) saturate(0.7) contrast(0.9) sepia(0.2)', thumbBg: 'linear-gradient(135deg,#f5e6d3,#e8d5c4,#dbc4a5)', description: 'مظهر كاميرا البولارويد القديمة' },
  // درامي
  { id: 'dramatic', name: 'درامي', category: 'درامي', css: 'contrast(1.6) saturate(0.65)', thumbBg: 'linear-gradient(135deg,#000,#1a0a0a)', description: 'تباين عالٍ لمشهد درامي' },
  { id: 'thriller', name: 'تشويقي', category: 'درامي', css: 'contrast(1.4) brightness(0.7) hue-rotate(200deg) saturate(0.5)', thumbBg: 'linear-gradient(135deg,#001a00,#000a00)', description: 'أجواء التشويق والغموض' },
  { id: 'horror', name: 'رعب', category: 'درامي', css: 'saturate(0) contrast(2) brightness(0.65)', thumbBg: 'linear-gradient(135deg,#000,#1a0000)', description: 'أجواء مرعبة وقاتمة' },
  { id: 'moody', name: 'مزاجي', category: 'درامي', css: 'brightness(0.8) contrast(1.2) saturate(0.7) hue-rotate(10deg)', thumbBg: 'linear-gradient(135deg,#0a0015,#0f0030)', description: 'مزاج عاطفي وعميق' },
  // ألوان
  { id: 'cool', name: 'بارد', category: 'ألوان', css: 'hue-rotate(30deg) saturate(1.3) brightness(1.02)', thumbBg: 'linear-gradient(135deg,#00b4db,#0083b0)', description: 'درجات زرقاء باردة وهادئة' },
  { id: 'warm', name: 'دافئ', category: 'ألوان', css: 'hue-rotate(-25deg) saturate(1.4) brightness(1.05)', thumbBg: 'linear-gradient(135deg,#f7971e,#ffd200)', description: 'درجات دافئة وذهبية' },
  { id: 'golden', name: 'ذهبي', category: 'ألوان', css: 'sepia(0.6) saturate(2) hue-rotate(-15deg)', thumbBg: 'linear-gradient(135deg,#f6d365,#fda085)', description: 'تدرج ذهبي فاخر وأنيق' },
  { id: 'purple', name: 'بنفسجي', category: 'ألوان', css: 'hue-rotate(265deg) saturate(1.6)', thumbBg: 'linear-gradient(135deg,#7c3aed,#4c1d95)', description: 'درجات بنفسجية ملكية' },
  { id: 'rose', name: 'وردي', category: 'ألوان', css: 'hue-rotate(320deg) saturate(1.5) brightness(1.05)', thumbBg: 'linear-gradient(135deg,#f093fb,#f5576c)', description: 'درجات وردية رومانسية' },
  { id: 'emerald', name: 'زمردي', category: 'ألوان', css: 'hue-rotate(120deg) saturate(1.5)', thumbBg: 'linear-gradient(135deg,#00b09b,#96c93d)', description: 'أخضر زمردي نضر وحيوي' },
  // إبداعي
  { id: 'neon', name: 'نيون', category: 'إبداعي', css: 'saturate(2.5) contrast(1.4) brightness(1.1)', thumbBg: 'linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)', description: 'ألوان نيون صارخة ومتوهجة' },
  { id: 'dreamy', name: 'حلمي', category: 'إبداعي', css: 'blur(0.8px) saturate(1.5) brightness(1.08)', thumbBg: 'linear-gradient(135deg,#a18cd1,#fbc2eb)', description: 'ضبابية حلمية رومانسية' },
  { id: 'fade', name: 'باهت', category: 'إبداعي', css: 'opacity(0.75) saturate(0.5) brightness(1.15)', thumbBg: 'linear-gradient(135deg,#d3d3d3,#a0a0a0)', description: 'ألوان باهتة وشفافة بشكل مقصود' },
  { id: 'infrared', name: 'أشعة تحت حمراء', category: 'إبداعي', css: 'hue-rotate(180deg) saturate(2) contrast(1.2)', thumbBg: 'linear-gradient(135deg,#ff0080,#00ff80)', description: 'مظهر الأشعة تحت الحمراء' },
  { id: 'xray', name: 'أشعة X', category: 'إبداعي', css: 'grayscale(1) invert(1) contrast(1.5)', thumbBg: 'linear-gradient(135deg,#fff,#d0d0d0)', description: 'مظهر الأشعة السينية' },
];

const CATEGORIES = ['الكل', 'أساسي', 'سينمائي', 'كلاسيكي', 'درامي', 'ألوان', 'إبداعي'];

function FilterThumb({ filter, isActive, onClick }: { filter: FilterDef; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative rounded-xl overflow-hidden transition-all hover:scale-[1.04] group"
      style={isActive ? {
        outline: '2px solid hsl(var(--primary))',
        outlineOffset: '2px',
        boxShadow: '0 0 12px hsl(var(--primary) / 0.4)',
      } : {}}
    >
      <div
        className="aspect-square flex items-center justify-center relative overflow-hidden"
        style={{
          background: filter.thumbBg,
          filter: filter.id !== 'none' ? filter.css : undefined,
        }}
      >
        {/* Decorative shapes */}
        <div style={{
          width: '50%', height: '50%', borderRadius: '50%',
          background: 'rgba(255,255,255,0.3)',
          boxShadow: '0 0 20px rgba(255,255,255,0.2)',
          zIndex: 1,
          position: 'relative',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(45deg,rgba(0,0,0,0.2),transparent)',
        }} />

        {isActive && (
          <div
            className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center z-10"
            style={{ background: 'hsl(var(--primary))' }}
          >
            <Check size={8} className="text-white" />
          </div>
        )}

        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.15),transparent)' }}
        />
      </div>
      <div className="py-1.5 text-center" style={{ background: 'hsl(var(--secondary))' }}>
        <p className="text-[10px] font-medium truncate px-1 leading-tight">{filter.name}</p>
      </div>
    </button>
  );
}

export default function FiltersPanel() {
  const { selectedClipId, updateClip } = useEditorStore();
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [category, setCategory] = useState('الكل');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [hue, setHue] = useState(0);
  const [sharpness, setSharpness] = useState(0);
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);

  const filtered = FILTERS.filter(f => category === 'الكل' || f.category === category);

  const handleClick = (filter: FilterDef) => {
    setPreviewItem({
      id: filter.id,
      name: filter.name,
      description: filter.description,
      category: filter.category,
      type: 'filter',
      cssFilter: filter.css,
      previewGradient: filter.thumbBg,
    });
  };

  const handleApply = (item: PreviewItem) => {
    setSelectedFilter(item.id);
    if (selectedClipId) {
      const filter = FILTERS.find(f => f.id === item.id);
      updateClip(selectedClipId, { filters: filter && filter.id !== 'none' ? [filter.css] : [] });
    }
  };

  const applyAdjustments = () => {
    if (!selectedClipId) return;
    const parts: string[] = [];
    if (brightness !== 100) parts.push(`brightness(${brightness / 100})`);
    if (contrast !== 100) parts.push(`contrast(${contrast / 100})`);
    if (saturation !== 100) parts.push(`saturate(${saturation / 100})`);
    if (hue !== 0) parts.push(`hue-rotate(${hue}deg)`);
    if (sharpness > 0) parts.push(`contrast(${1 + sharpness / 200})`);
    updateClip(selectedClipId, { filters: parts.length ? [parts.join(' ')] : [] });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Categories */}
      <div className="px-3 pt-3 pb-2 border-b overflow-x-auto shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {CATEGORIES.map(cat => (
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

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Filter Grid */}
        <div className="p-3 grid grid-cols-3 gap-2">
          {filtered.map(filter => (
            <FilterThumb
              key={filter.id}
              filter={filter}
              isActive={selectedFilter === filter.id}
              onClick={() => handleClick(filter)}
            />
          ))}
        </div>

        {/* Manual Adjustments */}
        <div className="px-3 pb-4 space-y-3 border-t pt-3" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold flex items-center gap-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
              <SlidersHorizontal size={11} />
              ضبط يدوي
            </p>
            <button
              onClick={() => { setBrightness(100); setContrast(100); setSaturation(100); setHue(0); setSharpness(0); }}
              className="text-[9px] hover:underline"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              إعادة ضبط
            </button>
          </div>

          {[
            { label: 'السطوع', emoji: '☀️', value: brightness, set: setBrightness, min: 0, max: 200, default: 100 },
            { label: 'التباين', emoji: '⚡', value: contrast, set: setContrast, min: 0, max: 300, default: 100 },
            { label: 'التشبع', emoji: '🎨', value: saturation, set: setSaturation, min: 0, max: 300, default: 100 },
            { label: 'درجة اللون', emoji: '🌈', value: hue, set: setHue, min: -180, max: 180, default: 0 },
            { label: 'الحدة', emoji: '🔪', value: sharpness, set: setSharpness, min: 0, max: 100, default: 0 },
          ].map(({ label, emoji, value, set, min, max, default: def }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] flex items-center gap-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  <span>{emoji}</span>{label}
                </span>
                <span
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                  style={{
                    background: value !== def ? 'hsl(var(--primary) / 0.15)' : 'hsl(var(--muted))',
                    color: value !== def ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                  }}
                >
                  {value > 0 && min < 0 ? `+${value}` : value}{label === 'درجة اللون' ? '°' : label === 'الحدة' ? '' : '%'}
                </span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => { set(Number(e.target.value)); applyAdjustments(); }}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to left, hsl(var(--primary)) ${((value - min) / (max - min)) * 100}%, hsl(var(--secondary)) ${((value - min) / (max - min)) * 100}%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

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
