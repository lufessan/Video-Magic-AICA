import { useState, useMemo } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { Plus, Type, AlignRight, AlignCenter, AlignLeft, Bold, Italic, Underline, Search, Flame } from 'lucide-react';
import { TEXT_TEMPLATES_DB, TEXT_TEMPLATE_CATEGORIES, TextTemplate } from '../../data/textTemplatesDatabase';

const FONTS = ['Cairo', 'Arial', 'Tajawal', 'Scheherazade', 'Amiri', 'Noto Sans Arabic'];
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
  const [templateSearch, setTemplateSearch] = useState('');
  const [templateCat, setTemplateCat] = useState('الكل');

  const filteredTemplates = useMemo(() => {
    let list = TEXT_TEMPLATES_DB;
    if (templateCat !== 'الكل') list = list.filter(t => t.category === templateCat);
    if (templateSearch.trim()) list = list.filter(t =>
      t.name.includes(templateSearch) || t.text.includes(templateSearch) || t.category.includes(templateSearch)
    );
    return list.slice(0, 100);
  }, [templateCat, templateSearch]);

  const addTextClip = (tmpl?: TextTemplate) => {
    const track = project.tracks.find(t => t.type === 'text') || project.tracks.find(t => t.type === 'video');
    if (!track) return;
    addClip(track.id, {
      type: 'text',
      name: tmpl?.name || text,
      startTime: currentTime,
      duration: 5,
      color: '#d97706',
      text: tmpl?.text || text,
      fontSize: tmpl?.fontSize || fontSize,
      fontColor: tmpl?.fontColor || fontColor,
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
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
              قوالب جاهزة ({TEXT_TEMPLATES_DB.length}+)
            </p>
          </div>

          {/* Template Search */}
          <div className="relative mb-2">
            <Search size={10} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: 'hsl(var(--muted-foreground))' }} />
            <input
              value={templateSearch}
              onChange={e => setTemplateSearch(e.target.value)}
              placeholder="ابحث في القوالب..."
              className="w-full pr-6 pl-2 py-1.5 text-[10px] rounded-lg outline-none"
              style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-1 overflow-x-auto mb-3 pb-1">
            {['الكل', ...TEXT_TEMPLATE_CATEGORIES].map(cat => (
              <button
                key={cat}
                onClick={() => setTemplateCat(cat)}
                className="shrink-0 px-2 py-0.5 rounded-full text-[9px] whitespace-nowrap transition-all"
                style={{
                  background: templateCat === cat ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                  color: templateCat === cat ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-2 gap-2">
            {filteredTemplates.map(t => (
              <div
                key={t.id}
                className="group relative rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02]"
                style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}
              >
                {t.isTrending && (
                  <div className="absolute top-1 right-1 text-[7px]"><Flame size={8} style={{ color: '#f43f5e' }} /></div>
                )}
                {t.isNew && (
                  <div className="absolute top-1 left-1 px-1 rounded text-[6px] font-bold" style={{ background: '#22c55e', color: '#fff' }}>جديد</div>
                )}
                <div className="h-8 rounded overflow-hidden flex items-center justify-center mb-1.5"
                  style={{ background: t.background || 'hsl(var(--muted))' }}>
                  <span style={{
                    color: t.fontColor,
                    fontSize: Math.min(t.fontSize * 0.28, 13) + 'px',
                    fontWeight: t.fontWeight,
                    fontFamily: t.fontFamily,
                    textShadow: t.textShadow,
                    letterSpacing: t.letterSpacing,
                    padding: t.padding,
                    borderRadius: t.borderRadius,
                  }}>
                    {t.text.slice(0, 20)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] truncate" style={{ color: 'hsl(var(--muted-foreground))' }}>{t.name}</span>
                  <button
                    onClick={() => addTextClip(t)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all flex-shrink-0"
                    style={{ background: 'hsl(var(--primary))', color: 'white' }}
                  >
                    <Plus size={9} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="flex items-center justify-center h-16 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
              لا توجد قوالب لـ "{templateSearch}"
            </div>
          )}

          <p className="text-[9px] text-center mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {filteredTemplates.length} قالب من أصل {TEXT_TEMPLATES_DB.length}
          </p>
        </div>
      </div>
    </div>
  );
}
