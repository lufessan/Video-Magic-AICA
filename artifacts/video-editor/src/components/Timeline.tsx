import { useState, useRef, useCallback, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { Clip, Track } from '../types/editor';
import {
  Plus, Lock, Unlock, Volume2, VolumeX, Trash2,
  Scissors, ZoomIn, ZoomOut, Layers, Copy, SplitSquareHorizontal,
  VolumeOff, Eye, EyeOff, Diamond, ArrowUp, ArrowDown, X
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
  const ms = Math.floor((s % 1) * 10);
  return `${m}:${sec.toString().padStart(2, '0')}.${ms}`;
};

// ─── Context Menu ────────────────────────────────────────────────────────────
interface ContextMenuProps {
  x: number; y: number; clip: Clip; onClose: () => void;
  onRemove: () => void; onSplit: () => void; onDuplicate: () => void;
  onMuteAudio: () => void; onMoveUp: () => void; onMoveDown: () => void;
  onReverse: () => void; onMergeWithNext: (() => void) | null;
}

function ContextMenu({ x, y, clip, onClose, onRemove, onSplit, onDuplicate, onMuteAudio, onMoveUp, onMoveDown, onReverse, onMergeWithNext }: ContextMenuProps) {
  useEffect(() => {
    const handler = () => onClose();
    window.addEventListener('click', handler);
    window.addEventListener('contextmenu', handler);
    return () => { window.removeEventListener('click', handler); window.removeEventListener('contextmenu', handler); };
  }, [onClose]);

  const items = [
    { icon: <Scissors size={11} />, label: 'قص من الرأس الحالي', onClick: onSplit },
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
      style={{ position: 'fixed', left: `${Math.min(x, window.innerWidth - 180)}px`, top: `${Math.min(y, window.innerHeight - 250)}px`, zIndex: 99999, background: 'rgba(10,10,20,0.98)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', minWidth: '175px', boxShadow: '0 12px 40px rgba(0,0,0,0.9)', padding: '4px' }}
      onClick={e => e.stopPropagation()} onContextMenu={e => e.preventDefault()}
    >
      <div className="px-3 py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <p className="text-[10px] font-semibold text-white truncate">{clip.name}</p>
        <p className="text-[9px] opacity-50 text-white mt-0.5">{formatTime(clip.startTime)} → {formatTime(clip.startTime + clip.duration)}</p>
      </div>
      <div className="py-1">
        {items.map((item, i) => (
          <button key={i} onClick={() => { item.onClick(); onClose(); }}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] hover:bg-white/8 transition-colors rounded-lg text-right"
            style={{ color: item.color || 'rgba(255,255,255,0.85)' }}>
            <span style={{ color: item.color || 'rgba(255,255,255,0.5)' }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Clip Block ──────────────────────────────────────────────────────────────
interface ClipBlockProps {
  clip: Clip;
  track: Track;
  pixelsPerSecond: number;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onSplit: () => void;
  onMove: (newStartTime: number) => void;
  onResize: (newDuration: number, newStart?: number) => void;
  onContextMenu: (e: React.MouseEvent) => void;
  onDragToTrack: (clipId: string, fromTrackId: string, pageY: number) => void;
  allTracks: Track[];
}

function ClipBlock({ clip, track, pixelsPerSecond, isSelected, onSelect, onRemove, onSplit, onMove, onResize, onContextMenu, onDragToTrack, allTracks }: ClipBlockProps) {
  const dragRef = useRef<{ type: 'move' | 'resize-left' | 'resize-right'; startX: number; startTime: number; startDuration: number; pageY: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const color = clip.color || CLIP_COLOR_MAP[clip.type] || '#6366f1';

  const left = clip.startTime * pixelsPerSecond;
  const width = Math.max(clip.duration * pixelsPerSecond, 16);

  const startDrag = (e: React.MouseEvent, type: 'move' | 'resize-left' | 'resize-right') => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = { type, startX: e.clientX, startTime: clip.startTime, startDuration: clip.duration, pageY: e.pageY };
    setIsDragging(true);
    onSelect();

    const onMouseMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dt = dx / pixelsPerSecond;
      if (dragRef.current.type === 'move') {
        onMove(Math.max(0, dragRef.current.startTime + dt));
        dragRef.current.pageY = ev.pageY;
      } else if (dragRef.current.type === 'resize-right') {
        onResize(Math.max(0.1, dragRef.current.startDuration + dt));
      } else {
        const shift = Math.min(dt, dragRef.current.startDuration - 0.1);
        onMove(Math.max(0, dragRef.current.startTime + shift));
        onResize(Math.max(0.1, dragRef.current.startDuration - shift), Math.max(0, dragRef.current.startTime + shift));
      }
    };

    const onMouseUp = (ev: MouseEvent) => {
      if (dragRef.current && dragRef.current.type === 'move') {
        const dy = Math.abs(ev.pageY - dragRef.current.pageY);
        if (dy > 20) {
          onDragToTrack(clip.id, track.id, ev.pageY);
        }
      }
      dragRef.current = null;
      setIsDragging(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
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
        background: isDragging
          ? `linear-gradient(135deg, ${color}ff, ${color}cc)`
          : `linear-gradient(135deg, ${color}cc, ${color}88)`,
        border: isSelected ? `2px solid ${color}` : `1px solid ${color}88`,
        boxShadow: isSelected ? `0 0 12px ${color}80` : isDragging ? `0 4px 20px ${color}60` : undefined,
        cursor: 'grab',
        zIndex: isDragging ? 50 : isSelected ? 10 : 1,
        opacity: clip.opacity !== undefined ? (clip.opacity / 100) * 0.3 + 0.7 : 1,
        transform: isDragging ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.1s, box-shadow 0.1s',
      }}
      onMouseDown={e => startDrag(e, 'move')}
      onClick={e => { e.stopPropagation(); onSelect(); }}
      onContextMenu={onContextMenu}
    >
      {/* Left resize handle */}
      <div className="absolute top-0 bottom-0 left-0 w-2 cursor-ew-resize z-10 rounded-l-md"
        style={{ background: `${color}dd` }}
        onMouseDown={e => startDrag(e, 'resize-left')} />
      {/* Right resize handle */}
      <div className="absolute top-0 bottom-0 right-0 w-2 cursor-ew-resize z-10 rounded-r-md"
        style={{ background: `${color}dd` }}
        onMouseDown={e => startDrag(e, 'resize-right')} />

      {/* Content */}
      <div className="flex items-center gap-1 px-3 h-full overflow-hidden pointer-events-none">
        <span className="text-xs flex-shrink-0">{clipTypeLabel[clip.type] || '▪'}</span>
        {width > 60 && (
          <span className="text-[9px] text-white font-medium truncate opacity-90">{clip.name}</span>
        )}
        {width > 120 && (
          <span className="text-[8px] text-white/50 ml-auto flex-shrink-0">{formatTime(clip.duration)}</span>
        )}
        {clip.reversed && width > 80 && <span className="text-[8px] text-purple-300 ml-1 flex-shrink-0">⟵</span>}
        {clip.speed && clip.speed !== 1 && width > 100 && <span className="text-[8px] text-cyan-300 flex-shrink-0">{clip.speed}x</span>}
      </div>

      {/* Quick actions on select */}
      {isSelected && (
        <div className="absolute -top-7 left-0 flex gap-0.5 z-20" style={{ pointerEvents: 'all' }}>
          <button onMouseDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onSplit(); }}
            className="w-6 h-6 rounded-md flex items-center justify-center bg-black/90 hover:bg-yellow-600 transition-colors border border-white/20" title="قص">
            <Scissors size={10} className="text-white" />
          </button>
          <button onMouseDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); onRemove(); }}
            className="w-6 h-6 rounded-md flex items-center justify-center bg-black/90 hover:bg-red-600 transition-colors border border-white/20" title="حذف">
            <Trash2 size={10} className="text-white" />
          </button>
        </div>
      )}

      {clip.audioMuted && (
        <div className="absolute bottom-0.5 right-2.5">
          <VolumeOff size={8} className="text-yellow-300 opacity-70" />
        </div>
      )}
    </div>
  );
}

