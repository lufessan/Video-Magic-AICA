import { useRef, useEffect } from 'react';
import { X, Plus, Play, Info } from 'lucide-react';
import { useEditorStore } from '../store/editorStore';

export interface PreviewItem {
  id: string;
  name: string;
  description?: string;
  category?: string;
  type: 'effect' | 'transition' | 'filter' | 'music';
  cssFilter?: string;
  animationClass?: string;
  duration?: number;
  color?: string;
  previewGradient?: string;
}

interface ItemPreviewDrawerProps {
  item: PreviewItem;
  onClose: () => void;
  onApply?: (item: PreviewItem) => void;
}

const ANIMATION_STYLES: Record<string, string> = {
  shake: 'effect-shake 0.5s ease-in-out infinite',
  zoom: 'effect-zoom 2s ease-in-out infinite',
  spin: 'effect-spin 3s linear infinite',
  bounce: 'effect-bounce 1s ease-in-out infinite',
  glitch: 'effect-glitch 0.8s step-end infinite',
  glow: 'effect-glow 1.5s ease-in-out infinite',
  blur: 'effect-blur 2s ease-in-out infinite',
  pulse: 'effect-pulse 1.5s ease-in-out infinite',
  vhs: 'effect-vhs 0.1s step-end infinite',
  film: 'effect-film 0.08s step-end infinite',
  fade: 'effect-fade-loop 2s ease-in-out infinite',
  'slide-right': 'effect-slide-right 1.5s ease-in-out infinite',
  'slide-left': 'effect-slide-left 1.5s ease-in-out infinite',
  'slide-up': 'effect-slide-up 1.5s ease-in-out infinite',
  'slide-down': 'effect-slide-down 1.5s ease-in-out infinite',
  'zoom-in': 'effect-zoom-in 2s ease-in-out infinite',
  'zoom-out': 'effect-zoom-out 2s ease-in-out infinite',
  flip: 'effect-flip 1.5s ease-in-out infinite',
  dissolve: 'effect-fade-loop 1s ease-in-out infinite',
  wipe: 'effect-wipe 1.5s ease-in-out infinite',
  'rgb-split': 'effect-rgb 1s ease-in-out infinite',
  'lens-flare': 'effect-lens-flare 2s ease-in-out infinite',
};

export default function ItemPreviewDrawer({ item, onClose, onApply }: ItemPreviewDrawerProps) {
  const { project, addClip, currentTime } = useEditorStore();
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleApply = () => {
    if (onApply) {
      onApply(item);
    } else if (item.type === 'music') {
      const audioTrack = project.tracks.find(t => t.type === 'audio');
      if (audioTrack) {
        addClip(audioTrack.id, {
          type: 'audio',
          name: item.name,
          startTime: currentTime,
          duration: item.duration || 60,
          color: item.color || '#059669',
        });
      }
    }
    onClose();
  };

  const previewStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: '12px',
    background: item.previewGradient || 'linear-gradient(135deg, #4c1d95, #1e1b4b, #0c4a6e)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  };

  const innerStyle: React.CSSProperties = {
    width: '60%',
    height: '60%',
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    animation: ANIMATION_STYLES[item.animationClass || item.id] || undefined,
    filter: item.cssFilter && item.type === 'filter' ? item.cssFilter : undefined,
    backdropFilter: item.type === 'filter' ? item.cssFilter?.includes('blur') ? item.cssFilter : undefined : undefined,
  };

  const bgStyle: React.CSSProperties = {
    ...previewStyle,
    filter: item.type === 'filter' && item.cssFilter && !item.cssFilter.includes('blur(') ? item.cssFilter : undefined,
  };

  const typeLabel = item.type === 'effect' ? 'تأثير' : item.type === 'transition' ? 'انتقال' : item.type === 'filter' ? 'فلتر' : 'موسيقى';
  const typeColor = item.type === 'effect' ? '#7c3aed' : item.type === 'transition' ? '#2563eb' : item.type === 'filter' ? '#059669' : '#d97706';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full sm:w-96 rounded-t-2xl sm:rounded-2xl overflow-hidden fade-scale-in"
        style={{
          background: 'hsl(var(--card))',
          border: '1px solid hsl(var(--border))',
          boxShadow: '0 -20px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Preview Area */}
        <div className="relative" style={{ height: 200, background: '#000' }}>
          <div ref={previewRef} style={bgStyle}>
            {/* Background decoration */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 60%)',
            }} />

            {/* Animated element */}
            <div style={innerStyle}>
              {item.type === 'filter' ? '🖼️' : item.type === 'music' ? '🎵' : item.type === 'transition' ? '↔️' : '✨'}
            </div>

            {/* Label */}
            {item.type === 'transition' && (
              <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.7)',
                fontSize: '0.75rem',
              }}>
                <div style={{ width: '30%', height: 2, background: 'rgba(255,255,255,0.5)', borderRadius: 1 }} />
                <span>→</span>
                <div style={{ width: '30%', height: 2, background: 'rgba(255,255,255,0.5)', borderRadius: 1 }} />
              </div>
            )}

            {/* Playing indicator */}
            <div style={{
              position: 'absolute', bottom: 10, left: 10,
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'rgba(0,0,0,0.6)', borderRadius: 4, padding: '3px 6px',
            }}>
              <Play size={8} color="white" />
              <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.8)' }}>معاينة مباشرة</span>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <X size={13} color="white" />
          </button>

          {/* Type badge */}
          <div
            className="absolute top-3 right-3 px-2 py-1 rounded-lg text-[10px] font-semibold"
            style={{ background: typeColor, color: 'white' }}
          >
            {typeLabel}
          </div>
        </div>

        {/* Info */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="text-base font-bold">{item.name}</h3>
            {item.description && (
              <p className="text-xs mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.description}</p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {item.category && (
              <span className="px-2 py-0.5 rounded-full text-[10px]" style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                {item.category}
              </span>
            )}
            {item.duration && (
              <span className="px-2 py-0.5 rounded-full text-[10px]" style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                {item.duration}ث
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm transition-all"
              style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}
            >
              إغلاق
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02]"
              style={{
                background: `linear-gradient(135deg, ${typeColor}, ${typeColor}bb)`,
                color: 'white',
                boxShadow: `0 4px 16px ${typeColor}44`,
              }}
            >
              <Plus size={14} />
              تطبيق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
