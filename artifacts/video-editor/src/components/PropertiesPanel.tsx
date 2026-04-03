import { useState, useCallback } from 'react';
import { useEditorStore } from '../store/editorStore';
import { KeyframeProperty, EasingType } from '../types/editor';
import {
  Sliders, Clock, Move, Layers, Volume2, Zap, RotateCcw,
  FlipHorizontal2, FlipVertical2, ChevronDown, ChevronRight,
  Diamond, Plus, Trash2, Eye, EyeOff, Lock, Type,
  Sun, Contrast, Droplets, Blur, SlidersHorizontal
} from 'lucide-react';

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = (s % 60).toFixed(2);
  return `${m}:${Number(sec) < 10 ? '0' : ''}${sec}`;
};

const EASING_LABELS: Record<EasingType, string> = {
  linear: 'خطي',
  'ease-in': 'تسارع',
  'ease-out': 'تباطؤ',
  'ease-in-out': 'ناعم',
  bounce: 'ارتداد',
  elastic: 'مطاطي',
};

interface KFBtnProps {
  clipId: string;
  property: KeyframeProperty;
  currentValue: number;
  currentTime: number;
}

function KeyframeButton({ clipId, property, currentValue, currentTime }: KFBtnProps) {
  const { keyframes, addKeyframe, removeKeyframe } = useEditorStore();
  
  const existingKF = keyframes.find(
    kf => kf.clipId === clipId && kf.property === property && Math.abs(kf.time - currentTime) < 0.05
  );
  const hasAnyKF = keyframes.some(kf => kf.clipId === clipId && kf.property === property);

  const handleClick = () => {
    if (existingKF) {
      removeKeyframe(existingKF.id);
    } else {
      addKeyframe(clipId, property, currentTime, currentValue);
    }
  };

  return (
    <button
      onClick={handleClick}
      title={existingKF ? 'حذف كي فريم' : 'إضافة كي فريم'}
      className="flex-shrink-0 w-4 h-4 flex items-center justify-center rounded transition-all hover:scale-110"
      style={{
        color: existingKF ? '#f59e0b' : hasAnyKF ? '#a78bfa' : 'rgba(255,255,255,0.3)',
      }}
    >
      <Diamond size={10} fill={existingKF ? '#f59e0b' : 'none'} />
    </button>
  );
}

interface NumInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  property?: KeyframeProperty;
  clipId?: string;
  currentTime?: number;
}

function NumInput({ label, value, min, max, step = 1, unit = '', onChange, property, clipId, currentTime = 0 }: NumInputProps) {
  return (
    <div className="flex items-center gap-1.5 mb-1.5">
      <span className="text-[9px] text-[hsl(var(--muted-foreground))] w-14 flex-shrink-0 text-left">{label}</span>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="flex-1 h-1 rounded-full appearance-none cursor-pointer accent-purple-500"
        style={{ accentColor: 'hsl(var(--primary))' }}
      />
      <input
        type="number"
        min={min} max={max} step={step} value={Math.round(value * 10) / 10}
        onChange={e => onChange(Number(e.target.value))}
        className="w-12 text-[9px] font-mono text-center rounded px-1 py-0.5 border-0 outline-none"
        style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))' }}
      />
      {unit && <span className="text-[8px] text-[hsl(var(--muted-foreground))] w-4">{unit}</span>}
      {property && clipId !== undefined && (
        <KeyframeButton clipId={clipId} property={property} currentValue={value} currentTime={currentTime} />
      )}
    </div>
  );
}

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  accent?: string;
}

function Section({ title, icon, children, defaultOpen = true, accent }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b" style={{ borderColor: 'hsl(var(--border))' }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/5 transition-colors"
      >
        <span style={{ color: accent || 'hsl(var(--primary))' }}>{icon}</span>
        <span className="text-[10px] font-semibold flex-1 text-left">{title}</span>
        {open ? <ChevronDown size={10} className="opacity-50" /> : <ChevronRight size={10} className="opacity-50" />}
      </button>
      {open && <div className="px-3 pb-3 space-y-1">{children}</div>}
    </div>
  );
}

