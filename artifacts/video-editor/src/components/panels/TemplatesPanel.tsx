import { useState } from 'react';
import { Play, Plus, ExternalLink } from 'lucide-react';

const TEMPLATES = [
  { id: 't1', name: 'ريلز إنستقرام', category: 'سوشيال ميديا', width: 1080, height: 1920, duration: 30, color: '#e91e63' },
  { id: 't2', name: 'يوتيوب شورتس', category: 'سوشيال ميديا', width: 1080, height: 1920, duration: 60, color: '#f44336' },
  { id: 't3', name: 'تيك توك', category: 'سوشيال ميديا', width: 1080, height: 1920, duration: 60, color: '#000000' },
  { id: 't4', name: 'فيديو يوتيوب', category: 'يوتيوب', width: 1920, height: 1080, duration: 600, color: '#ff0000' },
  { id: 't5', name: 'فيسبوك', category: 'سوشيال ميديا', width: 1280, height: 720, duration: 120, color: '#1877f2' },
  { id: 't6', name: 'عرض تقديمي', category: 'أعمال', width: 1920, height: 1080, duration: 300, color: '#7c3aed' },
  { id: 't7', name: 'إعلان قصير', category: 'تسويق', width: 1280, height: 720, duration: 30, color: '#059669' },
  { id: 't8', name: 'وصفة طبخ', category: 'محتوى', width: 1080, height: 1080, duration: 60, color: '#f59e0b' },
  { id: 't9', name: 'نشرة أخبار', category: 'أخبار', width: 1920, height: 1080, duration: 120, color: '#2563eb' },
  { id: 't10', name: 'فيلم قصير', category: 'فن', width: 1920, height: 1080, duration: 1800, color: '#374151' },
  { id: 't11', name: 'سكوير', category: 'عام', width: 1080, height: 1080, duration: 60, color: '#8b5cf6' },
  { id: 't12', name: 'واسع', category: 'عام', width: 1920, height: 1080, duration: 120, color: '#06b6d4' },
];

const CATEGORIES = ['الكل', 'سوشيال ميديا', 'يوتيوب', 'أعمال', 'تسويق', 'محتوى', 'أخبار', 'فن', 'عام'];

export default function TemplatesPanel() {
  const [category, setCategory] = useState('الكل');

  const filtered = TEMPLATES.filter(t => category === 'الكل' || t.category === category);

  const getAspectLabel = (w: number, h: number) => {
    if (w === h) return '1:1';
    if (w > h) return '16:9';
    return '9:16';
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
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
          {filtered.map(template => (
            <button
              key={template.id}
              className="group relative rounded-xl overflow-hidden transition-all hover:scale-[1.02] text-right"
              style={{
                background: 'hsl(var(--secondary))',
                border: '1px solid hsl(var(--border))',
              }}
            >
              {/* Thumbnail */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  height: template.height > template.width ? '80px' : '54px',
                  background: `linear-gradient(135deg, ${template.color}40, ${template.color}20)`,
                }}
              >
                <div
                  className="border-2 flex items-center justify-center text-[10px] font-bold text-white rounded"
                  style={{
                    borderColor: template.color,
                    width: template.width > template.height ? '60px' : '30px',
                    height: template.height > template.width ? '60px' : '34px',
                    background: `${template.color}40`,
                  }}
                >
                  {getAspectLabel(template.width, template.height)}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                  <div
                    className="p-2 rounded-lg"
                    style={{ background: template.color }}
                  >
                    <Plus size={14} className="text-white" />
                  </div>
                </div>
              </div>
              {/* Info */}
              <div className="p-2">
                <p className="text-[11px] font-semibold truncate">{template.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full"
                    style={{ background: `${template.color}30`, color: template.color }}
                  >
                    {template.category}
                  </span>
                  <span className="text-[9px] text-[hsl(var(--muted-foreground))]">
                    {template.width}×{template.height}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* External Links */}
        <div className="mt-4 space-y-2">
          <p className="text-[10px] font-medium text-[hsl(var(--muted-foreground))]">قوالب خارجية مجانية</p>
          {[
            { name: 'Canva Templates', url: 'https://www.canva.com', desc: 'قوالب تصميم مجانية' },
            { name: 'Kapwing Templates', url: 'https://www.kapwing.com/templates', desc: 'قوالب فيديو مجانية' },
          ].map(site => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2 rounded-lg transition-all hover:bg-white/5"
              style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}
            >
              <div>
                <p className="text-[11px] font-medium">{site.name}</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{site.desc}</p>
              </div>
              <ExternalLink size={12} className="text-[hsl(var(--muted-foreground))]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
