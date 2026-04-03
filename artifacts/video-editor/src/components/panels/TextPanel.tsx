import { useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { Plus, Type, AlignRight, AlignCenter, AlignLeft, Bold, Italic, Underline } from 'lucide-react';

const TEXT_TEMPLATES = [
  { id: 't1', name: 'عنوان رئيسي', style: { fontSize: '48px', fontWeight: '900', color: '#fff', textShadow: '0 0 20px rgba(0,212,255,0.8)' }, animation: 'fade' },
  { id: 't2', name: 'نص عادي', style: { fontSize: '24px', fontWeight: '400', color: '#fff' }, animation: 'none' },
  { id: 't3', name: 'عنوان نيون', style: { fontSize: '36px', fontWeight: '800', color: 'var(--neon-blue)' }, animation: 'neon-pulse' },
  { id: 't4', name: 'ترجمة', style: { fontSize: '20px', fontWeight: '500', color: '#fff', background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: '4px' }, animation: 'slide-bottom' },
  { id: 't5', name: 'كابشن ديناميكي', style: { fontSize: '28px', fontWeight: '700', background: 'linear-gradient(135deg,#7c3aed,#00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }, animation: 'slide-right' },
  { id: 't6', name: 'طابع مائي', style: { fontSize: '16px', fontWeight: '400', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }, animation: 'none' },
];

const FONTS = ['Cairo', 'Arial', 'Tajawal', 'Scheherazade', 'Amiri'];
const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72];

export default function TextPanel() {
  const { addClip, project, currentTime } = useEditorStore();
  const [text, setText] = useState('نص جديد');
  const [fontSize, setFontSize] = useState(32);
  const [fontColor, setFontColor] = useState('#ffffff');
  const [fontFamily, setFontFamily] = useState('Cairo');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [align, setAlign] = useState<'right' | 'center' | 'left'>('right');

  const addTextClip = (templateStyle?: object, templateText?: string) => {
    const track = project.tracks.find(t => t.type === 'text') || project.tracks.find(t => t.type === 'video');
    if (!track) return;
    addClip(track.id, {
      type: 'text',
      name: templateText || text,
      startTime: currentTime,
      duration: 5,
      color: '#d97706',
      text: templateText || text,
      fontSize,
      fontColor,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Text Input */}
        <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] mb-2 font-medium">محتوى النص</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full p-2 rounded-lg text-xs outline-none resize-none"
            style={{
              background: 'hsl(var(--input))',
              border: '1px solid hsl(var(--border))',
              color: 'hsl(var(--foreground))',
              direction: 'rtl',
            }}
            placeholder="اكتب النص هنا..."
          />
        </div>

        {/* Font Controls */}
        <div className="p-3 border-b space-y-2" style={{ borderColor: 'hsl(var(--border))' }}>
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] font-medium">تنسيق الخط</p>
          
          <div className="flex gap-2">
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="flex-1 text-xs rounded-lg px-2 py-1.5 outline-none"
              style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
            >
              {FONTS.map(f => <option key={f}>{f}</option>)}
            </select>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-16 text-xs rounded-lg px-2 py-1.5 outline-none"
              style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
            >
              {FONT_SIZES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {/* Style Buttons */}
          <div className="flex items-center gap-2">
            {[
              { icon: <Bold size={12} />, active: bold, toggle: () => setBold(!bold) },
              { icon: <Italic size={12} />, active: italic, toggle: () => setItalic(!italic) },
              { icon: <Underline size={12} />, active: underline, toggle: () => setUnderline(!underline) },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={btn.toggle}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                style={btn.active ? {
                  background: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                } : {
                  background: 'hsl(var(--secondary))',
                  color: 'hsl(var(--foreground))',
                }}
              >
                {btn.icon}
              </button>
            ))}
            <div className="flex-1" />
            {[
              { icon: <AlignRight size={12} />, val: 'right' as const },
              { icon: <AlignCenter size={12} />, val: 'center' as const },
              { icon: <AlignLeft size={12} />, val: 'left' as const },
            ].map((btn) => (
              <button
                key={btn.val}
                onClick={() => setAlign(btn.val)}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                style={align === btn.val ? {
                  background: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                } : {
                  background: 'hsl(var(--secondary))',
                  color: 'hsl(var(--foreground))',
                }}
              >
                {btn.icon}
              </button>
            ))}
          </div>

          {/* Color */}
          <div className="flex items-center gap-2">
            <p className="text-[10px] text-[hsl(var(--muted-foreground))]">اللون:</p>
            <input
              type="color"
              value={fontColor}
              onChange={(e) => setFontColor(e.target.value)}
              className="w-8 h-6 rounded cursor-pointer border-0 bg-transparent"
            />
            <span className="text-[10px]">{fontColor}</span>
          </div>

          {/* Add Button */}
          <button
            onClick={() => addTextClip()}
            className="w-full py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all hover:brightness-110"
            style={{
              background: 'hsl(var(--primary))',
              color: 'hsl(var(--primary-foreground))',
              boxShadow: '0 0 12px hsl(var(--primary) / 0.4)',
            }}
          >
            <Plus size={14} />
            إضافة للخط الزمني
          </button>
        </div>

        {/* Text Templates */}
        <div className="p-3">
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] font-medium mb-2">قوالب جاهزة</p>
          <div className="space-y-2">
            {TEXT_TEMPLATES.map(t => (
              <div
                key={t.id}
                className="group relative rounded-lg p-3 cursor-pointer transition-all hover:scale-[1.01]"
                style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-[hsl(var(--muted-foreground))]">{t.name}</span>
                  <button
                    onClick={() => addTextClip(t.style, t.name)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all"
                    style={{ background: 'hsl(var(--primary))', color: 'white' }}
                  >
                    <Plus size={10} />
                  </button>
                </div>
                <div className="mt-1 rounded overflow-hidden p-2 text-center" style={{ background: 'hsl(var(--muted))' }}>
                  <span style={{ ...t.style, fontSize: '14px' } as React.CSSProperties}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
