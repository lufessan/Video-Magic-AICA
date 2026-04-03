import { useState, useMemo, useCallback } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { EFFECTS_DB, EFFECT_CATEGORIES_LIST, EffectItem } from '../../data/effectsDatabase';
import { TRANSITIONS_DB, TRANSITION_CATEGORIES_LIST, TransitionItem } from '../../data/transitionsDatabase';
import { FILTERS_DB, FILTER_CATEGORIES_LIST, FilterItem } from '../../data/filtersDatabase';
import { Search, Sparkles, ArrowRight, Sliders, ChevronDown, ChevronRight, Flame, Star, Plus } from 'lucide-react';

type TabType = 'effects' | 'transitions' | 'filters';

// ─── Thumb components ─────────────────────────────────────
function EffectThumb({ item, isApplied }: { item: EffectItem | FilterItem; isApplied: boolean }) {
  return (
    <div
      className="w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-1 relative overflow-hidden transition-all"
      style={{
        background: item.thumbGradient,
        boxShadow: isApplied ? `0 0 10px ${item.color}80` : undefined,
      }}
    >
      <span className="text-2xl leading-none select-none">{item.icon}</span>
      {(item as EffectItem).isTrending && (
        <div className="absolute top-0.5 right-0.5 text-[7px] font-bold px-1 rounded-sm" style={{ background: '#f43f5e', color: '#fff' }}>🔥</div>
      )}
      {(item as EffectItem).isNew && (
        <div className="absolute top-0.5 left-0.5 text-[7px] font-bold px-1 rounded-sm" style={{ background: '#22c55e', color: '#fff' }}>جديد</div>
      )}
      {isApplied && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg" style={{ background: `${item.color}30`, border: `2px solid ${item.color}` }}>
          <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: item.color }}>
            <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      )}
    </div>
  );
}

function TransitionThumb({ item, isApplied }: { item: TransitionItem; isApplied: boolean }) {
  return (
    <div
      className="w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-1 relative overflow-hidden"
      style={{
        background: item.thumbGradient,
        boxShadow: isApplied ? `0 0 10px ${item.color}80` : undefined,
        border: isApplied ? `2px solid ${item.color}` : '2px solid transparent',
      }}
    >
      <div className="flex items-center gap-1">
        <div className="w-4 h-4 rounded-sm opacity-90" style={{ background: item.color }} />
        <ArrowRight size={8} style={{ color: item.color }} />
        <div className="w-4 h-4 rounded-sm opacity-50" style={{ background: item.color }} />
      </div>
      <span className="text-[7px] font-mono" style={{ color: `${item.color}cc` }}>
        {item.duration > 0 ? `${item.duration}s` : 'فوري'}
      </span>
      {item.source && (
        <div className="absolute top-0.5 right-0.5 text-[6px] font-bold px-1 rounded-sm" style={{ background: '#1a1a2e', color: item.color, border: `1px solid ${item.color}40` }}>
          {item.source === 'CapCut' ? 'CC' : item.source === 'Premiere' ? 'Pr' : item.source === 'After Effects' ? 'Ae' : item.source === 'DaVinci' ? 'Dv' : item.source === 'Final Cut' ? 'FC' : ''}
        </div>
      )}
      {item.isTrending && (
        <div className="absolute top-0.5 left-0.5 text-[6px] font-bold px-0.5 rounded-sm" style={{ background: '#f43f5e', color: '#fff' }}>🔥</div>
      )}
      {item.isNew && (
        <div className="absolute bottom-0.5 right-0.5 text-[6px] font-bold px-0.5 rounded-sm" style={{ background: '#22c55e', color: '#fff' }}>✨</div>
      )}
    </div>
  );
}

// ─── Category section (accordion folder) ──────────────────
interface CategorySectionProps<T> {
  category: string;
  items: T[];
  defaultOpen?: boolean;
  renderItem: (item: T) => React.ReactNode;
  color?: string;
}

