import { useState, useRef, useCallback, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { Clip } from '../types/editor';
import {
  Plus, Lock, Unlock, Volume2, VolumeX, Trash2,
  Scissors, ZoomIn, ZoomOut, Layers, Copy, SplitSquareHorizontal,
  VolumeOff, ChevronUp, ChevronDown
} from 'lucide-react';

const CLIP_COLOR_MAP: Record<string, string> = {
  video: '#7c3aed',
  audio: '#059669',
  text: '#d97706',
  effect: '#dc2626',
  image: '#2563eb',
};

const formatTime = (s: number): string => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

// ─── Context Menu ───────────────────────────────────────────────────────────
interface ContextMenuProps {
  x: number;
  y: number;
  clip: Clip;
  onClose: () => void;
  onRemove: () => void;
  onSplit: () => void;
  onDuplicate: () => void;
  onMuteAudio: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onReverse: () => void;
  onMergeWithNext: (() => void) | null;
}

function ContextMenu({ x, y, clip, onClose, onRemove, onSplit, onDuplicate, onMuteAudio, onMoveUp, onMoveDown, onReverse, onMergeWithNext }: ContextMenuProps) {
  useEffect(() => {
    const handler = () => onClose();
    window.addEventListener('click', handler);
    window.addEventListener('contextmenu', handler);
    return () => {
      window.removeEventListener('click', handler);
      window.removeEventListener('contextmenu', handler);
    };
  }, [onClose]);

  const items = [
    { icon: <Scissors size={11} />, label: 'قص من هنا', onClick: onSplit },
    { icon: <Copy size={11} />, label: 'تكرار المقطع', onClick: onDuplicate },
    { icon: <SplitSquareHorizontal size={11} />, label: clip.reversed ? 'إلغاء العكس' : 'عكس المقطع', onClick: onReverse, color: '#a78bfa' },
    ...(onMergeWithNext ? [{ icon: <SplitSquareHorizontal size={11} />, label: 'دمج مع التالي', onClick: onMergeWithNext, color: '#34d399' }] : []),
    { icon: <SplitSquareHorizontal size={11} />, label: 'نقل لأعلى', onClick: onMoveUp },
    { icon: <SplitSquareHorizontal size={11} />, label: 'نقل لأسفل', onClick: onMoveDown },
    ...(clip.type === 'video' ? [{ icon: <VolumeOff size={11} />, label: 'إزالة الصوت', onClick: onMuteAudio, color: '#f59e0b' }] : []),
    { icon: <Trash2 size={11} />, label: 'حذف', onClick: onRemove, color: '#ef4444' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        left: `${Math.min(x, window.innerWidth - 180)}px`,
        top: `${Math.min(y, window.innerHeight - 250)}px`,
        zIndex: 99999,
        background: 'rgba(15,15,25,0.98)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '10px',
        minWidth: '160px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.8)',
        padding: '4px',
      }}
      onClick={e => e.stopPropagation()}
      onContextMenu={e => e.preventDefault()}
    >
      {/* Clip info header */}
      <div className="px-3 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <p className="text-[10px] font-semibold text-white truncate">{clip.name}</p>
        <p className="text-[9px] opacity-50 text-white mt-0.5">
          {formatTime(clip.startTime)} → {formatTime(clip.startTime + clip.duration)}
        </p>
      </div>
      <div className="py-1">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => { item.onClick(); onClose(); }}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] hover:bg-white/8 transition-colors rounded-lg text-right"
            style={{ color: item.color || 'rgba(255,255,255,0.85)' }}
          >
            <span style={{ color: item.color || 'rgba(255,255,255,0.5)' }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Clip Block ─────────────────────────────────────────────────────────────
interface ClipBlockProps {
  clip: Clip;
  pixelsPerSecond: number;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onSplit: () => void;
  onMove: (newStartTime: number) => void;
  onResize: (newDuration: number) => void;
  onContextMenu: (e: React.MouseEvent) => void;
}

function ClipBlock({ clip, pixelsPerSecond, isSelected, onSelect, onRemove, onSplit, onMove, onResize, onContextMenu }: ClipBlockProps) {
  const dragRef = useRef<{ type: 'move' | 'resize-left' | 'resize-right'; startX: number; startTime: number; startDuration: number } | null>(null);
  const color = clip.color || CLIP_COLOR_MAP[clip.type] || '#6366f1';

  const left = clip.startTime * pixelsPerSecond;
  const width = Math.max(clip.duration * pixelsPerSecond, 16);

  const startDrag = (e: React.MouseEvent, type: 'move' | 'resize-left' | 'resize-right') => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = { type, startX: e.clientX, startTime: clip.startTime, startDuration: clip.duration };

    const onMouseMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dt = dx / pixelsPerSecond;
      if (dragRef.current.type === 'move') {
        onMove(Math.max(0, dragRef.current.startTime + dt));
      } else if (dragRef.current.type === 'resize-right') {
        onResize(Math.max(0.5, dragRef.current.startDuration + dt));
      } else {
        const shift = Math.min(dt, dragRef.current.startDuration - 0.5);
        onMove(Math.max(0, dragRef.current.startTime + shift));
        onResize(Math.max(0.5, dragRef.current.startDuration - shift));
      }
    };
    const onMouseUp = () => {
      dragRef.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    onSelect();
  };

  const clipTypeLabel: Record<string, string> = {
    video: '🎬', audio: '🎵', text: '📝', effect: '✨', image: '🖼️',
  };

  return (
    <div
      className="absolute top-1 bottom-1 rounded-md overflow-visible select-none group"
      style={{
        left: `${left}px`,
        width: `${width}px`,
        background: `linear-gradient(135deg, ${color}cc, ${color}88)`,
        border: isSelected ? `2px solid ${color}` : `1px solid ${color}88`,
        boxShadow: isSelected ? `0 0 10px ${color}60` : undefined,
        cursor: 'grab',
        zIndex: isSelected ? 10 : 1,
      }}
      onMouseDown={e => startDrag(e, 'move')}
      onClick={e => e.stopPropagation()}
      onContextMenu={onContextMenu}
    >
      {/* Left resize handle */}
      <div
        className="absolute top-0 bottom-0 left-0 w-2 cursor-ew-resize z-10"
        style={{ background: `${color}` }}
        onMouseDown={e => startDrag(e, 'resize-left')}
      />
      {/* Right resize handle */}
      <div
        className="absolute top-0 bottom-0 right-0 w-2 cursor-ew-resize z-10"
        style={{ background: `${color}` }}
        onMouseDown={e => startDrag(e, 'resize-right')}
      />

      {/* Clip content */}
      <div className="flex items-center gap-1 px-2 h-full overflow-hidden pointer-events-none">
        <span className="text-xs">{clipTypeLabel[clip.type] || '▪'}</span>
        {width > 60 && (
          <span className="text-[9px] text-white font-medium truncate opacity-90">{clip.name}</span>
        )}
        {width > 100 && (
          <span className="text-[8px] text-white/50 ml-auto flex-shrink-0">{formatTime(clip.duration)}</span>
        )}
      </div>

      {/* Quick action buttons on hover */}
      {isSelected && (
        <div
          className="absolute -top-6 left-0 flex gap-0.5 z-20"
          style={{ pointerEvents: 'all' }}
        >
          <button
            onMouseDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onSplit(); }}
            className="w-5 h-5 rounded flex items-center justify-center bg-black/80 hover:bg-yellow-600 transition-colors"
            title="قص"
          >
            <Scissors size={9} className="text-white" />
          </button>
          <button
            onMouseDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onRemove(); }}
            className="w-5 h-5 rounded flex items-center justify-center bg-black/80 hover:bg-red-600 transition-colors"
            title="حذف"
          >
            <Trash2 size={9} className="text-white" />
          </button>
        </div>
      )}

      {/* Audio muted indicator */}
      {clip.audioMuted && (
        <div className="absolute bottom-0.5 right-0.5">
          <VolumeOff size={8} className="text-yellow-300 opacity-70" />
        </div>
      )}
    </div>
  );
}

