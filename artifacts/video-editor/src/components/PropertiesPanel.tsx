import { useEditorStore } from '../store/editorStore';
import { Sliders, Clock, Move, Layers, Volume2, Zap, RotateCcw, FlipHorizontal2 } from 'lucide-react';

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}

function SliderRow({ label, value, min, max, step = 1, unit = '', onChange }: SliderRowProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">{label}</span>
        <span className="text-[10px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to left, hsl(var(--primary)) ${((value - min) / (max - min)) * 100}%, hsl(var(--secondary)) ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
    </div>
  );
}

export default function PropertiesPanel() {
  const { project, selectedClipId, updateClip } = useEditorStore();
  
  let selectedClip = null;
  for (const track of project.tracks) {
    const clip = track.clips.find(c => c.id === selectedClipId);
    if (clip) { selectedClip = clip; break; }
  }

  if (!selectedClip) {
    return (
      <div
        className="flex flex-col w-56 border-r items-center justify-center gap-3 text-center p-4"
        style={{
          background: 'hsl(var(--card))',
          borderColor: 'hsl(var(--border))',
        }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'hsl(var(--secondary))' }}
        >
          <Sliders size={18} className="text-[hsl(var(--muted-foreground))]" />
        </div>
        <div>
          <p className="text-xs font-medium text-[hsl(var(--muted-foreground))]">لا يوجد تحديد</p>
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] mt-1">انقر على مقطع لتعديله</p>
        </div>
      </div>
    );
  }

  const clip = selectedClip;

  return (
    <div
      className="flex flex-col w-56 border-r overflow-hidden"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
      }}
    >
      {/* Header */}
      <div
        className="px-3 py-2 border-b"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: clip.color }}
          />
          <p className="text-xs font-semibold truncate">{clip.name}</p>
        </div>
        <p className="text-[10px] text-[hsl(var(--muted-foreground))] mt-0.5">{clip.type}</p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-4">
        {/* Timing */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 mb-2">
            <Clock size={12} style={{ color: 'hsl(var(--primary))' }} />
            <p className="text-[10px] font-semibold">التوقيت</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1">البداية</p>
              <div
                className="text-[10px] font-mono px-2 py-1 rounded"
                style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))' }}
              >
                {formatTime(clip.startTime)}
              </div>
            </div>
            <div>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mb-1">المدة</p>
              <div
                className="text-[10px] font-mono px-2 py-1 rounded"
                style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))' }}
              >
                {formatTime(clip.duration)}
              </div>
            </div>
          </div>
        </div>

        {/* Transform */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 mb-2">
            <Move size={12} style={{ color: 'hsl(var(--primary))' }} />
            <p className="text-[10px] font-semibold">التحويل</p>
          </div>
          <SliderRow
            label="الموضع X"
            value={clip.x || 0}
            min={-100}
            max={100}
            unit="%"
            onChange={(v) => updateClip(clip.id, { x: v })}
          />
          <SliderRow
            label="الموضع Y"
            value={clip.y || 0}
            min={-100}
            max={100}
            unit="%"
            onChange={(v) => updateClip(clip.id, { y: v })}
          />
          <SliderRow
            label="الحجم"
            value={clip.width || 100}
            min={10}
            max={200}
            unit="%"
            onChange={(v) => updateClip(clip.id, { width: v })}
          />
        </div>

        {/* Appearance */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 mb-2">
            <Layers size={12} style={{ color: 'hsl(var(--primary))' }} />
            <p className="text-[10px] font-semibold">المظهر</p>
          </div>
          <SliderRow
            label="الشفافية"
            value={clip.opacity !== undefined ? Math.round((clip.opacity || 1) * 100) : 100}
            min={0}
            max={100}
            unit="%"
            onChange={(v) => updateClip(clip.id, { opacity: v / 100 })}
          />
        </div>

        {/* Audio */}
        {(clip.type === 'video' || clip.type === 'audio') && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 mb-2">
              <Volume2 size={12} style={{ color: 'hsl(var(--primary))' }} />
              <p className="text-[10px] font-semibold">الصوت</p>
            </div>
            <SliderRow
              label="مستوى الصوت"
              value={clip.volume !== undefined ? clip.volume : 100}
              min={0}
              max={150}
              unit="%"
              onChange={(v) => updateClip(clip.id, { volume: v })}
            />
          </div>
        )}

        {/* Speed */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 mb-2">
            <Zap size={12} style={{ color: 'hsl(var(--primary))' }} />
            <p className="text-[10px] font-semibold">السرعة</p>
          </div>
          <SliderRow
            label="سرعة التشغيل"
            value={clip.speed ? Math.round(clip.speed * 100) : 100}
            min={25}
            max={400}
            unit="%"
            onChange={(v) => updateClip(clip.id, { speed: v / 100 })}
          />
        </div>

        {/* Quick Actions */}
        <div className="pt-2 border-t space-y-1.5" style={{ borderColor: 'hsl(var(--border))' }}>
          <p className="text-[10px] font-semibold text-[hsl(var(--muted-foreground))]">إجراءات سريعة</p>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => updateClip(clip.id, { opacity: 1, speed: 1, volume: 100, x: 0, y: 0, width: 100, height: 100 })}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] transition-all hover:brightness-110 active:scale-95"
              style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}
              title="إعادة تعيين كل الخصائص للقيم الافتراضية"
            >
              <RotateCcw size={10} />
              إعادة تعيين
            </button>
            <button
              onClick={() => updateClip(clip.id, { flippedX: !(clip as { flippedX?: boolean }).flippedX } as Parameters<typeof updateClip>[1])}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] transition-all hover:brightness-110 active:scale-95"
              style={{ background: (clip as { flippedX?: boolean }).flippedX ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: (clip as { flippedX?: boolean }).flippedX ? 'white' : 'hsl(var(--muted-foreground))' }}
              title="قلب المقطع أفقياً"
            >
              <FlipHorizontal2 size={10} />
              {(clip as { flippedX?: boolean }).flippedX ? 'إلغاء القلب' : 'قلب أفقي'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