// ─── Transition Marker ────────────────────────────────────────────────────────
interface TransitionMarkerProps {
  clip: Clip;
  pixelsPerSecond: number;
  trackHeight: number;
  onRemove: () => void;
}

function TransitionMarker({ clip, pixelsPerSecond, trackHeight, onRemove }: TransitionMarkerProps) {
  if (!clip.transitionOut) return null;
  const tr = clip.transitionOut;
  // Marker sits at the END of the clip, spanning half the transition duration on each side
  const centerX = (clip.startTime + clip.duration) * pixelsPerSecond;
  const halfW = Math.max((tr.duration / 2) * pixelsPerSecond, 20);
  const markerW = halfW * 2;
  const markerH = trackHeight - 8;
  const color = tr.color || '#f59e0b';

  return (
    <div
      className="absolute flex flex-col items-center justify-center group select-none"
      style={{
        left: `${centerX - halfW}px`,
        top: '4px',
        width: `${markerW}px`,
        height: `${markerH}px`,
        zIndex: 20,
        pointerEvents: 'all',
        cursor: 'default',
      }}
      title={`انتقال: ${tr.name} (${tr.duration}ث)`}
    >
      {/* Diamond / rhombus shape */}
      <div
        style={{
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, ${color}55, ${color}33)`,
          border: `2px solid ${color}cc`,
          borderRadius: '6px',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(2px)',
        }}
      />
      {/* Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-[8px] font-bold" style={{ color, textShadow: '0 0 4px rgba(0,0,0,0.9)' }}>
          {tr.icon || '⧫'}
        </span>
        {markerW > 50 && (
          <span className="text-[7px] font-medium mt-0.5 truncate px-1" style={{ color: `${color}ee`, maxWidth: `${markerW - 4}px`, textShadow: '0 0 4px rgba(0,0,0,0.9)' }}>
            {tr.name}
          </span>
        )}
      </div>
      {/* Remove button on hover */}
      <button
        className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold items-center justify-center hidden group-hover:flex z-30 hover:bg-red-600"
        onClick={e => { e.stopPropagation(); onRemove(); }}
        title="حذف الانتقال"
      >✕</button>
    </div>
  );
}

// ─── Main Timeline ────────────────────────────────────────────────────────────
export default function Timeline() {
  const {
    project, currentTime, setCurrentTime, zoom, setZoom, isPlaying,
    addTrack, removeTrack, toggleTrackMute, toggleTrackLock, toggleTrackVisible,
    selectedClipId, setSelectedClip, removeClip, splitClip, updateClip, addClip,
    reverseClip, mergeClips, duplicateClip, moveClipToTrack, keyframes,
  } = useEditorStore();

  const scrollRef = useRef<HTMLDivElement>(null);
  const playheadDragRef = useRef<{ startX: number; startTime: number } | null>(null);
  const regionDragRef = useRef<{ startX: number; startTime: number; scrollLeft: number } | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; clip: Clip; trackId: string } | null>(null);
  const [isDraggingPlayhead, setIsDraggingPlayhead] = useState(false);
  const [regionIn, setRegionIn] = useState<number | null>(null);
  const [regionOut, setRegionOut] = useState<number | null>(null);
  const [isDraggingRegion, setIsDraggingRegion] = useState(false);

  const pixelsPerSecond = 50 * zoom;
  const totalWidth = Math.max(project.duration * pixelsPerSecond + 200, 800);

  // Auto-scroll to follow playhead during playback
  useEffect(() => {
    if (!isPlaying || !scrollRef.current) return;
    const playheadPx = currentTime * pixelsPerSecond;
    const scrollEl = scrollRef.current;
    const { scrollLeft, clientWidth } = scrollEl;
    
    if (playheadPx > scrollLeft + clientWidth - 100) {
      scrollEl.scrollLeft = playheadPx - 100;
    } else if (playheadPx < scrollLeft + 50) {
      scrollEl.scrollLeft = Math.max(0, playheadPx - 50);
    }
  }, [currentTime, isPlaying, pixelsPerSecond]);

  const handleRulerClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + (scrollRef.current?.scrollLeft || 0);
    const time = Math.max(0, Math.min(x / pixelsPerSecond, project.duration));
    setCurrentTime(time);
  }, [pixelsPerSecond, project.duration, setCurrentTime]);

  const handlePlayheadDragStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    playheadDragRef.current = { startX: e.clientX, startTime: currentTime };
    setIsDraggingPlayhead(true);

    const onMouseMove = (ev: MouseEvent) => {
      if (!playheadDragRef.current) return;
      const dx = ev.clientX - playheadDragRef.current.startX;
      const dt = dx / pixelsPerSecond;
      const newTime = Math.max(0, Math.min(playheadDragRef.current.startTime + dt, project.duration));
      setCurrentTime(newTime);
    };

    const onMouseUp = () => {
      playheadDragRef.current = null;
      setIsDraggingPlayhead(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [currentTime, pixelsPerSecond, project.duration, setCurrentTime]);

  const handleDragToTrack = useCallback((clipId: string, fromTrackId: string, pageY: number) => {
    const trackEls = document.querySelectorAll('[data-track-id]');
    let targetTrackId: string | null = null;
    
    trackEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (pageY >= rect.top && pageY <= rect.bottom) {
        targetTrackId = el.getAttribute('data-track-id');
      }
    });

    if (targetTrackId && targetTrackId !== fromTrackId) {
      moveClipToTrack(clipId, fromTrackId, targetTrackId);
    }
  }, [moveClipToTrack]);

  const playheadLeft = currentTime * pixelsPerSecond;

  const handleClipContextMenu = (e: React.MouseEvent, clip: Clip, trackId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, clip, trackId });
  };

  const handleDuplicate = (clip: Clip, trackId: string) => {
    addClip(trackId, { ...clip, startTime: clip.startTime + clip.duration });
  };

  // Move a specific CLIP to an adjacent track (above or below)
  const handleMoveClipToAdjacentTrack = useCallback((clipId: string, fromTrackId: string, direction: 'up' | 'down') => {
    const tracks = project.tracks;
    const fromIdx = tracks.findIndex(t => t.id === fromTrackId);
    if (fromIdx === -1) return;
    const targetIdx = direction === 'up' ? fromIdx - 1 : fromIdx + 1;
    if (targetIdx < 0 || targetIdx >= tracks.length) {
      // No adjacent track — create one and move there
      addTrack('video');
      const newTracks = useEditorStore.getState().project.tracks;
      const newTrack = direction === 'up' ? newTracks[0] : newTracks[newTracks.length - 1];
      if (newTrack) moveClipToTrack(clipId, fromTrackId, newTrack.id);
      return;
    }
    const targetTrack = tracks[targetIdx];
    moveClipToTrack(clipId, fromTrackId, targetTrack.id);
  }, [project.tracks, addTrack, moveClipToTrack]);

  const handleMuteAudio = (clipId: string) => {
    updateClip(clipId, { audioMuted: true } as Parameters<typeof updateClip>[1]);
  };

  // Delete all clips (or portions) that fall within [regionIn, regionOut]
  const handleDeleteRegion = useCallback(() => {
    if (regionIn === null || regionOut === null) return;
    const rIn = Math.min(regionIn, regionOut);
    const rOut = Math.max(regionIn, regionOut);
    const { updateClip: uc, removeClip: rc } = useEditorStore.getState();

    project.tracks.forEach(track => {
      track.clips.forEach(clip => {
        const cStart = clip.startTime;
        const cEnd = clip.startTime + clip.duration;

        // Clip fully inside region → delete
        if (cStart >= rIn && cEnd <= rOut) {
          rc(clip.id);
          return;
        }
        // Clip fully outside region → keep
        if (cEnd <= rIn || cStart >= rOut) return;

        // Clip starts before region and ends inside → trim end
        if (cStart < rIn && cEnd > rIn && cEnd <= rOut) {
          uc(clip.id, { duration: rIn - cStart } as Parameters<typeof updateClip>[1]);
          return;
        }
        // Clip starts inside region and ends after → trim start
        if (cStart >= rIn && cStart < rOut && cEnd > rOut) {
          uc(clip.id, { startTime: rOut, duration: cEnd - rOut } as Parameters<typeof updateClip>[1]);
          return;
        }
        // Clip spans the whole region → split: keep left and right parts, remove middle
        if (cStart < rIn && cEnd > rOut) {
          // Left part: trim
          uc(clip.id, { duration: rIn - cStart } as Parameters<typeof updateClip>[1]);
          // Right part: add new clip
          addClip(track.id, { ...clip, startTime: rOut, duration: cEnd - rOut });
        }
      });
    });
    // Clear selection
    setRegionIn(null);
    setRegionOut(null);
  }, [regionIn, regionOut, project.tracks, updateClip, removeClip, addClip]);

  // Region drag on timeline body (Shift+drag)
  const handleTimelineBodyMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const scrollLeft = scrollRef.current?.scrollLeft || 0;
    const x = e.clientX - rect.left + scrollLeft;
    const time = Math.max(0, x / pixelsPerSecond);
    setRegionIn(time);
    setRegionOut(time);
    regionDragRef.current = { startX: e.clientX, startTime: time, scrollLeft };
    setIsDraggingRegion(true);

    const onMouseMove = (ev: MouseEvent) => {
      if (!regionDragRef.current) return;
      const dx = ev.clientX - regionDragRef.current.startX;
      const dt = dx / pixelsPerSecond;
      const newTime = Math.max(0, regionDragRef.current.startTime + dt);
      if (dt < 0) { setRegionIn(newTime); setRegionOut(regionDragRef.current.startTime); }
      else { setRegionIn(regionDragRef.current.startTime); setRegionOut(newTime); }
    };
    const onMouseUp = () => {
      regionDragRef.current = null;
      setIsDraggingRegion(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [pixelsPerSecond]);

  const clearRegion = () => { setRegionIn(null); setRegionOut(null); };

  const addNewTrack = () => { addTrack('video'); };

  const selectedClipKFs = selectedClipId
    ? keyframes.filter(kf => kf.clipId === selectedClipId)
    : [];

  return (
    <div
      className="flex flex-col border-t"
      style={{ height: '260px', minHeight: '260px', background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
      onClick={() => contextMenu && setContextMenu(null)}
    >
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b shrink-0"
        style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--secondary) / 0.4)' }}>
        <Layers size={12} className="text-[hsl(var(--muted-foreground))]" />
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
          {project.tracks.length} طبقة · {project.tracks.reduce((a, t) => a + t.clips.length, 0)} مقطع
        </span>

        <button onClick={addNewTrack}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all hover:brightness-110"
          style={{ background: 'hsl(var(--primary) / 0.2)', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--primary) / 0.4)' }}
          title="أضف طبقة جديدة">
          <Plus size={10} /> أضف طبقة
        </button>

        {/* Split at playhead */}
        <button
          onClick={() => selectedClipId && splitClip(selectedClipId, currentTime)}
          disabled={!selectedClipId}
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all"
          style={{
            background: selectedClipId ? 'rgba(251,191,36,0.15)' : 'hsl(var(--secondary))',
            color: selectedClipId ? '#fbbf24' : 'hsl(var(--muted-foreground))',
            border: `1px solid ${selectedClipId ? '#fbbf2440' : 'transparent'}`,
            opacity: selectedClipId ? 1 : 0.5,
          }}
          title="قص المقطع المحدد عند رأس التشغيل">
          <Scissors size={10} /> قص
        </button>

        {/* Add Keyframe button */}
        <button
          onClick={() => {
            if (!selectedClipId) return;
            const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
            if (!clip) return;
            const clipTime = currentTime - clip.startTime;
            const { addKeyframe } = useEditorStore.getState();
            addKeyframe(selectedClipId, 'opacity', clipTime, clip.opacity ?? 100);
          }}
          disabled={!selectedClipId}
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all"
          style={{
            background: selectedClipId ? 'rgba(245,158,11,0.15)' : 'hsl(var(--secondary))',
            color: selectedClipId ? '#f59e0b' : 'hsl(var(--muted-foreground))',
            border: `1px solid ${selectedClipId ? '#f59e0b40' : 'transparent'}`,
            opacity: selectedClipId ? 1 : 0.5,
          }}
          title="أضف كي فريم عند الوقت الحالي للمقطع المحدد">
          <Diamond size={10} /> كي فريم
        </button>

        {/* Move selected clip up/down */}
        {selectedClipId && (() => {
          const selTrackId = project.tracks.find(t => t.clips.some(c => c.id === selectedClipId))?.id;
          return selTrackId ? (
            <>
              <button
                onClick={() => handleMoveClipToAdjacentTrack(selectedClipId, selTrackId, 'up')}
                className="flex items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-medium transition-all hover:bg-white/10"
                style={{ color: '#818cf8', border: '1px solid #818cf830' }}
                title="نقل المقطع للطبقة أعلاه">
                <ArrowUp size={10} /> أعلى
              </button>
              <button
                onClick={() => handleMoveClipToAdjacentTrack(selectedClipId, selTrackId, 'down')}
                className="flex items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-medium transition-all hover:bg-white/10"
                style={{ color: '#818cf8', border: '1px solid #818cf830' }}
                title="نقل المقطع للطبقة أسفله">
                <ArrowDown size={10} /> أسفل
              </button>
            </>
          ) : null;
        })()}

        {/* Region select & delete */}
        <div className="flex items-center gap-1 border-r border-l px-2" style={{ borderColor: 'hsl(var(--border))' }}>
          <span className="text-[9px] text-[hsl(var(--muted-foreground))] opacity-60">منطقة:</span>
          <button
            onClick={() => setRegionIn(currentTime)}
            className="px-1.5 py-0.5 rounded text-[9px] font-mono transition-all hover:bg-white/10"
            style={{ color: regionIn !== null ? '#f59e0b' : 'hsl(var(--muted-foreground))', border: `1px solid ${regionIn !== null ? '#f59e0b50' : 'transparent'}` }}
            title="ضبط نقطة البداية عند الرأس الحالي (I)">
            I {regionIn !== null ? formatTime(regionIn) : '--'}
          </button>
          <button
            onClick={() => setRegionOut(currentTime)}
            className="px-1.5 py-0.5 rounded text-[9px] font-mono transition-all hover:bg-white/10"
            style={{ color: regionOut !== null ? '#f59e0b' : 'hsl(var(--muted-foreground))', border: `1px solid ${regionOut !== null ? '#f59e0b50' : 'transparent'}` }}
            title="ضبط نقطة النهاية عند الرأس الحالي (O)">
            O {regionOut !== null ? formatTime(regionOut) : '--'}
          </button>
          {(regionIn !== null || regionOut !== null) && (
            <>
              <button
                onClick={handleDeleteRegion}
                disabled={regionIn === null || regionOut === null}
                className="flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-medium transition-all hover:brightness-110"
                style={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444', border: '1px solid #ef444440' }}
                title="حذف كل المقاطع داخل المنطقة المحددة">
                <Trash2 size={9} /> حذف المنطقة
              </button>
              <button onClick={clearRegion} className="p-0.5 rounded hover:bg-white/10" title="إلغاء التحديد">
                <X size={10} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            </>
          )}
        </div>

        <div className="flex-1" />

        {/* Current time display */}
        <div className="font-mono text-[10px] px-2 py-0.5 rounded"
          style={{ background: isDraggingPlayhead ? 'hsl(var(--primary) / 0.3)' : 'hsl(var(--secondary))', color: isDraggingPlayhead ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}>
          {formatTime(currentTime)}
        </div>

        {/* Zoom */}
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom(zoom / 1.3)} className="p-1 rounded hover:bg-white/10">
            <ZoomOut size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
          <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button onClick={() => setZoom(zoom * 1.3)} className="p-1 rounded hover:bg-white/10">
            <ZoomIn size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
        </div>
      </div>

      {/* Timeline Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Fixed track headers */}
        <div className="w-[155px] shrink-0 border-l flex flex-col" style={{ borderColor: 'hsl(var(--border))' }}>
          {/* Ruler spacer */}
          <div className="h-7 border-b shrink-0 flex items-center px-2" style={{ borderColor: 'hsl(var(--border))' }}>
            <span className="text-[8px] text-[hsl(var(--muted-foreground))] opacity-60">طبقات</span>
          </div>
          {/* Track headers */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            {project.tracks.map((track, idx) => {
              const clipTypes = [...new Set(track.clips.map(c => c.type))];
              const isVisible = track.visible !== false;
              return (
                <div
                  key={track.id}
                  className="flex items-center gap-1 px-1.5 border-b"
                  style={{
                    height: `${track.height + 8}px`,
                    minHeight: `${track.height + 8}px`,
                    borderColor: 'hsl(var(--border))',
                    background: 'hsl(var(--secondary) / 0.5)',
                    opacity: isVisible ? 1 : 0.4,
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: track.clips[0]?.color || '#6366f1' }} />
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-medium truncate block">طبقة {idx + 1}</span>
                    {clipTypes.length > 0 && (
                      <span className="text-[7px] opacity-50 truncate block">
                        {clipTypes.map(t => ({ video: '🎬', audio: '🎵', text: '📝', effect: '✨', image: '🖼️' }[t] || '▪')).join(' ')}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-0.5 flex-shrink-0">
                    <button onClick={() => toggleTrackVisible(track.id)} className="p-0.5 rounded hover:bg-white/10" title={isVisible ? 'إخفاء' : 'إظهار'}>
                      {isVisible ? <Eye size={8} className="text-[hsl(var(--muted-foreground))]" /> : <EyeOff size={8} className="text-[hsl(var(--muted-foreground))]" />}
                    </button>
                    <button onClick={() => toggleTrackMute(track.id)} className="p-0.5 rounded hover:bg-white/10" title={track.muted ? 'إلغاء الكتم' : 'كتم'}>
                      {track.muted ? <VolumeX size={8} className="text-red-400" /> : <Volume2 size={8} className="text-[hsl(var(--muted-foreground))]" />}
                    </button>
                    <button onClick={() => toggleTrackLock(track.id)} className="p-0.5 rounded hover:bg-white/10" title={track.locked ? 'فك القفل' : 'قفل'}>
                      {track.locked ? <Lock size={8} className="text-yellow-400" /> : <Unlock size={8} className="text-[hsl(var(--muted-foreground))]" />}
                    </button>
                    <button onClick={() => removeTrack(track.id)} className="p-0.5 rounded hover:bg-red-500/20" title="حذف الطبقة">
                      <Trash2 size={8} className="text-[hsl(var(--muted-foreground))]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scrollable content */}
        <div ref={scrollRef} className="flex-1 overflow-x-auto overflow-y-auto scrollbar-thin relative">
          <div style={{ width: `${totalWidth}px`, minWidth: '100%' }} className="relative">
            {/* Ruler */}
            <div
              className="h-7 sticky top-0 z-10 border-b cursor-pointer select-none"
              style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--secondary) / 0.8)', backdropFilter: 'blur(4px)' }}
              onClick={handleRulerClick}
            >
              {Array.from({ length: Math.ceil(project.duration / (zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1)) + 1 }).map((_, i) => {
                const step = zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1;
                const sec = i * step;
                if (sec > project.duration) return null;
                return (
                  <div key={i} className="absolute top-0 bottom-0 flex flex-col" style={{ left: `${sec * pixelsPerSecond}px` }}>
                    <div className="w-px h-2.5" style={{ background: 'hsl(var(--muted-foreground) / 0.4)' }} />
                    <span className="text-[9px] pl-0.5 text-[hsl(var(--muted-foreground))]">{formatTime(sec)}</span>
                  </div>
                );
              })}

              {/* Ruler playhead indicator */}
              <div
                className="absolute top-0 h-full flex flex-col items-center"
                style={{ left: `${playheadLeft}px`, transform: 'translateX(-50%)', zIndex: 20 }}
              >
                {/* Triangle head - DRAGGABLE */}
                <div
                  onMouseDown={handlePlayheadDragStart}
                  className="w-0 h-0 cursor-col-resize flex-shrink-0"
                  style={{
                    borderLeft: '6px solid transparent',
                    borderRight: '6px solid transparent',
                    borderTop: `10px solid hsl(var(--primary))`,
                    filter: isDraggingPlayhead ? `drop-shadow(0 0 6px hsl(var(--primary)))` : undefined,
                    cursor: 'col-resize',
                  }}
                  title="اسحب لتغيير موضع التشغيل"
                />
              </div>
            </div>

            {/* Tracks */}
            <div className="relative" onMouseDown={handleTimelineBodyMouseDown}>
              {/* Region selection overlay */}
              {regionIn !== null && regionOut !== null && (() => {
                const rLeft = Math.min(regionIn, regionOut) * pixelsPerSecond;
                const rRight = Math.max(regionIn, regionOut) * pixelsPerSecond;
                const rWidth = rRight - rLeft;
                const totalH = project.tracks.reduce((a, t) => a + t.height + 8, 0);
                return rWidth > 2 ? (
                  <div
                    className="absolute top-0 z-30 pointer-events-none"
                    style={{
                      left: `${rLeft}px`, width: `${rWidth}px`, height: `${totalH}px`,
                      background: isDraggingRegion ? 'rgba(251,191,36,0.15)' : 'rgba(239,68,68,0.12)',
                      border: `1px solid ${isDraggingRegion ? 'rgba(251,191,36,0.5)' : 'rgba(239,68,68,0.4)'}`,
                      borderRadius: '2px',
                    }}
                  >
                    {/* Left edge */}
                    <div className="absolute top-0 bottom-0 left-0 w-0.5" style={{ background: isDraggingRegion ? '#fbbf24' : '#ef4444' }} />
                    {/* Right edge */}
                    <div className="absolute top-0 bottom-0 right-0 w-0.5" style={{ background: isDraggingRegion ? '#fbbf24' : '#ef4444' }} />
                    {/* Label */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[8px] font-bold whitespace-nowrap"
                      style={{ background: isDraggingRegion ? '#fbbf24' : '#ef4444', color: '#000' }}>
                      {formatTime(Math.abs(regionOut - regionIn))}
                    </div>
                  </div>
                ) : null;
              })()}
              {/* Region In marker */}
              {regionIn !== null && (
                <div className="absolute top-0 z-25 pointer-events-none" style={{ left: `${regionIn * pixelsPerSecond}px`, width: '2px', height: '100%', background: '#f59e0b', opacity: 0.9 }}>
                  <div className="absolute top-0 left-0 text-[7px] font-bold px-0.5" style={{ background: '#f59e0b', color: '#000' }}>I</div>
                </div>
              )}
              {/* Region Out marker */}
              {regionOut !== null && (
                <div className="absolute top-0 z-25 pointer-events-none" style={{ left: `${regionOut * pixelsPerSecond}px`, width: '2px', height: '100%', background: '#f59e0b', opacity: 0.9 }}>
                  <div className="absolute top-0 left-0 text-[7px] font-bold px-0.5" style={{ background: '#f59e0b', color: '#000' }}>O</div>
                </div>
              )}

              {project.tracks.map((track) => (
                <div
                  key={track.id}
                  data-track-id={track.id}
                  className="border-b relative"
                  style={{
                    height: `${track.height + 8}px`,
                    borderColor: 'hsl(var(--border))',
                    background: track.muted ? 'hsl(var(--muted) / 0.3)' : 'transparent',
                    backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.15) ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.15) ${pixelsPerSecond}px)`,
                    opacity: track.visible !== false ? 1 : 0.3,
                  }}
                  onClick={() => setSelectedClip(null)}
                >
                  {track.clips.map(clip => (
                    <ClipBlock
                      key={clip.id}
                      clip={clip}
                      track={track}
                      allTracks={project.tracks}
                      pixelsPerSecond={pixelsPerSecond}
                      isSelected={selectedClipId === clip.id}
                      onSelect={() => setSelectedClip(clip.id)}
                      onRemove={() => removeClip(clip.id)}
                      onSplit={() => splitClip(clip.id, currentTime)}
                      onMove={(newStart) => updateClip(clip.id, { startTime: Math.max(0, newStart) })}
                      onResize={(newDur, newStart) => {
                        const updates: Parameters<typeof updateClip>[1] = { duration: Math.max(0.1, newDur) };
                        if (newStart !== undefined) updates.startTime = newStart;
                        updateClip(clip.id, updates);
                      }}
                      onContextMenu={(e) => handleClipContextMenu(e, clip, track.id)}
                      onDragToTrack={handleDragToTrack}
                    />
                  ))}
                  {/* Transition markers — rendered per clip that has transitionOut */}
                  {track.clips.filter(c => c.transitionOut).map(clip => (
                    <TransitionMarker
                      key={`tr-${clip.id}`}
                      clip={clip}
                      pixelsPerSecond={pixelsPerSecond}
                      trackHeight={track.height + 8}
                      onRemove={() => updateClip(clip.id, { transitionOut: undefined } as Parameters<typeof updateClip>[1])}
                    />
                  ))}
                </div>
              ))}

              {/* Keyframe markers for selected clip */}
              {selectedClipKFs.length > 0 && (() => {
                const selClip = project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId);
                if (!selClip) return null;
                const trackIdx = project.tracks.findIndex(t => t.clips.some(c => c.id === selectedClipId));
                if (trackIdx === -1) return null;
                const trackTop = project.tracks.slice(0, trackIdx).reduce((a, t) => a + t.height + 8, 0);
                const trackH = project.tracks[trackIdx].height + 8;

                return (
                  <div className="absolute pointer-events-none" style={{ top: trackTop, height: trackH, left: 0, right: 0 }}>
                    {selectedClipKFs.map(kf => {
                      const kfLeft = (selClip.startTime + kf.time) * pixelsPerSecond;
                      return (
                        <div key={kf.id} className="absolute flex flex-col items-center" style={{ left: kfLeft, top: 0, height: '100%', transform: 'translateX(-50%)' }}>
                          <div className="w-px h-full opacity-40" style={{ background: '#f59e0b' }} />
                          <div className="absolute top-1/2 -translate-y-1/2" style={{ transform: 'translateX(-50%) translateY(-50%) rotate(45deg)', width: 6, height: 6, background: '#f59e0b', border: '1px solid #92400e' }} />
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {/* Main playhead line */}
              <div
                className="absolute top-0 bottom-0 z-20 pointer-events-none"
                style={{ left: `${playheadLeft}px` }}
              >
                <div
                  className="w-px h-full"
                  style={{
                    background: `hsl(var(--primary))`,
                    boxShadow: `0 0 8px hsl(var(--primary))`,
                    opacity: isDraggingPlayhead ? 1 : 0.8,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu && (() => {
        const trackClips = project.tracks.find(t => t.id === contextMenu.trackId)?.clips ?? [];
        const sortedClips = [...trackClips].sort((a, b) => a.startTime - b.startTime);
        const idx = sortedClips.findIndex(c => c.id === contextMenu.clip.id);
        const nextClip = idx >= 0 && idx < sortedClips.length - 1 ? sortedClips[idx + 1] : null;
        return (
          <ContextMenu
            x={contextMenu.x} y={contextMenu.y} clip={contextMenu.clip}
            onClose={() => setContextMenu(null)}
            onRemove={() => { removeClip(contextMenu.clip.id); setContextMenu(null); }}
            onSplit={() => { splitClip(contextMenu.clip.id, currentTime); setContextMenu(null); }}
            onDuplicate={() => { handleDuplicate(contextMenu.clip, contextMenu.trackId); setContextMenu(null); }}
            onMuteAudio={() => { handleMuteAudio(contextMenu.clip.id); setContextMenu(null); }}
            onMoveUp={() => { handleMoveClipToAdjacentTrack(contextMenu.clip.id, contextMenu.trackId, 'up'); setContextMenu(null); }}
            onMoveDown={() => { handleMoveClipToAdjacentTrack(contextMenu.clip.id, contextMenu.trackId, 'down'); setContextMenu(null); }}
            onReverse={() => { reverseClip(contextMenu.clip.id); setContextMenu(null); }}
            onMergeWithNext={nextClip ? () => { mergeClips(contextMenu.clip.id, nextClip.id); setContextMenu(null); } : null}
          />
        );
      })()}
    </div>
  );
}