function CategorySection<T>({ category, items, defaultOpen = false, renderItem, color }: CategorySectionProps<T>) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mb-1">
      {/* Folder header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-[10px] font-semibold transition-all hover:opacity-80"
        style={{
          background: open ? `${color || '#6366f1'}18` : 'hsl(var(--secondary))',
          color: open ? (color || 'hsl(var(--primary))') : 'hsl(var(--foreground))',
          border: open ? `1px solid ${color || 'hsl(var(--primary))'}30` : '1px solid transparent',
        }}
      >
        <span className="transition-transform" style={{ display: 'inline-flex', transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}>
          <ChevronRight size={11} />
        </span>
        <span className="flex-1 text-right">{category}</span>
        <span
          className="text-[9px] px-1.5 py-0.5 rounded-full"
          style={{
            background: open ? (color || '#6366f1') + '30' : 'hsl(var(--muted))',
            color: open ? (color || '#6366f1') : 'hsl(var(--muted-foreground))',
          }}
        >
          {items.length}
        </span>
      </button>

      {/* Items grid */}
      {open && (
        <div className="grid grid-cols-3 gap-1.5 pt-1.5 pb-2 px-1">
          {items.map((item, i) => (
            <div key={i}>{renderItem(item)}</div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Panel ─────────────────────────────────────────
export default function EffectsPanel() {
  const { selectedClipId, updateClip, addClip, addTrack, project, currentTime } = useEditorStore();
  const [activeTab, setActiveTab] = useState<TabType>('effects');
  const [search, setSearch] = useState('');
  const [effectCat, setEffectCat] = useState('الكل');
  const [transitionCat, setTransitionCat] = useState('الكل');
  const [filterCat, setFilterCat] = useState('الكل');
  const [appliedId, setAppliedId] = useState<string | null>(null);

  // ── Filtered data (NO LIMIT) ──────────────────────────
  const filteredEffects = useMemo(() => {
    let list = EFFECTS_DB;
    if (effectCat !== 'الكل') list = list.filter(e => e.category === effectCat);
    if (search) list = list.filter(e =>
      e.name.includes(search) || e.description.includes(search) || e.category.includes(search)
    );
    return list;
  }, [effectCat, search]);

  const filteredTransitions = useMemo(() => {
    let list = TRANSITIONS_DB;
    if (transitionCat !== 'الكل') list = list.filter(t => t.category === transitionCat);
    if (search) list = list.filter(t =>
      t.name.includes(search) || t.description.includes(search) || t.category.includes(search)
    );
    return list;
  }, [transitionCat, search]);

  const filteredFilters = useMemo(() => {
    let list = FILTERS_DB;
    if (filterCat !== 'الكل') list = list.filter(f => f.category === filterCat);
    if (search) list = list.filter(f =>
      f.name.includes(search) || f.description.includes(search) || f.category.includes(search)
    );
    return list;
  }, [filterCat, search]);

  // ── Grouped by category for accordion view ────────────
  const effectsByCategory = useMemo(() => {
    const groups: Record<string, EffectItem[]> = {};
    filteredEffects.forEach(e => {
      if (!groups[e.category]) groups[e.category] = [];
      groups[e.category].push(e);
    });
    return groups;
  }, [filteredEffects]);

  const transitionsByCategory = useMemo(() => {
    const groups: Record<string, TransitionItem[]> = {};
    filteredTransitions.forEach(t => {
      if (!groups[t.category]) groups[t.category] = [];
      groups[t.category].push(t);
    });
    return groups;
  }, [filteredTransitions]);

  const filtersByCategory = useMemo(() => {
    const groups: Record<string, FilterItem[]> = {};
    filteredFilters.forEach(f => {
      if (!groups[f.category]) groups[f.category] = [];
      groups[f.category].push(f);
    });
    return groups;
  }, [filteredFilters]);

  // ── Add to Timeline (always adds new clip) ────────────
  const getOrCreateTrack = useCallback(() => {
    if (project.tracks.length > 0) return project.tracks[0].id;
    addTrack('video');
    return useEditorStore.getState().project.tracks[0]?.id || null;
  }, [project.tracks, addTrack]);

  const addEffectToTimeline = useCallback((effect: EffectItem) => {
    const trackId = getOrCreateTrack();
    if (!trackId) return;
    addClip(trackId, { type: 'effect', name: effect.name, startTime: currentTime, duration: 3, color: effect.color, filters: [effect.cssFilter || ''] });
    setAppliedId(effect.id);
  }, [getOrCreateTrack, addClip, currentTime]);

  const addTransitionToTimeline = useCallback((t: TransitionItem) => {
    const trackId = getOrCreateTrack();
    if (!trackId) return;
    addClip(trackId, { type: 'effect', name: t.name, startTime: currentTime, duration: t.duration || 1, color: t.color, filters: [] });
    setAppliedId(t.id);
  }, [getOrCreateTrack, addClip, currentTime]);

  const addFilterToTimeline = useCallback((f: FilterItem) => {
    const trackId = getOrCreateTrack();
    if (!trackId) return;
    addClip(trackId, { type: 'effect', name: f.name, startTime: currentTime, duration: 3, color: f.color, filters: [f.cssFilter] });
    setAppliedId(f.id);
  }, [getOrCreateTrack, addClip, currentTime]);

  // ── Apply handlers ────────────────────────────────────
  const applyEffect = useCallback((effect: EffectItem) => {
    setAppliedId(effect.id);
    if (selectedClipId) {
      updateClip(selectedClipId, { filters: [effect.cssFilter || effect.id] });
    } else {
      addEffectToTimeline(effect);
    }
  }, [selectedClipId, updateClip, addEffectToTimeline]);

  const applyTransition = useCallback((t: TransitionItem) => {
    setAppliedId(t.id);
    if (selectedClipId) updateClip(selectedClipId, { transition: t.id });
    else addTransitionToTimeline(t);
  }, [selectedClipId, updateClip, addTransitionToTimeline]);

  const applyFilter = useCallback((f: FilterItem) => {
    setAppliedId(f.id);
    if (selectedClipId) updateClip(selectedClipId, { filters: [f.cssFilter] });
    else addFilterToTimeline(f);
  }, [selectedClipId, updateClip, addFilterToTimeline]);

  // ── Category pills ────────────────────────────────────
  const cats = activeTab === 'effects'
    ? ['الكل', ...EFFECT_CATEGORIES_LIST]
    : activeTab === 'transitions'
    ? ['الكل', ...TRANSITION_CATEGORIES_LIST]
    : ['الكل', ...FILTER_CATEGORIES_LIST];

  const activeCat = activeTab === 'effects' ? effectCat : activeTab === 'transitions' ? transitionCat : filterCat;
  const setActiveCat = activeTab === 'effects' ? setEffectCat : activeTab === 'transitions' ? setTransitionCat : setFilterCat;

  const totalCount = activeTab === 'effects' ? filteredEffects.length
    : activeTab === 'transitions' ? filteredTransitions.length
    : filteredFilters.length;

  const isSearchOrCat = search.trim() !== '' || activeCat !== 'الكل';

  // ── Category colors ───────────────────────────────────
  const catColors: Record<string, string> = {
    'CapCut': '#ff006e', 'بريمير': '#9999ff', 'آفتر إفكت': '#00d4ff', 'DaVinci': '#ff9900',
    'تلاشي': '#6b7280', 'انزلاق': '#3b82f6', 'تكبير': '#f59e0b', 'دوران': '#a855f7',
    'ثلاثي الأبعاد': '#06b6d4', 'جلتش': '#f43f5e', 'ضوئي': '#fbbf24', 'سائل': '#38bdf8',
    'طبيعي': '#22c55e', 'هندسي': '#8b5cf6', 'إبداعي': '#f97316', 'كوني': '#818cf8',
    'سينمائي': '#9ca3af', 'موسيقي': '#ec4899', 'سوشيال ميديا': '#06b6d4', 'كلاسيكي': '#a16207',
    'بصري': '#6366f1', 'حركي': '#f97316', 'لوني': '#eab308', 'نيون': '#22d3ee',
    'سينمائي ': '#94a3b8', 'رقمي': '#4ade80', 'أساسي': '#9ca3af', 'درامي': '#ef4444',
    'ألوان': '#f472b6',
  };

  // ── Render item buttons with "+" overlay ─────────────
  const renderEffectBtn = (effect: EffectItem) => (
    <div key={effect.id} className="relative group">
      <button
        onClick={() => applyEffect(effect)}
        title={effect.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full"
      >
        <EffectThumb item={effect} isApplied={appliedId === effect.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === effect.id ? effect.color : 'hsl(var(--foreground))' }}>
          {effect.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addEffectToTimeline(effect); }}
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: 'hsl(var(--primary))', color: 'white' }}
        title="أضف إلى التايم لاين"
      >
        <Plus size={9} />
      </button>
    </div>
  );

  const renderTransitionBtn = (t: TransitionItem) => (
    <div key={t.id} className="relative group">
      <button
        onClick={() => applyTransition(t)}
        title={t.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full"
      >
        <TransitionThumb item={t} isApplied={appliedId === t.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === t.id ? t.color : 'hsl(var(--foreground))' }}>
          {t.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addTransitionToTimeline(t); }}
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: '#f43f5e', color: 'white' }}
        title="أضف إلى التايم لاين"
      >
        <Plus size={9} />
      </button>
    </div>
  );

  const renderFilterBtn = (f: FilterItem) => (
    <div key={f.id} className="relative group">
      <button
        onClick={() => applyFilter(f)}
        title={f.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full"
      >
        <EffectThumb item={f as unknown as EffectItem} isApplied={appliedId === f.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === f.id ? f.color : 'hsl(var(--foreground))' }}>
          {f.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addFilterToTimeline(f); }}
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: '#059669', color: 'white' }}
        title="أضف إلى التايم لاين"
      >
        <Plus size={9} />
      </button>
    </div>
  );

  const tabs = [
    { id: 'effects' as TabType, label: 'تأثيرات', icon: <Sparkles size={11} />, count: EFFECTS_DB.length },
    { id: 'transitions' as TabType, label: 'انتقالات', icon: <ArrowRight size={11} />, count: TRANSITIONS_DB.length },
    { id: 'filters' as TabType, label: 'فلاتر', icon: <Sliders size={11} />, count: FILTERS_DB.length },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden" dir="rtl">
      {/* Tabs */}
      <div className="flex border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearch(''); }}
            className="flex-1 py-2 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-all"
            style={{
              color: activeTab === tab.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              borderBottom: activeTab === tab.id ? '2px solid hsl(var(--primary))' : '2px solid transparent',
              background: activeTab === tab.id ? 'hsl(var(--primary) / 0.05)' : 'transparent',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span className="text-[8px] opacity-60">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2 pt-2 shrink-0">
        <div className="relative">
          <Search size={11} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: 'hsl(var(--muted-foreground))' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="ابحث في الكل..."
            className="w-full pr-7 pl-2 py-1.5 text-[11px] rounded-lg outline-none"
            style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute left-2 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 text-[10px]">✕</button>
          )}
        </div>
      </div>

      {/* Category filter pills */}
      <div className="px-2 pt-1.5 pb-1 overflow-x-auto flex gap-1 scrollbar-thin shrink-0">
        {cats.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className="px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap flex items-center gap-1 transition-all shrink-0"
            style={{
              background: activeCat === cat ? (catColors[cat] || 'hsl(var(--primary))') : 'hsl(var(--secondary))',
              color: activeCat === cat ? '#fff' : 'hsl(var(--secondary-foreground))',
            }}
          >
            {cat === 'CapCut' && '🔥'}
            {cat === 'بريمير' && '🎬'}
            {cat === 'آفتر إفكت' && '✨'}
            {cat}
          </button>
        ))}
      </div>

      {/* Hint */}
      {!selectedClipId && (
        <div className="mx-2 mb-1 px-2 py-1 rounded text-[10px] text-center shrink-0"
          style={{ background: 'hsl(var(--muted) / 0.5)', color: 'hsl(var(--muted-foreground))' }}>
          حدد مقطعاً أو سيُضاف كطبقة جديدة
        </div>
      )}

      {/* Items — accordion OR flat search results */}
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {/* ── SEARCH or specific category: flat grid ── */}
        {isSearchOrCat ? (
          <>
            {totalCount === 0 ? (
              <div className="flex items-center justify-center h-24 text-[hsl(var(--muted-foreground))] text-xs">
                لا توجد نتائج{search ? ` لـ "${search}"` : ''}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {activeTab === 'effects' && filteredEffects.map(e => renderEffectBtn(e))}
                {activeTab === 'transitions' && filteredTransitions.map(t => renderTransitionBtn(t))}
                {activeTab === 'filters' && filteredFilters.map(f => renderFilterBtn(f))}
              </div>
            )}
          </>
        ) : (
          /* ── ALL: accordion by category ── */
          <div className="pt-1 space-y-0.5">
            {/* Trending section */}
            {activeTab === 'transitions' && (
              <CategorySection
                category="🔥 الأكثر تداولاً"
                items={TRANSITIONS_DB.filter(t => t.isTrending)}
                defaultOpen={true}
                color="#f43f5e"
                renderItem={renderTransitionBtn}
              />
            )}
            {activeTab === 'effects' && (
              <CategorySection
                category="🔥 الأكثر تداولاً"
                items={EFFECTS_DB.filter(e => e.isTrending)}
                defaultOpen={true}
                color="#f43f5e"
                renderItem={renderEffectBtn}
              />
            )}

            {/* ⭐ New items */}
            {activeTab === 'transitions' && TRANSITIONS_DB.filter(t => t.isNew).length > 0 && (
              <CategorySection
                category="✨ جديد"
                items={TRANSITIONS_DB.filter(t => t.isNew)}
                defaultOpen={false}
                color="#22c55e"
                renderItem={renderTransitionBtn}
              />
            )}

            {/* Category folders */}
            {activeTab === 'effects' && Object.entries(effectsByCategory).map(([cat, items]) => (
              <CategorySection
                key={cat}
                category={cat}
                items={items}
                defaultOpen={false}
                color={catColors[cat]}
                renderItem={renderEffectBtn}
              />
            ))}
            {activeTab === 'transitions' && Object.entries(transitionsByCategory).map(([cat, items]) => (
              <CategorySection
                key={cat}
                category={cat}
                items={items}
                defaultOpen={false}
                color={catColors[cat]}
                renderItem={renderTransitionBtn}
              />
            ))}
            {activeTab === 'filters' && Object.entries(filtersByCategory).map(([cat, items]) => (
              <CategorySection
                key={cat}
                category={cat}
                items={items}
                defaultOpen={cat === 'أساسي'}
                color={catColors[cat]}
                renderItem={renderFilterBtn}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-1.5 border-t text-center shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <span className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {isSearchOrCat ? `${totalCount} نتيجة` : `${EFFECTS_DB.length + TRANSITIONS_DB.length + FILTERS_DB.length} تأثير في ${tabs.length} مجموعات`}
          {activeTab === 'transitions' && ` · CapCut · Premiere · AE · DaVinci`}
        </span>
      </div>
    </div>
  );
}