// ─── Main Timeline ───────────────────────────────────────────────────────────
export default function Timeline() {
  const {
    project, currentTime, setCurrentTime, zoom, setZoom,
    addTrack, removeTrack, reorderTrack, toggleTrackMute, toggleTrackLock,
    selectedClipId, setSelectedClip, removeClip, splitClip, updateClip, addClip,
    reverseClip, mergeClips,
  } = useEditorStore();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; clip: Clip; trackId: string } | null>(null);
  const [trackCount, setTrackCount] = useState(project.tracks.length);

  const pixelsPerSecond = 50 * zoom;
  const totalWidth = Math.max(project.duration * pixelsPerSecond, 600);

  const handleRulerClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + (scrollRef.current?.scrollLeft || 0);
    const time = Math.max(0, Math.min(x / pixelsPerSecond, project.duration));
    setCurrentTime(time);
  }, [pixelsPerSecond, project.duration, setCurrentTime]);

  const playheadLeft = currentTime * pixelsPerSecond;

  const addNewTrack = () => {
    addTrack('video');
  };

  const handleClipContextMenu = (e: React.MouseEvent, clip: Clip, trackId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, clip, trackId });
  };

  const handleDuplicate = (clip: Clip, trackId: string) => {
    addClip(trackId, {
      ...clip,
      startTime: clip.startTime + clip.duration,
    });
  };

  const handleMoveTrack = (trackId: string, direction: 'up' | 'down') => {
    reorderTrack(trackId, direction);
  };

  const handleMuteAudio = (clipId: string) => {
    updateClip(clipId, { audioMuted: true } as Parameters<typeof updateClip>[1]);
  };

  return (
    <div
      className="flex flex-col border-t"
      style={{ height: '250px', minHeight: '250px', background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
      onClick={() => contextMenu && setContextMenu(null)}
    >
      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 border-b shrink-0"
        style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--secondary) / 0.4)' }}
      >
        <Layers size={12} className="text-[hsl(var(--muted-foreground))]" />
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
          {project.tracks.length} طبقة · {project.tracks.reduce((a, t) => a + t.clips.length, 0)} مقطع
        </span>

        {/* Add Track - Single unified button */}
        <button
          onClick={addNewTrack}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all hover:brightness-110"
          style={{
            background: 'hsl(var(--primary) / 0.2)',
            color: 'hsl(var(--primary))',
            border: '1px solid hsl(var(--primary) / 0.4)',
          }}
          title="أضف طبقة جديدة تقبل أي نوع من المقاطع"
        >
          <Plus size={10} />
          أضف طبقة
        </button>

        <div className="flex-1" />

        {/* Zoom */}
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom(zoom / 1.3)} className="p-1 rounded hover:bg-white/10" title="تصغير الزمن">
            <ZoomOut size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
          <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button onClick={() => setZoom(zoom * 1.3)} className="p-1 rounded hover:bg-white/10" title="تكبير الزمن">
            <ZoomIn size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
        </div>
      </div>

      {/* Timeline Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Fixed track headers */}
        <div className="w-[150px] shrink-0 border-l flex flex-col" style={{ borderColor: 'hsl(var(--border))' }}>
          {/* Ruler spacer */}
          <div className="h-7 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }} />
          {/* Track headers */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            {project.tracks.map((track, idx) => {
              const clipTypes = [...new Set(track.clips.map(c => c.type))];
              return (
                <div
                  key={track.id}
                  className="flex items-center gap-1 px-2 border-b"
                  style={{
                    height: `${track.height + 8}px`,
                    minHeight: `${track.height + 8}px`,
                    borderColor: 'hsl(var(--border))',
                    background: 'hsl(var(--secondary) / 0.6)',
                  }}
                >
                  {/* Color dot */}
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: track.clips[0]?.color || '#6366f1' }} />

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-medium truncate block">
                      طبقة {idx + 1}
                    </span>
                    {clipTypes.length > 0 && (
                      <span className="text-[8px] opacity-50 truncate block">
                        {clipTypes.map(t => ({ video: '🎬', audio: '🎵', text: '📝', effect: '✨', image: '🖼️' }[t] || '▪')).join(' ')}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-0.5 flex-shrink-0">
                    <button onClick={() => toggleTrackMute(track.id)} className="p-0.5 rounded hover:bg-white/10" title={track.muted ? 'إلغاء الكتم' : 'كتم'}>
                      {track.muted ? <VolumeX size={9} className="text-red-400" /> : <Volume2 size={9} className="text-[hsl(var(--muted-foreground))]" />}
                    </button>
                    <button onClick={() => toggleTrackLock(track.id)} className="p-0.5 rounded hover:bg-white/10" title={track.locked ? 'فك القفل' : 'قفل'}>
                      {track.locked ? <Lock size={9} className="text-yellow-400" /> : <Unlock size={9} className="text-[hsl(var(--muted-foreground))]" />}
                    </button>
                    <button onClick={() => removeTrack(track.id)} className="p-0.5 rounded hover:bg-red-500/20" title="حذف الطبقة">
                      <Trash2 size={9} className="text-[hsl(var(--muted-foreground))]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-x-auto overflow-y-auto scrollbar-thin relative"
        >
          <div style={{ width: `${totalWidth}px`, minWidth: '100%' }} className="relative">
            {/* Ruler */}
            <div
              className="h-7 sticky top-0 z-10 border-b cursor-pointer select-none"
              style={{
                borderColor: 'hsl(var(--border))',
                background: 'hsl(var(--secondary) / 0.8)',
                backdropFilter: 'blur(4px)',
              }}
              onClick={handleRulerClick}
            >
              {Array.from({ length: Math.ceil(project.duration / (zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1)) + 1 }).map((_, i) => {
                const step = zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1;
                const sec = i * step;
                if (sec > project.duration) return null;
                return (
                  <div key={i} className="absolute top-0 bottom-0 flex flex-col" style={{ left: `${sec * pixelsPerSecond}px` }}>
                    <div className="w-px h-3" style={{ background: 'hsl(var(--muted-foreground) / 0.4)' }} />
                    <span className="text-[9px] pl-0.5 text-[hsl(var(--muted-foreground))]">{formatTime(sec)}</span>
                  </div>
                );
              })}
            </div>

            {/* Tracks */}
            <div className="relative">
              {project.tracks.map((track) => (
                <div
                  key={track.id}
                  className="border-b relative"
                  style={{
                    height: `${track.height + 8}px`,
                    borderColor: 'hsl(var(--border))',
                    background: track.muted ? 'hsl(var(--muted) / 0.3)' : 'transparent',
                    backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.15) ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.15) ${pixelsPerSecond}px)`,
                  }}
                  onClick={() => setSelectedClip(null)}
                >
                  {track.clips.map(clip => (
                    <ClipBlock
                      key={clip.id}
                      clip={clip}
                      pixelsPerSecond={pixelsPerSecond}
                      isSelected={selectedClipId === clip.id}
                      onSelect={() => setSelectedClip(clip.id)}
                      onRemove={() => removeClip(clip.id)}
                      onSplit={() => splitClip(clip.id, currentTime)}
                      onMove={(newStart) => updateClip(clip.id, { startTime: newStart })}
                      onResize={(newDur) => updateClip(clip.id, { duration: newDur })}
                      onContextMenu={(e) => handleClipContextMenu(e, clip, track.id)}
                    />
                  ))}
                </div>
              ))}

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 z-20 pointer-events-none"
                style={{ left: `${playheadLeft}px` }}
              >
                <div className="w-px h-full" style={{ background: 'hsl(var(--primary))', boxShadow: '0 0 6px hsl(var(--primary))' }} />
                <div className="absolute -top-0 -translate-x-1/2 border-l-4 border-r-4 border-transparent" style={{ borderBottomColor: 'hsl(var(--primary))', borderBottomWidth: '8px' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (() => {
        // Find next clip on same track for merge
        const trackClips = project.tracks.find(t => t.id === contextMenu.trackId)?.clips ?? [];
        const sortedClips = [...trackClips].sort((a, b) => a.startTime - b.startTime);
        const idx = sortedClips.findIndex(c => c.id === contextMenu.clip.id);
        const nextClip = idx >= 0 && idx < sortedClips.length - 1 ? sortedClips[idx + 1] : null;
        return (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            clip={contextMenu.clip}
            onClose={() => setContextMenu(null)}
            onRemove={() => { removeClip(contextMenu.clip.id); setContextMenu(null); }}
            onSplit={() => { splitClip(contextMenu.clip.id, currentTime); setContextMenu(null); }}
            onDuplicate={() => { handleDuplicate(contextMenu.clip, contextMenu.trackId); setContextMenu(null); }}
            onMuteAudio={() => { handleMuteAudio(contextMenu.clip.id); setContextMenu(null); }}
            onMoveUp={() => { handleMoveTrack(contextMenu.trackId, 'up'); setContextMenu(null); }}
            onMoveDown={() => { handleMoveTrack(contextMenu.trackId, 'down'); setContextMenu(null); }}
            onReverse={() => { reverseClip(contextMenu.clip.id); setContextMenu(null); }}
            onMergeWithNext={nextClip ? () => { mergeClips(contextMenu.clip.id, nextClip.id); setContextMenu(null); } : null}
          />
        );
      })()}
    </div>
  );
}
