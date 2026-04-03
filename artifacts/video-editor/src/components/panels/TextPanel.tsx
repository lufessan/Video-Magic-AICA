import { useState, useMemo, useCallback } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { Plus, Type, AlignRight, AlignCenter, AlignLeft, Bold, Italic, Underline, Search, Flame, ChevronDown, ChevronRight } from 'lucide-react';
import { TEXT_TEMPLATES_DB, TEXT_TEMPLATE_CATEGORIES, TextTemplate } from '../../data/textTemplatesDatabase';
import { ARABIC_FONTS, ENGLISH_FONTS, loadGoogleFont, FontItem } from '../../data/fontsDatabase';

const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 56, 64, 72, 96, 120, 144];

interface FontPickerProps {
  value: string;
  onChange: (font: string) => void;
}

function FontPicker({ value, onChange }: FontPickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState<'arabic' | 'english' | 'both'>('arabic');

  const fontList = useMemo(() => {
    const base = lang === 'arabic' ? ARABIC_FONTS : lang === 'english' ? ENGLISH_FONTS : [...ARABIC_FONTS, ...ENGLISH_FONTS];
    const unique = base.reduce((acc, f) => { if (!acc.find(x => x.family === f.family)) acc.push(f); return acc; }, [] as FontItem[]);
    if (!search.trim()) return unique.slice(0, 150);
    const q = search.toLowerCase();
    return unique.filter(f => f.name.toLowerCase().includes(q) || f.family.toLowerCase().includes(q)).slice(0, 100);
  }, [lang, search]);

  const handleSelect = useCallback((font: FontItem) => {
    loadGoogleFont(font.family, font.weights);
    onChange(font.family);
    setOpen(false);
    setSearch('');
  }, [onChange]);

  return (
    <div className="relative flex-1">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg text-[10px] transition-all"
        style={{
          background: 'hsl(var(--input))',
          border: '1px solid hsl(var(--border))',
          color: 'hsl(var(--foreground))',
          fontFamily: value,
        }}
      >
        <span className="truncate">{value}</span>
        <ChevronDown size={9} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 right-0 mt-1 rounded-xl z-50 shadow-2xl overflow-hidden"
          style={{ background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', maxHeight: '300px' }}
        >
          {/* Search */}
          <div className="p-2 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
            <div className="relative">
              <Search size={9} className="absolute right-2 top-1/2 -translate-y-1/2 opacity-50" />
              <input
                autoFocus
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="ابحث عن خط..."
                className="w-full pr-6 pl-2 py-1 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
              />
            </div>
            {/* Lang filter */}
            <div className="flex gap-1 mt-1.5">
              {[
                { id: 'arabic' as const, label: `عربي (${ARABIC_FONTS.filter((f, i, a) => a.findIndex(x => x.family === f.family) === i).length})` },
                { id: 'english' as const, label: `إنجليزي (${ENGLISH_FONTS.filter((f, i, a) => a.findIndex(x => x.family === f.family) === i).length})` },
                { id: 'both' as const, label: 'الكل' },
              ].map(item => (
                <button key={item.id} onClick={() => setLang(item.id)}
                  className="flex-1 py-0.5 rounded text-[8px] transition-all"
                  style={{
                    background: lang === item.id ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                    color: lang === item.id ? 'white' : 'hsl(var(--muted-foreground))',
                  }}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Font list */}
          <div className="overflow-y-auto" style={{ maxHeight: '220px' }}>
            {fontList.map(font => (
              <button
                key={font.family}
                onClick={() => handleSelect(font)}
                className="w-full flex items-center justify-between px-3 py-2 hover:bg-white/8 transition-colors text-right"
                style={{ background: font.family === value ? 'hsl(var(--primary) / 0.15)' : 'transparent' }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] truncate" style={{ fontFamily: font.family, color: 'hsl(var(--foreground))' }}>
                    {font.language === 'arabic' || font.language === 'both' ? 'مرحباً بالعالم' : 'Hello World'}
                  </p>
                  <p className="text-[8px] opacity-50">{font.family} · {font.category}</p>
                </div>
                {font.family === value && (
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mr-2" style={{ background: 'hsl(var(--primary))' }} />
                )}
              </button>
            ))}
            {fontList.length === 0 && (
              <div className="text-center py-4 text-[10px] opacity-50">لا توجد خطوط</div>
            )}
            <p className="text-[8px] text-center py-1 opacity-40">{fontList.length} خط</p>
          </div>
        </div>
      )}
    </div>
  );
}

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
  const [activeTab, setActiveTab] = useState<'editor' | 'templates'>('editor');

  const filteredTemplates = useMemo(() => {
    let list = TEXT_TEMPLATES_DB;
    if (templateCat !== 'الكل') list = list.filter(t => t.category === templateCat);
    if (templateSearch.trim()) list = list.filter(t =>
      t.name.includes(templateSearch) || t.text.includes(templateSearch) || t.category.includes(templateSearch)
    );
    return list; // NO LIMIT - show all
  }, [templateCat, templateSearch]);

  const templatesByCategory = useMemo(() => {
    if (templateCat !== 'الكل' || templateSearch.trim()) return null;
    const groups: Record<string, TextTemplate[]> = {};
    TEXT_TEMPLATES_DB.forEach(t => {
      if (!groups[t.category]) groups[t.category] = [];
      groups[t.category].push(t);
    });
    return groups;
  }, [templateCat, templateSearch]);

  const [openTemplateCats, setOpenTemplateCats] = useState<Record<string, boolean>>({ 'عنوان': true });
  const toggleTemplateCat = useCallback((cat: string) => {
    setOpenTemplateCats(prev => ({ ...prev, [cat]: !prev[cat] }));
  }, []);

  const addTextClip = (tmpl?: TextTemplate) => {
    let track = project.tracks.find(t => t.type === 'text');
    if (!track) track = project.tracks[0];
    if (!track) return;
    
    loadGoogleFont(fontFamily);
    
    addClip(track.id, {
      type: 'text',
      name: tmpl?.text?.slice(0, 20) || text.slice(0, 20),
      startTime: currentTime,
      duration: 5,
      color: '#d97706',
      text: tmpl?.text || text,
      fontSize: tmpl?.fontSize || fontSize,
      fontColor: tmpl?.fontColor || fontColor,
      fontFamily: tmpl?.fontFamily || fontFamily,
      fontWeight: bold ? '700' : '400',
      textAlign: align,
      x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, opacity: 100,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        {(['editor', 'templates'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className="flex-1 py-2 text-[10px] font-medium transition-colors"
            style={{
              background: activeTab === tab ? 'hsl(var(--primary) / 0.1)' : 'transparent',
              color: activeTab === tab ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              borderBottom: activeTab === tab ? '2px solid hsl(var(--primary))' : '2px solid transparent',
            }}>
            {tab === 'editor' ? '✍️ محرر النص' : `📝 قوالب (${TEXT_TEMPLATES_DB.length})`}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {activeTab === 'editor' ? (
          <div className="p-3 space-y-3">
            {/* Text Input */}
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1 font-medium">محتوى النص</p>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                rows={3}
                className="w-full p-2 rounded-lg text-xs outline-none resize-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))', direction: 'rtl', fontFamily }}
                placeholder="اكتب النص هنا..."
              />
            </div>

            {/* Font Picker */}
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1 font-medium">الخط ({ARABIC_FONTS.filter((f, i, a) => a.findIndex(x => x.family === f.family) === i).length}+ عربي · {ENGLISH_FONTS.filter((f, i, a) => a.findIndex(x => x.family === f.family) === i).length}+ إنجليزي)</p>
              <FontPicker value={fontFamily} onChange={setFontFamily} />
            </div>

            {/* Font Size */}
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1 font-medium">الحجم</p>
              <div className="flex items-center gap-2">
                <input
                  type="range" min={8} max={200} step={2} value={fontSize}
                  onChange={e => setFontSize(Number(e.target.value))}
                  className="flex-1 h-1 accent-purple-500"
                  style={{ accentColor: 'hsl(var(--primary))' }}
                />
                <select value={fontSize} onChange={e => setFontSize(Number(e.target.value))}
                  className="w-16 text-[10px] rounded-lg px-2 py-1 outline-none"
                  style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}>
                  {FONT_SIZES.map(s => <option key={s} value={s}>{s}px</option>)}
                </select>
              </div>
            </div>

            {/* Style Buttons */}
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1 font-medium">الأسلوب والمحاذاة</p>
              <div className="flex items-center gap-1">
                {[
                  { icon: <Bold size={11} />, active: bold, toggle: () => setBold(!bold), title: 'عريض' },
                  { icon: <Italic size={11} />, active: italic, toggle: () => setItalic(!italic), title: 'مائل' },
                  { icon: <Underline size={11} />, active: underline, toggle: () => setUnderline(!underline), title: 'خط تحت' },
                ].map((btn, i) => (
                  <button key={i} onClick={btn.toggle} title={btn.title}
                    className="w-7 h-7 rounded flex items-center justify-center transition-all"
                    style={btn.active ? { background: 'hsl(var(--primary))', color: 'white' } : { background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                    {btn.icon}
                  </button>
                ))}
                <div className="w-px h-5 mx-1" style={{ background: 'hsl(var(--border))' }} />
                {[
                  { icon: <AlignRight size={11} />, val: 'right' as const },
                  { icon: <AlignCenter size={11} />, val: 'center' as const },
                  { icon: <AlignLeft size={11} />, val: 'left' as const },
                ].map(btn => (
                  <button key={btn.val} onClick={() => setAlign(btn.val)}
                    className="w-7 h-7 rounded flex items-center justify-center transition-all"
                    style={align === btn.val ? { background: 'hsl(var(--primary))', color: 'white' } : { background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                    {btn.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1 font-medium">لون النص</p>
              <div className="flex items-center gap-2">
                <input type="color" value={fontColor} onChange={e => setFontColor(e.target.value)}
                  className="w-8 h-7 rounded cursor-pointer border-0"
                  style={{ background: 'transparent' }} />
                <span className="text-[10px] font-mono">{fontColor}</span>
                <div className="flex gap-1 flex-wrap flex-1">
                  {['#ffffff', '#000000', '#ffdd00', '#ff4444', '#44ff88', '#4488ff', '#ff44ff', '#ff8844'].map(c => (
                    <button key={c} onClick={() => setFontColor(c)}
                      className="w-5 h-5 rounded-full border-2 transition-all hover:scale-110"
                      style={{ background: c, borderColor: fontColor === c ? 'white' : 'transparent' }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="rounded-lg p-3 overflow-hidden" style={{ background: 'hsl(var(--secondary) / 0.5)', border: '1px solid hsl(var(--border))' }}>
              <p className="text-[8px] opacity-50 mb-1">معاينة</p>
              <p
                className="text-center truncate"
                style={{
                  fontFamily,
                  fontSize: Math.min(fontSize, 32) + 'px',
                  color: fontColor,
                  fontWeight: bold ? '700' : '400',
                  fontStyle: italic ? 'italic' : 'normal',
                  textDecoration: underline ? 'underline' : 'none',
                  textAlign: align,
                  direction: 'rtl',
                  lineHeight: 1.4,
                }}
              >
                {text || 'نص جديد'}
              </p>
            </div>

            {/* Add Button */}
            <button
              onClick={() => addTextClip()}
              className="w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.98]"
              style={{ background: 'hsl(var(--primary))', color: 'white', boxShadow: '0 0 16px hsl(var(--primary) / 0.4)' }}
            >
              <Plus size={13} />
              إضافة للخط الزمني
            </button>
          </div>
        ) : (
          /* Templates tab */
          <div className="p-3">
            {/* Template Search */}
            <div className="relative mb-2">
              <Search size={10} className="absolute right-2 top-1/2 -translate-y-1/2 opacity-50" />
              <input value={templateSearch} onChange={e => setTemplateSearch(e.target.value)}
                placeholder="ابحث في القوالب..."
                className="w-full pr-6 pl-2 py-1.5 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }} />
            </div>

            {/* Category Filter */}
            <div className="flex gap-1 overflow-x-auto mb-3 pb-1">
              {['الكل', ...TEXT_TEMPLATE_CATEGORIES].map(cat => (
                <button key={cat} onClick={() => setTemplateCat(cat)}
                  className="shrink-0 px-2 py-0.5 rounded-full text-[9px] whitespace-nowrap transition-all"
                  style={{ background: templateCat === cat ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: templateCat === cat ? 'white' : 'hsl(var(--muted-foreground))' }}>
                  {cat}
                </button>
              ))}
            </div>

            {/* Templates: accordion when "الكل", flat grid when filtered */}
            {templatesByCategory ? (
              /* ── Accordion mode ── */
              <div className="space-y-0.5">
                {/* Trending quick section */}
                {(() => {
                  const trending = TEXT_TEMPLATES_DB.filter(t => t.isTrending);
                  const isOpen = openTemplateCats['🔥 الأكثر تداولاً'];
                  return (
                    <div className="mb-1">
                      <button onClick={() => toggleTemplateCat('🔥 الأكثر تداولاً')}
                        className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-semibold transition-all"
                        style={{ background: isOpen ? '#f43f5e18' : 'hsl(var(--secondary))', color: isOpen ? '#f43f5e' : 'hsl(var(--foreground))', border: isOpen ? '1px solid #f43f5e30' : '1px solid transparent' }}>
                        <span style={{ display: 'inline-flex', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                          <ChevronRight size={11} />
                        </span>
                        <span className="flex-1 text-right">🔥 الأكثر تداولاً</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: isOpen ? '#f43f5e30' : 'hsl(var(--muted))', color: isOpen ? '#f43f5e' : 'hsl(var(--muted-foreground))' }}>{trending.length}</span>
                      </button>
                      {isOpen && (
                        <div className="grid grid-cols-2 gap-1.5 pt-1.5 pb-2 px-1">
                          {trending.map(t => (
                            <div key={t.id} className="group relative rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02]"
                              style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
                              <div className="h-8 rounded overflow-hidden flex items-center justify-center mb-1.5" style={{ background: t.background || 'hsl(var(--muted))' }}>
                                <span style={{ color: t.fontColor, fontSize: Math.min(t.fontSize * 0.28, 13) + 'px', fontWeight: t.fontWeight, fontFamily: t.fontFamily, textShadow: t.textShadow }}>{t.text.slice(0, 20)}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[9px] truncate flex-1" style={{ color: 'hsl(var(--muted-foreground))' }}>{t.name}</span>
                                <button onClick={() => addTextClip(t)} className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all flex-shrink-0 ml-1" style={{ background: 'hsl(var(--primary))', color: 'white' }}>
                                  <Plus size={9} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}
                {/* Per-category accordion */}
                {Object.entries(templatesByCategory).map(([cat, items]) => {
                  const isOpen = openTemplateCats[cat];
                  return (
                    <div key={cat} className="mb-0.5">
                      <button onClick={() => toggleTemplateCat(cat)}
                        className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-semibold transition-all"
                        style={{ background: isOpen ? 'hsl(var(--primary) / 0.1)' : 'hsl(var(--secondary))', color: isOpen ? 'hsl(var(--primary))' : 'hsl(var(--foreground))', border: isOpen ? '1px solid hsl(var(--primary) / 0.3)' : '1px solid transparent' }}>
                        <span style={{ display: 'inline-flex', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                          <ChevronRight size={11} />
                        </span>
                        <span className="flex-1 text-right">{cat}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: isOpen ? 'hsl(var(--primary) / 0.2)' : 'hsl(var(--muted))', color: isOpen ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}>{items.length}</span>
                      </button>
                      {isOpen && (
                        <div className="grid grid-cols-2 gap-1.5 pt-1.5 pb-2 px-1">
                          {items.map(t => (
                            <div key={t.id} className="group relative rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02]"
                              style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
                              {t.isTrending && <div className="absolute top-1 right-1"><Flame size={8} style={{ color: '#f43f5e' }} /></div>}
                              {t.isNew && <div className="absolute top-1 left-1 px-1 rounded text-[6px] font-bold" style={{ background: '#22c55e', color: '#fff' }}>جديد</div>}
                              <div className="h-8 rounded overflow-hidden flex items-center justify-center mb-1.5" style={{ background: t.background || 'hsl(var(--muted))' }}>
                                <span style={{ color: t.fontColor, fontSize: Math.min(t.fontSize * 0.28, 13) + 'px', fontWeight: t.fontWeight, fontFamily: t.fontFamily, textShadow: t.textShadow, letterSpacing: t.letterSpacing }}>{t.text.slice(0, 20)}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[9px] truncate flex-1" style={{ color: 'hsl(var(--muted-foreground))' }}>{t.name}</span>
                                <button onClick={() => addTextClip(t)} className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all flex-shrink-0 ml-1" style={{ background: 'hsl(var(--primary))', color: 'white' }}>
                                  <Plus size={9} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* ── Flat grid for filtered view ── */
              <>
                <div className="grid grid-cols-2 gap-2">
                  {filteredTemplates.map(t => (
                    <div key={t.id} className="group relative rounded-lg p-2 cursor-pointer transition-all hover:scale-[1.02]"
                      style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
                      {t.isTrending && <div className="absolute top-1 right-1"><Flame size={8} style={{ color: '#f43f5e' }} /></div>}
                      {t.isNew && <div className="absolute top-1 left-1 px-1 rounded text-[6px] font-bold" style={{ background: '#22c55e', color: '#fff' }}>جديد</div>}
                      <div className="h-8 rounded overflow-hidden flex items-center justify-center mb-1.5" style={{ background: t.background || 'hsl(var(--muted))' }}>
                        <span style={{ color: t.fontColor, fontSize: Math.min(t.fontSize * 0.28, 13) + 'px', fontWeight: t.fontWeight, fontFamily: t.fontFamily, textShadow: t.textShadow, letterSpacing: t.letterSpacing }}>{t.text.slice(0, 20)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] truncate flex-1" style={{ color: 'hsl(var(--muted-foreground))' }}>{t.name}</span>
                        <button onClick={() => addTextClip(t)} className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all flex-shrink-0 ml-1" style={{ background: 'hsl(var(--primary))', color: 'white' }}>
                          <Plus size={9} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {filteredTemplates.length === 0 && (
                  <div className="flex items-center justify-center h-16 text-xs opacity-50">لا توجد قوالب</div>
                )}
              </>
            )}
            <p className="text-[9px] text-center mt-2 opacity-40">{filteredTemplates.length} قالب من {TEXT_TEMPLATES_DB.length}</p>
          </div>
        )}
      </div>
    </div>
  );
}
