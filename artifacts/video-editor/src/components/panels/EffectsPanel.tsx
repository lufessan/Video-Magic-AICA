import { useState, useMemo, useCallback, useEffect } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { EFFECTS_DB, EFFECT_CATEGORIES_LIST, EffectItem } from '../../data/effectsDatabase';
import { TRANSITIONS_DB, TRANSITION_CATEGORIES_LIST, TransitionItem } from '../../data/transitionsDatabase';
import { FILTERS_DB, FILTER_CATEGORIES_LIST, FilterItem } from '../../data/filtersDatabase';
import { Search, Sparkles, ArrowRight, Sliders, ChevronRight, Plus, BookMarked, Trash2, CheckCircle } from 'lucide-react';

type TabType = 'effects' | 'transitions' | 'filters' | 'local';

// ── App source logos ──────────────────────────────────────────
function AppSourceLogo({ source }: { source: string }) {
  if (source === 'CapCut') return (
    <div title="CapCut" style={{ width: 14, height: 14, borderRadius: 3, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg viewBox="0 0 20 20" width="10" height="10" fill="none">
        <circle cx="10" cy="10" r="9" stroke="#fff" strokeWidth="2" />
        <path d="M10 5v5l3 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
  if (source === 'Premiere') return (
    <div title="Adobe Premiere Pro" style={{ width: 14, height: 14, borderRadius: 3, background: '#00005b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontSize: 7, fontWeight: 900, color: '#9999ff', fontFamily: 'serif', letterSpacing: -0.5 }}>Pr</span>
    </div>
  );
  if (source === 'After Effects') return (
    <div title="Adobe After Effects" style={{ width: 14, height: 14, borderRadius: 3, background: '#00005b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontSize: 7, fontWeight: 900, color: '#9999ff', fontFamily: 'serif', letterSpacing: -0.5 }}>Ae</span>
    </div>
  );
  if (source === 'DaVinci') return (
    <div title="DaVinci Resolve" style={{ width: 14, height: 14, borderRadius: 3, background: '#1a0000', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg viewBox="0 0 20 20" width="10" height="10" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#ff9900" strokeWidth="2" />
        <circle cx="10" cy="10" r="3" fill="#ff9900" />
      </svg>
    </div>
  );
  if (source === 'Final Cut') return (
    <div title="Final Cut Pro" style={{ width: 14, height: 14, borderRadius: 3, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg viewBox="0 0 20 20" width="10" height="10" fill="none">
        <path d="M10 3 L17 7 L17 13 L10 17 L3 13 L3 7 Z" stroke="#22c55e" strokeWidth="2" fill="none" />
        <path d="M10 7 L13 9 L10 11" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
  return null;
}

// ─── Saved item type ───────────────────────────────────────────
interface SavedItem {
  id: string;
  type: 'effect' | 'transition' | 'filter';
  name: string;
  color: string;
  thumbGradient: string;
  icon: string;
  cssFilter?: string;
  source?: string;
  duration?: number;
  savedAt: number;
}

// ─── useLocalCollection hook ───────────────────────────────────
function useLocalCollection() {
  const [items, setItems] = useState<SavedItem[]>(() => {
    try { return JSON.parse(localStorage.getItem('ve_local_collection') || '[]'); }
    catch { return []; }
  });

  const save = useCallback((item: SavedItem) => {
    setItems(prev => {
      if (prev.some(i => i.id === item.id)) return prev;
      const next = [item, ...prev];
      localStorage.setItem('ve_local_collection', JSON.stringify(next));
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.id !== id);
      localStorage.setItem('ve_local_collection', JSON.stringify(next));
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem('ve_local_collection');
    setItems([]);
  }, []);

  return { items, save, remove, clear };
}

// ─── Thumb components ──────────────────────────────────────────
function EffectThumb({ item, isApplied }: { item: EffectItem | FilterItem | SavedItem; isApplied: boolean }) {
  const thumb = (item as EffectItem).thumbGradient;
  const color = item.color;
  return (
    <div
      className="w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-1 relative overflow-hidden transition-all"
      style={{
        background: thumb,
        boxShadow: isApplied ? `0 0 10px ${color}80` : undefined,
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
        <div className="absolute inset-0 flex items-center justify-center rounded-lg" style={{ background: `${color}30`, border: `2px solid ${color}` }}>
          <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: color }}>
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

      {/* Real app logo */}
      {item.source && (
        <div className="absolute top-1 right-1">
          <AppSourceLogo source={item.source} />
        </div>
      )}

      {item.isTrending && (
        <div className="absolute bottom-0.5 right-0.5 text-[6px] font-bold px-0.5 rounded-sm" style={{ background: '#f43f5e', color: '#fff' }}>🔥</div>
      )}
      {item.isNew && (
        <div className="absolute bottom-0.5 left-0.5 text-[6px] font-bold px-0.5 rounded-sm" style={{ background: '#22c55e', color: '#fff' }}>✨</div>
      )}
    </div>
  );
}

// ─── Category section (accordion folder) ──────────────────────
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
          style={{ background: open ? `${color || '#6366f1'}30` : 'hsl(var(--muted))', color: open ? (color || 'hsl(var(--primary))') : 'hsl(var(--muted-foreground))' }}
        >
          {items.length}
        </span>
      </button>

      {open && (
        <div className="grid grid-cols-3 gap-1.5 pt-1 px-0.5 pb-1">
          {items.map(item => renderItem(item))}
        </div>
      )}
    </div>
  );
}

// ─── Toast notification ─────────────────────────────────────────
function Toast({ msg, visible }: { msg: string; visible: boolean }) {
  return (
    <div
      className="fixed bottom-20 left-1/2 z-[999] px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all duration-300 pointer-events-none"
      style={{
        transform: `translateX(-50%) translateY(${visible ? 0 : 16}px)`,
        opacity: visible ? 1 : 0,
        background: 'hsl(var(--primary))',
        color: '#fff',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      }}
    >
      <CheckCircle size={12} />
      {msg}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────
export default function EffectsPanel() {
  const {
    selectedClipId, updateClip, addClip, addTrack,
    project, currentTime, setSelectedClip,
  } = useEditorStore();

  const [activeTab, setActiveTab] = useState<TabType>('transitions');
  const [search, setSearch] = useState('');
  const [effectCat, setEffectCat] = useState('الكل');
  const [transitionCat, setTransitionCat] = useState('الكل');
  const [filterCat, setFilterCat] = useState('الكل');
  const [appliedId, setAppliedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const { items: localItems, save: saveLocal, remove: removeLocal, clear: clearLocal } = useLocalCollection();

  // ── Toast helper ─────────────────────────────────────────────
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  }, []);

  // ── Filtering ────────────────────────────────────────────────
  const filteredEffects = useMemo(() => {
    let arr = EFFECTS_DB;
    if (effectCat !== 'الكل') arr = arr.filter(e => e.category === effectCat);
    if (search) arr = arr.filter(e => e.name.includes(search) || e.description?.includes(search) || e.category.includes(search));
    return arr;
  }, [search, effectCat]);

  const filteredTransitions = useMemo(() => {
    let arr = TRANSITIONS_DB;
    if (transitionCat !== 'الكل') arr = arr.filter(t => t.category === transitionCat);
    if (search) arr = arr.filter(t => t.name.includes(search) || t.description?.includes(search) || t.category.includes(search) || t.source?.includes(search));
    return arr;
  }, [search, transitionCat]);

  const filteredFilters = useMemo(() => {
    let arr = FILTERS_DB;
    if (filterCat !== 'الكل') arr = arr.filter(f => f.category === filterCat);
    if (search) arr = arr.filter(f => f.name.includes(search) || f.description?.includes(search) || f.category.includes(search));
    return arr;
  }, [search, filterCat]);

  // ── Group by category ─────────────────────────────────────────
  const effectsByCategory = useMemo(() => {
    const groups: Record<string, EffectItem[]> = {};
    EFFECTS_DB.forEach(e => { (groups[e.category] = groups[e.category] || []).push(e); });
    return groups;
  }, []);

  const transitionsByCategory = useMemo(() => {
    const groups: Record<string, TransitionItem[]> = {};
    TRANSITIONS_DB.forEach(t => { (groups[t.category] = groups[t.category] || []).push(t); });
    return groups;
  }, []);

  const filtersByCategory = useMemo(() => {
    const groups: Record<string, FilterItem[]> = {};
    FILTERS_DB.forEach(f => { (groups[f.category] = groups[f.category] || []).push(f); });
    return groups;
  }, []);

  // ── Get or create EFFECT track ────────────────────────────────
  const getEffectTrack = useCallback(() => {
    const existing = project.tracks.find(t => t.type === 'effect');
    if (existing) return existing.id;
    addTrack('effect');
    return useEditorStore.getState().project.tracks.find(t => t.type === 'effect')?.id || null;
  }, [project.tracks, addTrack]);

  // ── Find the best clip target for a transition (clip at/before currentTime on video/image track) ─
  const findTransitionTargetClip = useCallback(() => {
    // If a clip is selected, use it
    if (selectedClipId) {
      const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
      if (clip) return clip;
    }
    // Otherwise find the clip whose end is closest to (or past) currentTime on a video/image track
    let bestClip = null;
    let bestDiff = Infinity;
    for (const track of project.tracks) {
      if (track.type !== 'video' && track.type !== 'image') continue;
      for (const clip of track.clips) {
        const clipEnd = clip.startTime + clip.duration;
        // We want the clip whose end is nearest to currentTime from the left
        const diff = Math.abs(clipEnd - currentTime);
        if (diff < bestDiff) { bestDiff = diff; bestClip = clip; }
      }
    }
    return bestClip;
  }, [selectedClipId, project.tracks, currentTime]);

  // ── TRANSITIONS: apply as transitionOut on clip ─────────────
  const addTransitionToTimeline = useCallback((t: TransitionItem) => {
    const targetClip = findTransitionTargetClip();
    if (!targetClip) {
      showToast('أضف مقطع فيديو أولاً ثم اختر نقطة القطع');
      return;
    }
    updateClip(targetClip.id, {
      transitionOut: {
        id: t.id,
        name: t.name,
        duration: t.duration > 0 ? t.duration : 1,
        color: t.color,
        icon: t.icon,
        source: t.source,
      },
    } as Parameters<typeof updateClip>[1]);
    setAppliedId(t.id);
    saveLocal({
      id: t.id, type: 'transition', name: t.name,
      color: t.color, thumbGradient: t.thumbGradient,
      icon: t.icon, duration: t.duration, source: t.source, savedAt: Date.now(),
    });
    showToast(`✓ انتقال "${t.name}" يظهر الآن في نقطة القطع`);
  }, [findTransitionTargetClip, updateClip, saveLocal, showToast]);

  // ── EFFECTS: add as overlay clip on effect track ─────────────
  const addEffectToTimeline = useCallback((effect: EffectItem) => {
    const trackId = getEffectTrack();
    if (!trackId) return;
    addClip(trackId, {
      type: 'effect',
      name: effect.name,
      startTime: currentTime,
      duration: 3,
      color: effect.color,
      filters: effect.cssFilter ? [effect.cssFilter] : [],
      opacity: 100,
    });
    setAppliedId(effect.id);
    saveLocal({
      id: effect.id, type: 'effect', name: effect.name,
      color: effect.color, thumbGradient: effect.thumbGradient,
      icon: effect.icon, cssFilter: effect.cssFilter, savedAt: Date.now(),
    });
    showToast(`✓ تأثير "${effect.name}" أُضيف في طبقة التأثيرات`);
  }, [getEffectTrack, addClip, currentTime, saveLocal, showToast]);

  // ── FILTERS: apply directly on selected clip ─────────────────
  const addFilterToTimeline = useCallback((f: FilterItem) => {
    if (selectedClipId) {
      // Apply directly to selected clip
      const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
      const existing = clip?.filters || [];
      const already = existing.includes(f.cssFilter);
      updateClip(selectedClipId, { filters: already ? existing.filter(x => x !== f.cssFilter) : [...existing, f.cssFilter] });
      setAppliedId(f.id);
      saveLocal({
        id: f.id, type: 'filter', name: f.name,
        color: f.color, thumbGradient: f.thumbGradient,
        icon: f.icon, cssFilter: f.cssFilter, savedAt: Date.now(),
      });
      showToast(`✓ فلتر "${f.name}" طُبق على المقطع المحدد`);
    } else {
      // No clip selected — add to effect track as overlay
      const trackId = getEffectTrack();
      if (!trackId) return;
      addClip(trackId, {
        type: 'effect',
        name: f.name,
        startTime: currentTime,
        duration: 3,
        color: f.color,
        filters: [f.cssFilter],
        opacity: 100,
      });
      setAppliedId(f.id);
      saveLocal({
        id: f.id, type: 'filter', name: f.name,
        color: f.color, thumbGradient: f.thumbGradient,
        icon: f.icon, cssFilter: f.cssFilter, savedAt: Date.now(),
      });
      showToast(`✓ فلتر "${f.name}" أُضيف (حدد مقطعاً لتطبيقه مباشرة)`);
    }
  }, [selectedClipId, project.tracks, updateClip, getEffectTrack, addClip, currentTime, saveLocal, showToast]);

  // ── LOCAL items: dispatch by type ─────────────────────────────
  const addLocalToTimeline = useCallback((item: SavedItem) => {
    if (item.type === 'transition') {
      const targetClip = findTransitionTargetClip();
      if (!targetClip) { showToast('أضف مقطع فيديو أولاً لتطبيق الانتقال'); return; }
      updateClip(targetClip.id, {
        transitionOut: {
          id: item.id, name: item.name,
          duration: item.duration || 1,
          color: item.color, icon: item.icon || '⧫',
          source: item.source,
        },
      } as Parameters<typeof updateClip>[1]);
      showToast(`✓ انتقال "${item.name}" في نقطة القطع`);
    } else if (item.type === 'filter') {
      if (selectedClipId) {
        const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
        const existing = clip?.filters || [];
        updateClip(selectedClipId, { filters: [...existing, item.cssFilter || ''] });
        showToast(`✓ فلتر "${item.name}" طُبق على المقطع`);
      } else {
        const trackId = getEffectTrack();
        if (!trackId) return;
        addClip(trackId, { type: 'effect', name: item.name, startTime: currentTime, duration: 3, color: item.color, filters: item.cssFilter ? [item.cssFilter] : [], opacity: 100 });
        showToast(`✓ فلتر "${item.name}" في طبقة التأثيرات`);
      }
    } else {
      // effect type
      const trackId = getEffectTrack();
      if (!trackId) return;
      addClip(trackId, { type: 'effect', name: item.name, startTime: currentTime, duration: 3, color: item.color, filters: item.cssFilter ? [item.cssFilter] : [], opacity: 100 });
      showToast(`✓ تأثير "${item.name}" في طبقة التأثيرات`);
    }
  }, [findTransitionTargetClip, updateClip, selectedClipId, project.tracks, getEffectTrack, addClip, currentTime, showToast]);

  // ── Apply handlers (click without "+" button) ─────────────────
  const applyEffect = useCallback((effect: EffectItem) => {
    setAppliedId(effect.id);
    if (selectedClipId) {
      const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
      const existing = clip?.filters || [];
      updateClip(selectedClipId, { filters: [...existing, effect.cssFilter || effect.id] });
      showToast(`✓ تأثير "${effect.name}" طُبق على المقطع`);
    } else addEffectToTimeline(effect);
  }, [selectedClipId, project.tracks, updateClip, addEffectToTimeline, showToast]);

  const applyTransition = useCallback((t: TransitionItem) => {
    setAppliedId(t.id);
    addTransitionToTimeline(t);
  }, [addTransitionToTimeline]);

  const applyFilter = useCallback((f: FilterItem) => {
    setAppliedId(f.id);
    addFilterToTimeline(f);
  }, [addFilterToTimeline]);

  // ── Category pills ─────────────────────────────────────────────
  const cats = activeTab === 'effects'
    ? ['الكل', ...EFFECT_CATEGORIES_LIST]
    : activeTab === 'transitions'
    ? ['الكل', ...TRANSITION_CATEGORIES_LIST]
    : activeTab === 'filters'
    ? ['الكل', ...FILTER_CATEGORIES_LIST]
    : [];

  const activeCat = activeTab === 'effects' ? effectCat : activeTab === 'transitions' ? transitionCat : filterCat;
  const setActiveCat = activeTab === 'effects' ? setEffectCat : activeTab === 'transitions' ? setTransitionCat : setFilterCat;

  const totalCount = activeTab === 'effects' ? filteredEffects.length
    : activeTab === 'transitions' ? filteredTransitions.length
    : activeTab === 'filters' ? filteredFilters.length
    : localItems.length;

  const isSearchOrCat = search.trim() !== '' || activeCat !== 'الكل';

  // ── Category colors ────────────────────────────────────────────
  const catColors: Record<string, string> = {
    'CapCut': '#ff006e', 'بريمير': '#9999ff', 'آفتر إفكت': '#00d4ff', 'DaVinci': '#ff9900',
    'Final Cut': '#22c55e', 'تلاشي': '#6b7280', 'انزلاق': '#3b82f6', 'تكبير': '#f59e0b',
    'دوران': '#a855f7', 'ثلاثي الأبعاد': '#06b6d4', 'جلتش': '#f43f5e', 'ضوئي': '#fbbf24',
    'سائل': '#38bdf8', 'طبيعي': '#22c55e', 'هندسي': '#8b5cf6', 'إبداعي': '#f97316',
    'كوني': '#818cf8', 'سينمائي': '#9ca3af', 'موسيقي': '#ec4899', 'كلاسيكي': '#a16207',
    'بصري': '#6366f1', 'حركي': '#f97316', 'لوني': '#eab308', 'رقمي': '#4ade80',
    'نيون': '#22d3ee', 'درامي': '#ef4444', 'إنستغرام': '#e1306c', 'تيك توك': '#69c9d0',
    'دافئ': '#f59e0b', 'بارد': '#38bdf8', 'أحادي': '#6b7280', 'حيوي': '#f43f5e',
  };

  // ── Category icon map for pills ────────────────────────────────
  const catIconMap: Record<string, React.ReactNode> = {
    'CapCut': <AppSourceLogo source="CapCut" />,
    'بريمير': <AppSourceLogo source="Premiere" />,
    'آفتر إفكت': <AppSourceLogo source="After Effects" />,
    'DaVinci': <AppSourceLogo source="DaVinci" />,
    'Final Cut': <AppSourceLogo source="Final Cut" />,
  };

  // ── Render item buttons ────────────────────────────────────────
  const renderEffectBtn = (effect: EffectItem) => (
    <div key={effect.id} className="relative group">
      <button onClick={() => applyEffect(effect)} title={effect.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full">
        <EffectThumb item={effect} isApplied={appliedId === effect.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === effect.id ? effect.color : 'hsl(var(--foreground))' }}>
          {effect.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addEffectToTimeline(effect); }}
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: 'hsl(var(--primary))', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        title="أضف إلى المحلي والتايم لاين"
      >
        <Plus size={10} />
      </button>
    </div>
  );

  const renderTransitionBtn = (t: TransitionItem) => (
    <div key={t.id} className="relative group">
      <button onClick={() => applyTransition(t)} title={t.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full">
        <TransitionThumb item={t} isApplied={appliedId === t.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === t.id ? t.color : 'hsl(var(--foreground))' }}>
          {t.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addTransitionToTimeline(t); }}
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: '#f43f5e', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        title="تطبيق الانتقال على نقطة القطع في التايم لاين"
      >
        <Plus size={10} />
      </button>
    </div>
  );

  const renderFilterBtn = (f: FilterItem) => (
    <div key={f.id} className="relative group">
      <button onClick={() => applyFilter(f)} title={f.description}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full">
        <EffectThumb item={f as unknown as EffectItem} isApplied={appliedId === f.id} />
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: appliedId === f.id ? f.color : 'hsl(var(--foreground))' }}>
          {f.name}
        </span>
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); addFilterToTimeline(f); }}
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: '#059669', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        title="تطبيق الفلتر على المقطع المحدد (أو إضافته كطبقة)"
      >
        <Plus size={10} />
      </button>
    </div>
  );

  const renderLocalBtn = (item: SavedItem) => (
    <div key={item.id} className="relative group">
      <button onClick={() => addLocalToTimeline(item)} title={`${item.name} — انقر لإضافة للتايم لاين`}
        className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95 w-full">
        <div className="w-full aspect-square rounded-lg flex items-center justify-center relative overflow-hidden"
          style={{ background: item.thumbGradient }}>
          <span className="text-2xl leading-none select-none">{item.icon}</span>
          <div className="absolute top-0.5 right-0.5">
            {item.source && <AppSourceLogo source={item.source} />}
          </div>
          <div className="absolute bottom-0.5 left-0.5 text-[6px] font-bold px-1 rounded-sm"
            style={{ background: item.type === 'transition' ? '#f43f5e' : item.type === 'filter' ? '#059669' : 'hsl(var(--primary))', color: '#fff' }}>
            {item.type === 'transition' ? 'انتقال' : item.type === 'filter' ? 'فلتر' : 'تأثير'}
          </div>
        </div>
        <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
          style={{ color: item.color }}>
          {item.name}
        </span>
      </button>
      {/* Add to timeline */}
      <button
        onClick={(e) => { e.stopPropagation(); addLocalToTimeline(item); }}
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: 'hsl(var(--primary))', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        title="أضف إلى التايم لاين"
      >
        <Plus size={10} />
      </button>
      {/* Remove from local */}
      <button
        onClick={(e) => { e.stopPropagation(); removeLocal(item.id); showToast(`حُذف "${item.name}" من المحلي`); }}
        className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 z-10"
        style={{ background: '#ef4444', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
        title="احذف من المحلي"
      >
        <Trash2 size={9} />
      </button>
    </div>
  );

  const tabs = [
    { id: 'transitions' as TabType, label: 'انتقالات', icon: <ArrowRight size={11} />, count: TRANSITIONS_DB.length },
    { id: 'effects' as TabType, label: 'تأثيرات', icon: <Sparkles size={11} />, count: EFFECTS_DB.length },
    { id: 'filters' as TabType, label: 'فلاتر', icon: <Sliders size={11} />, count: FILTERS_DB.length },
    { id: 'local' as TabType, label: 'محلي', icon: <BookMarked size={11} />, count: localItems.length },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden" dir="rtl">
      <Toast msg={toastMsg} visible={toastVisible} />

      {/* Tabs */}
      <div className="flex border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearch(''); }}
            className="flex-1 py-2 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-all"
            style={{
              color: activeTab === tab.id
                ? (tab.id === 'local' ? '#f59e0b' : 'hsl(var(--primary))')
                : 'hsl(var(--muted-foreground))',
              borderBottom: activeTab === tab.id
                ? `2px solid ${tab.id === 'local' ? '#f59e0b' : 'hsl(var(--primary))'}` 
                : '2px solid transparent',
              background: activeTab === tab.id ? 'hsl(var(--primary) / 0.05)' : 'transparent',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span className="text-[8px] opacity-60"
              style={{ color: tab.id === 'local' && tab.count > 0 ? '#f59e0b' : undefined }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* ── LOCAL TAB ─────────────────────────────────────────── */}
      {activeTab === 'local' && (
        <div className="flex flex-col h-full overflow-hidden">
          {localItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 p-4 text-center">
              <BookMarked size={32} style={{ color: '#f59e0b', opacity: 0.5 }} />
              <p className="text-sm font-medium" style={{ color: 'hsl(var(--foreground))' }}>مكتبتك المحلية فارغة</p>
              <p className="text-[11px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
                اضغط <span style={{ color: 'hsl(var(--primary))' }}>+</span> على أي تأثير أو انتقال أو فلتر<br/>ليُحفظ هنا وتضاف إلى التايم لاين
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-3 py-2 shrink-0">
                <span className="text-[10px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {localItems.length} عنصر محفوظ
                </span>
                <button
                  onClick={() => { clearLocal(); showToast('تم مسح المكتبة المحلية'); }}
                  className="text-[10px] flex items-center gap-1 px-2 py-0.5 rounded hover:opacity-80"
                  style={{ color: '#ef4444', background: '#ef444420' }}
                >
                  <Trash2 size={9} /> مسح الكل
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-2 pb-2">
                <div className="grid grid-cols-3 gap-1.5">
                  {localItems.map(item => renderLocalBtn(item))}
                </div>
              </div>
              <div className="p-2 border-t text-center text-[10px] shrink-0" style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}>
                انقر لإضافة للتايم لاين · + للإضافة · 🗑️ للحذف من المحلي
              </div>
            </>
          )}
        </div>
      )}

      {/* ── SEARCH / EFFECTS / TRANSITIONS / FILTERS ─────────── */}
      {activeTab !== 'local' && (
        <>
          {/* Search */}
          <div className="px-2 pt-2 shrink-0">
            <div className="relative">
              <Search size={11} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: 'hsl(var(--muted-foreground))' }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="ابحث عن تأثير، انتقال، فلتر..."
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
                {catIconMap[cat] || null}
                {cat}
              </button>
            ))}
          </div>

          {/* Hint */}
          {!selectedClipId && (
            <div className="mx-2 mb-1 px-2 py-1 rounded text-[10px] text-center shrink-0"
              style={{ background: 'hsl(var(--muted) / 0.5)', color: 'hsl(var(--muted-foreground))' }}>
              اضغط <span style={{ color: 'hsl(var(--primary))' }}>+</span> لحفظ في محلي وإضافة للتايم لاين
            </div>
          )}

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-2 pb-2">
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
              <div className="pt-1 space-y-0.5">
                {/* Trending */}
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

                {/* New */}
                {activeTab === 'transitions' && TRANSITIONS_DB.filter(t => t.isNew).length > 0 && (
                  <CategorySection
                    category="✨ جديد"
                    items={TRANSITIONS_DB.filter(t => t.isNew)}
                    defaultOpen={false}
                    color="#22c55e"
                    renderItem={renderTransitionBtn}
                  />
                )}

                {/* CapCut / Premiere / AE / DaVinci / FC first for transitions */}
                {activeTab === 'transitions' && ['CapCut', 'بريمير', 'آفتر إفكت', 'DaVinci', 'Final Cut'].map(src => {
                  const srcItems = TRANSITIONS_DB.filter(t => t.category === src);
                  if (srcItems.length === 0) return null;
                  return (
                    <CategorySection
                      key={src}
                      category={src}
                      items={srcItems}
                      defaultOpen={src === 'CapCut'}
                      color={catColors[src]}
                      renderItem={renderTransitionBtn}
                    />
                  );
                })}

                {/* Remaining transition categories */}
                {activeTab === 'transitions' && Object.entries(transitionsByCategory)
                  .filter(([cat]) => !['CapCut', 'بريمير', 'آفتر إفكت', 'DaVinci', 'Final Cut'].includes(cat))
                  .map(([cat, items]) => (
                    <CategorySection key={cat} category={cat} items={items}
                      defaultOpen={false} color={catColors[cat]} renderItem={renderTransitionBtn} />
                  ))}

                {/* Effects categories */}
                {activeTab === 'effects' && Object.entries(effectsByCategory).map(([cat, items]) => (
                  <CategorySection key={cat} category={cat} items={items}
                    defaultOpen={false} color={catColors[cat]} renderItem={renderEffectBtn} />
                ))}

                {/* Filters categories */}
                {activeTab === 'filters' && Object.entries(filtersByCategory).map(([cat, items]) => (
                  <CategorySection key={cat} category={cat} items={items}
                    defaultOpen={cat === 'إنستغرام'} color={catColors[cat]} renderItem={renderFilterBtn} />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-1.5 border-t text-center shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
            <span className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {isSearchOrCat
                ? `${totalCount} نتيجة`
                : activeTab === 'transitions'
                  ? `${TRANSITIONS_DB.length} انتقال · CapCut · Pr · Ae · DaVinci · FC`
                  : activeTab === 'effects'
                    ? `${EFFECTS_DB.length} تأثير في ${Object.keys(effectsByCategory).length} مجموعة`
                    : `${FILTERS_DB.length} فلتر في ${Object.keys(filtersByCategory).length} مجموعة`
              }
            </span>
          </div>
        </>
      )}
    </div>
  );
}
