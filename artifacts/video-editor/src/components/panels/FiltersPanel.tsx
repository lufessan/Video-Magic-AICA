import { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { SlidersHorizontal, Check } from 'lucide-react';

const FILTERS = [
  { id: 'none', name: 'بدون فلتر', nameAr: 'بدون', css: 'none', category: 'أساسي' },
  { id: 'vivid', name: 'حيوي', nameAr: 'حيوي', css: 'saturate(1.8) contrast(1.1)', category: 'أساسي' },
  { id: 'cinematic', name: 'سينمائي', nameAr: 'سينمائي', css: 'contrast(1.2) brightness(0.9) saturate(0.8)', category: 'فني' },
  { id: 'bw', name: 'أبيض وأسود', nameAr: 'أبيض وأسود', css: 'grayscale(1)', category: 'كلاسيكي' },
  { id: 'sepia', name: 'سيبيا', nameAr: 'سيبيا', css: 'sepia(0.8)', category: 'كلاسيكي' },
  { id: 'vintage', name: 'عتيق', nameAr: 'عتيق', css: 'sepia(0.4) contrast(0.9) brightness(0.95) saturate(0.8)', category: 'كلاسيكي' },
  { id: 'cool', name: 'بارد', nameAr: 'بارد', css: 'hue-rotate(30deg) saturate(1.2)', category: 'درامي' },
  { id: 'warm', name: 'دافئ', nameAr: 'دافئ', css: 'hue-rotate(-20deg) saturate(1.3) brightness(1.05)', category: 'درامي' },
  { id: 'dramatic', name: 'درامي', nameAr: 'درامي', css: 'contrast(1.5) saturate(0.6)', category: 'درامي' },
  { id: 'neon', name: 'نيون', nameAr: 'نيون', css: 'saturate(2) contrast(1.3) brightness(1.1)', category: 'إبداعي' },
  { id: 'fade', name: 'باهت', nameAr: 'باهت', css: 'opacity(0.8) saturate(0.6) brightness(1.1)', category: 'فني' },
  { id: 'sharp', name: 'حاد', nameAr: 'حاد', css: 'contrast(1.3) brightness(1.02)', category: 'أساسي' },
  { id: 'dreamy', name: 'حالمي', nameAr: 'حالمي', css: 'blur(1px) saturate(1.5) brightness(1.05)', category: 'إبداعي' },
  { id: 'horror', name: 'رعب', nameAr: 'رعب', css: 'saturate(0) contrast(2) brightness(0.7)', category: 'إبداعي' },
  { id: 'golden', name: 'ذهبي', nameAr: 'ذهبي', css: 'sepia(0.7) saturate(2) hue-rotate(-10deg)', category: 'فاخر' },
  { id: 'purple', name: 'بنفسجي', nameAr: 'بنفسجي', css: 'hue-rotate(270deg) saturate(1.5)', category: 'إبداعي' },
];

const CATEGORIES = ['الكل', ...Array.from(new Set(FILTERS.slice(1).map(f => f.category)))];

export default function FiltersPanel() {
  const { selectedClipId, updateClip } = useEditorStore();
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [category, setCategory] = useState('الكل');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  const filteredFilters = FILTERS.filter(f => category === 'الكل' || f.category === category);

  const applyFilter = (filterId: string) => {
    setSelectedFilter(filterId);
    if (selectedClipId) {
      const filter = FILTERS.find(f => f.id === filterId);
      updateClip(selectedClipId, { filters: filter ? [filter.css] : [] });
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Categories */}
      <div className="p-3 border-b overflow-x-auto" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] transition-all"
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

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-4">
        {/* Filter Grid */}
        <div className="grid grid-cols-3 gap-2">
          {filteredFilters.map(filter => (
            <button
              key={filter.id}
              onClick={() => applyFilter(filter.id)}
              className={`relative rounded-lg overflow-hidden transition-all hover:scale-[1.03] ${
                selectedFilter === filter.id ? 'ring-2' : ''
              }`}
              style={selectedFilter === filter.id ? { ringColor: 'hsl(var(--primary))' } : {}}
            >
              <div
                className="aspect-square flex items-center justify-center text-lg"
                style={{
                  background: 'linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1)',
                  filter: filter.css,
                }}
              >
                🎬
              </div>
              <div
                className="py-1 text-center"
                style={{ background: 'hsl(var(--secondary))' }}
              >
                <p className="text-[10px] truncate px-1">{filter.nameAr}</p>
              </div>
              {selectedFilter === filter.id && (
                <div
                  className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: 'hsl(var(--primary))' }}
                >
                  <Check size={8} className="text-white" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Manual Adjustments */}
        <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
          <p className="text-[10px] font-medium text-[hsl(var(--muted-foreground))]">تعديلات يدوية</p>
          
          {[
            { label: 'السطوع', value: brightness, set: setBrightness, min: 0, max: 200 },
            { label: 'التباين', value: contrast, set: setContrast, min: 0, max: 300 },
            { label: 'التشبع', value: saturation, set: setSaturation, min: 0, max: 300 },
          ].map(({ label, value, set, min, max }) => (
            <div key={label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-[hsl(var(--muted-foreground))]">{label}</span>
                <span className="text-[10px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{value}%</span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => set(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to left, hsl(var(--primary)) ${((value - min) / (max - min)) * 100}%, hsl(var(--secondary)) ${((value - min) / (max - min)) * 100}%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
