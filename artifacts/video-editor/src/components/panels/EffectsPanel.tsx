import { useState, useMemo } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { EFFECTS_DB, EFFECT_CATEGORIES_LIST, EffectItem } from '../../data/effectsDatabase';
import { TRANSITIONS_DB, TRANSITION_CATEGORIES_LIST, TransitionItem } from '../../data/transitionsDatabase';
import { FILTERS_DB, FILTER_CATEGORIES_LIST, FilterItem } from '../../data/filtersDatabase';
import { Search, Sparkles, ArrowRight, Sliders, Flame } from 'lucide-react';

type TabType = 'effects' | 'transitions' | 'filters';

function EffectThumb({ item, isApplied }: { item: EffectItem | FilterItem; isApplied: boolean }) {
  return (
    <div
      className="w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-1 relative overflow-hidden transition-all"
      style={{
        background: item.thumbGradient,
        boxShadow: isApplied ? `0 0 10px ${item.color}80` : undefined,
      }}
    >
      <span className="text-2xl leading-none select-none" role="img">{item.icon}</span>
      {(item as EffectItem).isTrending && (
        <div className="absolute top-0.5 right-0.5 text-[7px] font-bold px-1 rounded-sm" style={{ background: '#f43f5e', color: '#fff' }}>
          🔥
        </div>
      )}
      {(item as EffectItem).isNew && (
        <div className="absolute top-0.5 left-0.5 text-[7px] font-bold px-1 rounded-sm" style={{ background: '#22c55e', color: '#fff' }}>
          جديد
        </div>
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
        <div className="w-5 h-5 rounded-sm opacity-90" style={{ background: item.color }} />
        <ArrowRight size={10} style={{ color: item.color }} />
        <div className="w-5 h-5 rounded-sm opacity-50" style={{ background: item.color }} />
      </div>
      <span className="text-[8px] font-mono" style={{ color: `${item.color}cc` }}>
        {item.duration > 0 ? `${item.duration}s` : 'فوري'}
      </span>
      {item.isTrending && (
        <div className="absolute top-0.5 right-0.5 text-[7px] font-bold px-1 rounded-sm" style={{ background: '#f43f5e', color: '#fff' }}>
          🔥
        </div>
      )}
    </div>
  );
}

export default function EffectsPanel() {
  const { selectedClipId, updateClip, addClip, project, currentTime } = useEditorStore();
  const [activeTab, setActiveTab] = useState<TabType>('effects');
  const [search, setSearch] = useState('');
  const [effectCat, setEffectCat] = useState('الكل');
  const [transitionCat, setTransitionCat] = useState('الكل');
  const [filterCat, setFilterCat] = useState('الكل');
  const [appliedId, setAppliedId] = useState<string | null>(null);

  const filteredEffects = useMemo(() => {
    let list = EFFECTS_DB;
    if (effectCat !== 'الكل') list = list.filter(e => e.category === effectCat);
    if (search) list = list.filter(e => e.name.includes(search) || e.description.includes(search) || e.category.includes(search));
    return list.slice(0, 200);
  }, [effectCat, search]);

  const filteredTransitions = useMemo(() => {
    let list = TRANSITIONS_DB;
    if (transitionCat !== 'الكل') list = list.filter(t => t.category === transitionCat);
    if (search) list = list.filter(t => t.name.includes(search) || t.description.includes(search));
    return list.slice(0, 200);
  }, [transitionCat, search]);

  const filteredFilters = useMemo(() => {
    let list = FILTERS_DB;
    if (filterCat !== 'الكل') list = list.filter(f => f.category === filterCat);
    if (search) list = list.filter(f => f.name.includes(search) || f.description.includes(search));
    return list.slice(0, 200);
  }, [filterCat, search]);

  const applyEffect = (effect: EffectItem) => {
    setAppliedId(effect.id);
    if (selectedClipId) {
      updateClip(selectedClipId, { filters: [effect.cssFilter || effect.id] });
    } else {
      const track = project.tracks[0];
      if (track) {
        addClip(track.id, {
          type: 'effect',
          name: effect.name,
          startTime: currentTime,
          duration: 3,
          color: effect.color,
          filters: [effect.cssFilter || ''],
        });
      }
    }
  };

  const applyTransition = (t: TransitionItem) => {
    setAppliedId(t.id);
    if (selectedClipId) {
      updateClip(selectedClipId, { transition: t.id });
    }
  };

  const applyFilter = (f: FilterItem) => {
    setAppliedId(f.id);
    if (selectedClipId) {
      updateClip(selectedClipId, { filters: [f.cssFilter] });
    }
  };

  const cats = activeTab === 'effects'
    ? ['الكل', ...EFFECT_CATEGORIES_LIST]
    : activeTab === 'transitions'
    ? ['الكل', ...TRANSITION_CATEGORIES_LIST]
    : ['الكل', ...FILTER_CATEGORIES_LIST];
  const activeCat = activeTab === 'effects' ? effectCat : activeTab === 'transitions' ? transitionCat : filterCat;
  const setActiveCat = activeTab === 'effects' ? setEffectCat : activeTab === 'transitions' ? setTransitionCat : setFilterCat;

  const tabs = [
    { id: 'effects' as TabType, label: 'تأثيرات', icon: <Sparkles size={11} />, count: EFFECTS_DB.length },
    { id: 'transitions' as TabType, label: 'انتقالات', icon: <ArrowRight size={11} />, count: TRANSITIONS_DB.length },
    { id: 'filters' as TabType, label: 'فلاتر', icon: <Sliders size={11} />, count: FILTERS_DB.length },
  ];

  const items =
    activeTab === 'effects' ? filteredEffects :
    activeTab === 'transitions' ? filteredTransitions :
    filteredFilters;

  return (
    <div className="flex flex-col h-full overflow-hidden" dir="rtl">
      {/* Tabs */}
      <div className="flex border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 py-2 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-all"
            style={{
              color: activeTab === tab.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              borderBottom: activeTab === tab.id ? '2px solid hsl(var(--primary))' : '2px solid transparent',
              background: activeTab === tab.id ? 'hsl(var(--primary) / 0.05)' : 'transparent',
            }}
          >
            {tab.icon}
            <span>{tab.label}</span>
            <span className="text-[8px] opacity-60">{tab.count}+</span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2 pt-2 shrink-0">
        <div className="relative">
          <Search size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="ابحث..."
            className="w-full pr-7 pl-2 py-1.5 text-[11px] rounded-lg outline-none"
            style={{ background: 'hsl(var(--input))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
          />
        </div>
      </div>

      {/* Category filter */}
      <div className="px-2 pt-1.5 pb-1 overflow-x-auto flex gap-1 scrollbar-thin shrink-0">
        {cats.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className="px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap flex items-center gap-1 transition-all"
            style={{
              background: activeCat === cat ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
              color: activeCat === cat ? 'hsl(var(--primary-foreground))' : 'hsl(var(--secondary-foreground))',
            }}
          >
            {cat === 'تريند' && <Flame size={9} />}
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

      {/* Items grid */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-3 gap-1.5">
          {activeTab === 'effects' && filteredEffects.map(effect => (
            <button
              key={effect.id}
              onClick={() => applyEffect(effect)}
              title={effect.description}
              className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95"
              style={{ outline: 'none' }}
            >
              <EffectThumb item={effect} isApplied={appliedId === effect.id} />
              <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
                style={{ color: appliedId === effect.id ? effect.color : 'hsl(var(--foreground))' }}>
                {effect.name}
              </span>
            </button>
          ))}

          {activeTab === 'transitions' && filteredTransitions.map(t => (
            <button
              key={t.id}
              onClick={() => applyTransition(t)}
              title={t.description}
              className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95"
            >
              <TransitionThumb item={t} isApplied={appliedId === t.id} />
              <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
                style={{ color: appliedId === t.id ? t.color : 'hsl(var(--foreground))' }}>
                {t.name}
              </span>
            </button>
          ))}

          {activeTab === 'filters' && filteredFilters.map(f => (
            <button
              key={f.id}
              onClick={() => applyFilter(f)}
              title={f.description}
              className="flex flex-col items-center gap-0.5 rounded-xl p-1 transition-all hover:scale-105 active:scale-95"
            >
              <EffectThumb item={f as unknown as EffectItem} isApplied={appliedId === f.id} />
              <span className="text-[9px] font-medium text-center leading-tight w-full truncate px-0.5"
                style={{ color: appliedId === f.id ? f.color : 'hsl(var(--foreground))' }}>
                {f.name}
              </span>
            </button>
          ))}
        </div>

        {items.length === 0 && (
          <div className="flex items-center justify-center h-24 text-[hsl(var(--muted-foreground))] text-xs">
            لا توجد نتائج لـ "{search}"
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-1.5 border-t text-center shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <span className="text-[9px] text-[hsl(var(--muted-foreground))]">
          {items.length} نتيجة · إجمالي {EFFECTS_DB.length + TRANSITIONS_DB.length + FILTERS_DB.length}+ تأثير
        </span>
      </div>
    </div>
  );
}