export default function PropertiesPanel() {
  const {
    project, selectedClipId, updateClip, currentTime,
    keyframes, addKeyframe, removeKeyframe, updateKeyframe,
  } = useEditorStore();
  const [activeTab, setActiveTab] = useState<'props' | 'keyframes'>('props');

  let selectedClip = null;
  let trackOfClip = null;
  for (const track of project.tracks) {
    const clip = track.clips.find(c => c.id === selectedClipId);
    if (clip) { selectedClip = clip; trackOfClip = track; break; }
  }

  if (!selectedClip) {
    return (
      <div
        className="flex flex-col w-60 border-r items-center justify-center gap-3 text-center p-4"
        style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
      >
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'hsl(var(--secondary))' }}>
          <Sliders size={20} className="text-[hsl(var(--muted-foreground))]" />
        </div>
        <div>
          <p className="text-xs font-medium">لا يوجد تحديد</p>
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] mt-1">انقر على مقطع في الخط الزمني لتعديله</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5 w-full mt-2">
          {[
            { label: 'موضع', sub: 'X · Y' },
            { label: 'تدوير', sub: '0°' },
            { label: 'حجم', sub: '100%' },
            { label: 'شفافية', sub: '100%' },
          ].map(item => (
            <div key={item.label} className="rounded-lg p-2 text-center" style={{ background: 'hsl(var(--secondary) / 0.5)' }}>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{item.label}</p>
              <p className="text-[10px] font-mono opacity-30">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const clip = selectedClip;
  const clipKFs = keyframes.filter(kf => kf.clipId === clip.id);
  const clipTimeInTrack = currentTime - clip.startTime;

  const up = (updates: Parameters<typeof updateClip>[1]) => updateClip(clip.id, updates);

  const resetAll = () => {
    up({ x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, opacity: 100, volume: 100, speed: 1, flippedX: false, flippedY: false });
  };

  return (
    <div
      className="flex flex-col w-60 border-r overflow-hidden"
      style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
    >
      {/* Header */}
      <div className="px-3 py-2 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: clip.color }} />
          <p className="text-xs font-semibold truncate flex-1">{clip.name}</p>
          <button onClick={() => up({ locked: !clip.locked })} title={clip.locked ? 'فك القفل' : 'قفل'} className="p-0.5 hover:bg-white/10 rounded">
            <Lock size={9} style={{ color: clip.locked ? '#f59e0b' : 'rgba(255,255,255,0.3)' }} />
          </button>
        </div>
        <div className="flex gap-1 text-[9px]">
          <span className="px-1.5 py-0.5 rounded" style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
            {({ video: '🎬 فيديو', audio: '🎵 صوت', text: '📝 نص', effect: '✨ تأثير', image: '🖼️ صورة' } as Record<string, string>)[clip.type]}
          </span>
          <span className="px-1.5 py-0.5 rounded font-mono" style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
            {formatTime(clip.duration)}
          </span>
          {clipKFs.length > 0 && (
            <span className="px-1.5 py-0.5 rounded" style={{ background: '#78350f', color: '#fcd34d' }}>
              {clipKFs.length} KF
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        {(['props', 'keyframes'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-1.5 text-[10px] font-medium transition-colors"
            style={{
              background: activeTab === tab ? 'hsl(var(--primary) / 0.15)' : 'transparent',
              color: activeTab === tab ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              borderBottom: activeTab === tab ? '2px solid hsl(var(--primary))' : '2px solid transparent',
            }}
          >
            {tab === 'props' ? 'الخصائص' : `كي فريم (${clipKFs.length})`}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {activeTab === 'props' ? (
          <div>
            {/* Timing */}
            <Section title="التوقيت" icon={<Clock size={11} />} accent="#6366f1">
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {[
                  { label: 'البداية', val: formatTime(clip.startTime) },
                  { label: 'النهاية', val: formatTime(clip.startTime + clip.duration) },
                  { label: 'المدة', val: formatTime(clip.duration) },
                  { label: 'الوقت الحالي', val: formatTime(currentTime) },
                ].map(item => (
                  <div key={item.label} className="rounded-lg px-2 py-1.5" style={{ background: 'hsl(var(--secondary) / 0.6)' }}>
                    <p className="text-[8px] text-[hsl(var(--muted-foreground))]">{item.label}</p>
                    <p className="text-[10px] font-mono">{item.val}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* Transform */}
            <Section title="الموضع والحجم" icon={<Move size={11} />} accent="#8b5cf6">
              <NumInput label="موضع X" value={clip.x ?? 0} min={-960} max={960} step={1} unit="px"
                onChange={v => up({ x: v })} property="x" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="موضع Y" value={clip.y ?? 0} min={-540} max={540} step={1} unit="px"
                onChange={v => up({ y: v })} property="y" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="حجم X" value={(clip.scaleX ?? 1) * 100} min={1} max={500} step={1} unit="%"
                onChange={v => up({ scaleX: v / 100 })} property="scaleX" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="حجم Y" value={(clip.scaleY ?? 1) * 100} min={1} max={500} step={1} unit="%"
                onChange={v => up({ scaleY: v / 100 })} property="scaleY" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="تدوير" value={clip.rotation ?? 0} min={-180} max={180} step={1} unit="°"
                onChange={v => up({ rotation: v })} property="rotation" clipId={clip.id} currentTime={clipTimeInTrack} />
              <div className="flex gap-1 mt-2">
                <button onClick={() => up({ flippedX: !clip.flippedX })}
                  className="flex-1 flex items-center justify-center gap-1 py-1 rounded text-[9px] transition-all"
                  style={{ background: clip.flippedX ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: clip.flippedX ? 'white' : 'hsl(var(--muted-foreground))' }}>
                  <FlipHorizontal2 size={9} /> قلب أفقي
                </button>
                <button onClick={() => up({ flippedY: !clip.flippedY })}
                  className="flex-1 flex items-center justify-center gap-1 py-1 rounded text-[9px] transition-all"
                  style={{ background: clip.flippedY ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: clip.flippedY ? 'white' : 'hsl(var(--muted-foreground))' }}>
                  <FlipVertical2 size={9} /> قلب عمودي
                </button>
              </div>
            </Section>

            {/* Appearance */}
            <Section title="المظهر والشفافية" icon={<Layers size={11} />} accent="#ec4899">
              <NumInput label="شفافية" value={clip.opacity ?? 100} min={0} max={100} step={1} unit="%"
                onChange={v => up({ opacity: v })} property="opacity" clipId={clip.id} currentTime={clipTimeInTrack} />
              <div className="mt-1.5">
                <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1">وضع المزج</p>
                <select
                  value={clip.blendMode || 'normal'}
                  onChange={e => up({ blendMode: e.target.value })}
                  className="w-full text-[9px] px-2 py-1 rounded outline-none"
                  style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
                >
                  {['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </Section>

            {/* Color Correction */}
            <Section title="تصحيح الألوان" icon={<Sun size={11} />} accent="#f59e0b" defaultOpen={false}>
              <NumInput label="سطوع" value={clip.brightness ?? 100} min={0} max={200} step={1} unit="%"
                onChange={v => up({ brightness: v })} property="brightness" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="تباين" value={clip.contrast ?? 100} min={0} max={200} step={1} unit="%"
                onChange={v => up({ contrast: v })} property="contrast" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="تشبع" value={clip.saturate ?? 100} min={0} max={200} step={1} unit="%"
                onChange={v => up({ saturate: v })} property="saturate" clipId={clip.id} currentTime={clipTimeInTrack} />
              <NumInput label="ضبابية" value={clip.blur ?? 0} min={0} max={20} step={0.5} unit="px"
                onChange={v => up({ blur: v })} property="blur" clipId={clip.id} currentTime={clipTimeInTrack} />
            </Section>

            {/* Audio */}
            {(clip.type === 'video' || clip.type === 'audio') && (
              <Section title="الصوت" icon={<Volume2 size={11} />} accent="#10b981">
                <NumInput label="الصوت" value={clip.volume ?? 100} min={0} max={200} step={1} unit="%"
                  onChange={v => up({ volume: v })} property="volume" clipId={clip.id} currentTime={clipTimeInTrack} />
                <NumInput label="تلاشي دخول" value={clip.fadeIn ?? 0} min={0} max={5} step={0.1} unit="ث"
                  onChange={v => up({ fadeIn: v })} />
                <NumInput label="تلاشي خروج" value={clip.fadeOut ?? 0} min={0} max={5} step={0.1} unit="ث"
                  onChange={v => up({ fadeOut: v })} />
                <button onClick={() => up({ audioMuted: !clip.audioMuted })}
                  className="flex items-center gap-1 px-2 py-1 rounded text-[9px] w-full mt-1"
                  style={{ background: clip.audioMuted ? '#7f1d1d' : 'hsl(var(--secondary))', color: clip.audioMuted ? '#fca5a5' : 'hsl(var(--muted-foreground))' }}>
                  {clip.audioMuted ? '🔇 الصوت مكتوم' : '🔊 كتم الصوت'}
                </button>
              </Section>
            )}

            {/* Text options */}
            {clip.type === 'text' && (
              <Section title="النص والخط" icon={<Type size={11} />} accent="#f97316">
                <div className="space-y-1.5">
                  <div>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-0.5">محتوى النص</p>
                    <textarea
                      value={clip.text || ''}
                      onChange={e => up({ text: e.target.value })}
                      rows={2}
                      className="w-full text-[10px] px-2 py-1 rounded outline-none resize-none"
                      style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}
                    />
                  </div>
                  <NumInput label="حجم" value={clip.fontSize ?? 48} min={8} max={200} step={2} unit="px"
                    onChange={v => up({ fontSize: v })} property="fontSize" clipId={clip.id} currentTime={clipTimeInTrack} />
                  <div>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-0.5">اللون</p>
                    <div className="flex items-center gap-2">
                      <input type="color" value={clip.fontColor || '#ffffff'}
                        onChange={e => up({ fontColor: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer border-0" />
                      <span className="text-[9px] font-mono">{clip.fontColor || '#ffffff'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-0.5">وزن الخط</p>
                    <select value={clip.fontWeight || '400'} onChange={e => up({ fontWeight: e.target.value })}
                      className="w-full text-[9px] px-2 py-1 rounded outline-none"
                      style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))', border: '1px solid hsl(var(--border))' }}>
                      {[['100', 'رفيع جداً'], ['200', 'رفيع'], ['300', 'خفيف'], ['400', 'عادي'], ['500', 'متوسط'], ['600', 'شبه عريض'], ['700', 'عريض'], ['800', 'عريض جداً'], ['900', 'أسود']].map(([w, l]) => (
                        <option key={w} value={w}>{l} ({w})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-0.5">محاذاة</p>
                    <div className="flex gap-1">
                      {[['right', '→'], ['center', '↔'], ['left', '←']].map(([a, icon]) => (
                        <button key={a} onClick={() => up({ textAlign: a })}
                          className="flex-1 py-0.5 rounded text-[10px] transition-all"
                          style={{ background: (clip.textAlign || 'center') === a ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: (clip.textAlign || 'center') === a ? 'white' : 'hsl(var(--muted-foreground))' }}>
                          {icon}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Section>
            )}

            {/* Speed */}
            <Section title="السرعة" icon={<Zap size={11} />} accent="#06b6d4" defaultOpen={false}>
              <NumInput label="السرعة" value={(clip.speed ?? 1) * 100} min={10} max={800} step={5} unit="%"
                onChange={v => up({ speed: v / 100 })} />
              <div className="flex gap-1 mt-1 flex-wrap">
                {[0.25, 0.5, 1, 1.5, 2, 4].map(s => (
                  <button key={s} onClick={() => up({ speed: s })}
                    className="px-2 py-0.5 rounded text-[9px] transition-all"
                    style={{ background: (clip.speed ?? 1) === s ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: (clip.speed ?? 1) === s ? 'white' : 'hsl(var(--muted-foreground))' }}>
                    {s}x
                  </button>
                ))}
              </div>
            </Section>

            {/* Quick Actions */}
            <div className="px-3 py-3 space-y-1.5">
              <p className="text-[9px] font-semibold text-[hsl(var(--muted-foreground))] mb-2">إجراءات سريعة</p>
              <div className="grid grid-cols-2 gap-1">
                <button onClick={resetAll}
                  className="flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] transition-all hover:brightness-110"
                  style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                  <RotateCcw size={9} /> إعادة تعيين
                </button>
                <button onClick={() => up({ opacity: 0 })}
                  className="flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] transition-all hover:brightness-110"
                  style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                  <EyeOff size={9} /> إخفاء
                </button>
                <button onClick={() => up({ locked: !clip.locked })}
                  className="flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] transition-all hover:brightness-110"
                  style={{ background: clip.locked ? 'hsl(var(--primary) / 0.2)' : 'hsl(var(--secondary))', color: clip.locked ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}>
                  <Lock size={9} /> {clip.locked ? 'فك قفل' : 'قفل'}
                </button>
                <button onClick={() => up({ reversed: !clip.reversed })}
                  className="flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] transition-all hover:brightness-110"
                  style={{ background: clip.reversed ? '#4c1d95' : 'hsl(var(--secondary))', color: clip.reversed ? '#c4b5fd' : 'hsl(var(--muted-foreground))' }}>
                  ⟵ {clip.reversed ? 'إلغاء العكس' : 'عكس'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Keyframes Tab */
          <div className="p-3 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <Diamond size={12} className="text-yellow-400" fill="#fbbf24" />
              <p className="text-[10px] font-semibold">الكي فريمات ({clipKFs.length})</p>
            </div>
            
            {clipKFs.length === 0 ? (
              <div className="text-center py-6">
                <Diamond size={24} className="mx-auto opacity-20 mb-2" />
                <p className="text-[10px] text-[hsl(var(--muted-foreground))]">لا توجد كي فريمات</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))] mt-1">
                  اضغط على رمز ◇ بجانب أي خاصية في تبويب الخصائص لإضافة كي فريم
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {(['x', 'y', 'scaleX', 'scaleY', 'rotation', 'opacity', 'volume', 'fontSize', 'brightness', 'contrast', 'saturate', 'blur'] as KeyframeProperty[])
                  .map(prop => {
                    const propKFs = clipKFs.filter(kf => kf.property === prop).sort((a, b) => a.time - b.time);
                    if (propKFs.length === 0) return null;
                    const propLabels: Record<string, string> = {
                      x: 'موضع X', y: 'موضع Y', scaleX: 'حجم X', scaleY: 'حجم Y',
                      rotation: 'تدوير', opacity: 'شفافية', volume: 'صوت',
                      fontSize: 'حجم الخط', brightness: 'سطوع', contrast: 'تباين',
                      saturate: 'تشبع', blur: 'ضبابية',
                    };
                    return (
                      <div key={prop} className="rounded-lg overflow-hidden" style={{ border: '1px solid hsl(var(--border))' }}>
                        <div className="px-2 py-1 flex items-center gap-2" style={{ background: 'hsl(var(--secondary) / 0.5)' }}>
                          <Diamond size={8} className="text-yellow-400" fill="#fbbf24" />
                          <span className="text-[9px] font-semibold flex-1">{propLabels[prop] || prop}</span>
                          <span className="text-[8px] text-[hsl(var(--muted-foreground))]">{propKFs.length} نقطة</span>
                        </div>
                        <div className="p-1 space-y-0.5">
                          {propKFs.map(kf => (
                            <div key={kf.id} className="flex items-center gap-2 px-1 py-0.5 rounded hover:bg-white/5">
                              <span className="text-[8px] font-mono text-[hsl(var(--muted-foreground))] w-12">{formatTime(kf.time)}</span>
                              <span className="text-[8px] font-mono flex-1">{Math.round(kf.value * 10) / 10}</span>
                              <select
                                value={kf.easing}
                                onChange={e => updateKeyframe(kf.id, { easing: e.target.value as EasingType })}
                                className="text-[7px] px-1 py-0 rounded outline-none"
                                style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}
                              >
                                {(Object.keys(EASING_LABELS) as EasingType[]).map(e => (
                                  <option key={e} value={e}>{EASING_LABELS[e]}</option>
                                ))}
                              </select>
                              <button onClick={() => removeKeyframe(kf.id)} className="hover:text-red-400 transition-colors">
                                <Trash2 size={8} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }).filter(Boolean)}
              </div>
            )}

            <div className="pt-2 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1">إضافة كي فريم سريع</p>
              <p className="text-[8px] text-[hsl(var(--muted-foreground))]">
                انتقل إلى الوقت المطلوب، ثم اضغط ◇ بجانب الخاصية
              </p>
              <div className="mt-2 p-2 rounded" style={{ background: 'hsl(var(--secondary) / 0.4)', border: '1px solid hsl(var(--border))' }}>
                <p className="text-[9px] text-yellow-400">⏱ الوقت الحالي: {formatTime(clipTimeInTrack)} في المقطع</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
