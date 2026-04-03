import { useState, useRef, useCallback, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { TrackType, Clip } from '../types/editor';
import {
  Plus, Lock, Unlock, Volume2, VolumeX, Trash2,
  Video, Music, Type, Sparkles, Image,
  Scissors, ZoomIn, ZoomOut
} from 'lucide-react';

const TRACK_TYPE_ICONS: Record<TrackType, React.ReactNode> = {
  video: <Video size={11} />,
  audio: <Music size={11} />,
  text: <Type size={11} />,
  effect: <Sparkles size={11} />,
  image: <Image size={11} />,
};

const TRACK_TYPE_COLORS: Record<TrackType, string> = {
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

interface ClipBlockProps {
  clip: Clip;
  pixelsPerSecond: number;
  trackColor: string;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onSplit: () => void;
  onMove: (newStartTime: number) => void;
  onResize: (newDuration: number) => void;
}

function ClipBlock({
  clip, pixelsPerSecond, trackColor, isSelected,
  onSelect, onRemove, onSplit, onMove, onResize,
}: ClipBlockProps) {
  const dragRef = useRef<{ type: 'move' | 'resize-left' | 'resize-right'; startX: number; startTime: number; startDuration: number } | null>(null);

  const left = clip.startTime * pixelsPerSecond;
  const width = Math.max(clip.duration * pixelsPerSecond, 16);

  const startDrag = (e: React.MouseEvent, type: 'move' | 'resize-left' | 'resize-right') => {
    e.stopPropagation();
    e.preventDefault();
    dragRef.current = {
      type,
      startX: e.clientX,
      startTime: clip.startTime,
      startDuration: clip.duration,
    };

    const onMouseMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dt = dx / pixelsPerSecond;

      if (dragRef.current.type === 'move') {
        const newStart = Math.max(0, dragRef.current.startTime + dt);
        onMove(newStart);
      } else if (dragRef.current.type === 'resize-right') {
        const newDur = Math.max(0.5, dragRef.current.startDuration + dt);
        onResize(newDur);
      } else if (dragRef.current.type === 'resize-left') {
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

  return (
    <div
      className="absolute top-1 bottom-1 rounded-md overflow-visible select-none group"
      style={{
        left: `${left}px`,
        width: `${width}px`,
        background: `linear-gradient(135deg, ${clip.color || trackColor}cc, ${clip.color || trackColor}88)`,
        border: isSelected ? `2px solid ${clip.color || trackColor}` : `1px solid ${clip.color || trackColor}88`,
        boxShadow: isSelected ? `0 0 10px ${clip.color || trackColor}60` : undefined,
        cursor: 'grab',
        zIndex: isSelected ? 10 : 1,
      }}
      onMouseDown={(e) => startDrag(e, 'move')}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
    >
      {/* Left resize handle */}
      <div
        className="absolute left-0 top-0 bottom-0 w-2 cursor-w-resize z-20"
        style={{ background: 'rgba(255,255,255,0.1)' }}
        onMouseDown={(e) => startDrag(e, 'resize-left')}
      />
      {/* Right resize handle */}
      <div
        className="absolute right-0 top-0 bottom-0 w-2 cursor-e-resize z-20"
        style={{ background: 'rgba(255,255,255,0.1)' }}
        onMouseDown={(e) => startDrag(e, 'resize-right')}
      />

      {/* Content */}
      <div className="h-full flex items-center px-2 gap-1 overflow-hidden pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />
        <span className="text-[9px] text-white/90 font-medium truncate">{clip.name}</span>
        {clip.type === 'audio' && (
          <div className="flex items-end gap-px h-3 mr-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="w-px rounded-full bg-white/50" style={{ height: `${(Math.sin(i * 1.2) + 1) * 5 + 2}px` }} />
            ))}
          </div>
        )}
      </div>

      {/* Actions on select */}
      {isSelected && (
        <div className="absolute -top-6 left-0 flex gap-0.5 z-30 pointer-events-auto">
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onSplit(); }}
            className="w-5 h-5 rounded flex items-center justify-center bg-black/70 hover:bg-black transition-colors"
            title="قص"
          >
            <Scissors size={9} className="text-white" />
          </button>
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            className="w-5 h-5 rounded flex items-center justify-center bg-black/70 hover:bg-red-600 transition-colors"
            title="حذف"
          >
            <Trash2 size={9} className="text-white" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Timeline() {
  const {
    project, currentTime, setCurrentTime, zoom, setZoom,
    addTrack, removeTrack, toggleTrackMute, toggleTrackLock,
    selectedClipId, setSelectedClip, removeClip, splitClip, updateClip,
  } = useEditorStore();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [headerScrollTop, setHeaderScrollTop] = useState(0);

  const pixelsPerSecond = 50 * zoom;
  const totalWidth = Math.max(project.duration * pixelsPerSecond, 600);

  const handleRulerClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + (scrollRef.current?.scrollLeft || 0);
    const time = Math.max(0, Math.min(x / pixelsPerSecond, project.duration));
    setCurrentTime(time);
  }, [pixelsPerSecond, project.duration, setCurrentTime]);

  const playheadLeft = currentTime * pixelsPerSecond;

  const TRACK_BUTTON_TYPES: { type: TrackType; label: string }[] = [
    { type: 'video', label: 'فيديو' },
    { type: 'audio', label: 'صوت' },
    { type: 'text', label: 'نص' },
    { type: 'effect', label: 'تأثير' },
    { type: 'image', label: 'صورة' },
  ];

  return (
    <div
      className="flex flex-col border-t"
      style={{ height: '240px', background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
    >
      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 border-b shrink-0"
        style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--secondary) / 0.4)' }}
      >
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">إضافة طبقة:</span>
        {TRACK_BUTTON_TYPES.map(({ type, label }) => (
          <button
            key={type}
            onClick={() => addTrack(type)}
            className="flex items-center gap-1 px-2 py-1 rounded text-[10px] transition-all hover:brightness-110"
            style={{
              background: `${TRACK_TYPE_COLORS[type]}30`,
              color: TRACK_TYPE_COLORS[type],
              border: `1px solid ${TRACK_TYPE_COLORS[type]}50`,
            }}
          >
            <Plus size={9} />
            {TRACK_TYPE_ICONS[type]}
            {label}
          </button>
        ))}

        <div className="flex-1" />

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
        <div className="w-[140px] shrink-0 border-l flex flex-col" style={{ borderColor: 'hsl(var(--border))' }}>
          {/* Ruler spacer */}
          <div className="h-7 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }} />
          {/* Track headers scrolls with content */}
          <div className="flex-1 overflow-hidden">
            {project.tracks.map(track => (
              <div
                key={track.id}
                className="flex items-center gap-1 px-2 border-b"
                style={{
                  height: `${track.height + 8}px`,
                  borderColor: 'hsl(var(--border))',
                  background: 'hsl(var(--secondary) / 0.6)',
                  minHeight: `${track.height + 8}px`,
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: TRACK_TYPE_COLORS[track.type] }} />
                <span style={{ color: TRACK_TYPE_COLORS[track.type] }}>{TRACK_TYPE_ICONS[track.type]}</span>
                <span className="text-[10px] font-medium flex-1 truncate">{track.name}</span>
                <div className="flex gap-0.5">
                  <button onClick={() => toggleTrackMute(track.id)} className="p-0.5 rounded hover:bg-white/10">
                    {track.muted ? <VolumeX size={9} className="text-red-400" /> : <Volume2 size={9} className="text-[hsl(var(--muted-foreground))]" />}
                  </button>
                  <button onClick={() => toggleTrackLock(track.id)} className="p-0.5 rounded hover:bg-white/10">
                    {track.locked ? <Lock size={9} className="text-yellow-400" /> : <Unlock size={9} className="text-[hsl(var(--muted-foreground))]" />}
                  </button>
                  <button onClick={() => removeTrack(track.id)} className="p-0.5 rounded hover:bg-red-500/20">
                    <Trash2 size={9} className="text-[hsl(var(--muted-foreground))]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-thin relative"
        >
          <div style={{ width: `${totalWidth}px`, minWidth: '100%' }} className="relative">
            {/* Ruler */}
            <div
              className="h-7 sticky top-0 z-10 border-b cursor-pointer"
              style={{
                borderColor: 'hsl(var(--border))',
                background: 'hsl(var(--secondary) / 0.8)',
                backdropFilter: 'blur(4px)',
              }}
              onClick={handleRulerClick}
            >
              {/* Ruler marks */}
              {Array.from({ length: Math.ceil(project.duration / (zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1)) + 1 }).map((_, i) => {
                const step = zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1;
                const sec = i * step;
                if (sec > project.duration) return null;
                return (
                  <div
                    key={i}
                    className="absolute top-0 bottom-0 flex flex-col"
                    style={{ left: `${sec * pixelsPerSecond}px` }}
                  >
                    <div className="w-px h-3" style={{ background: 'hsl(var(--muted-foreground) / 0.4)' }} />
                    <span className="text-[9px] pl-0.5 text-[hsl(var(--muted-foreground))]">{formatTime(sec)}</span>
                  </div>
                );
              })}
            </div>

            {/* Tracks */}
            <div className="relative">
              {project.tracks.map(track => (
                <div
                  key={track.id}
                  className="border-b relative"
                  style={{
                    height: `${track.height + 8}px`,
                    borderColor: 'hsl(var(--border))',
                    background: track.muted ? 'hsl(var(--muted) / 0.3)' : 'transparent',
                    backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.2) ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.2) ${pixelsPerSecond}px)`,
                  }}
                  onClick={() => setSelectedClip(null)}
                >
                  {track.clips.map(clip => (
                    <ClipBlock
                      key={clip.id}
                      clip={clip}
                      pixelsPerSecond={pixelsPerSecond}
                      trackColor={TRACK_TYPE_COLORS[track.type]}
                      isSelected={selectedClipId === clip.id}
                      onSelect={() => setSelectedClip(clip.id)}
                      onRemove={() => removeClip(clip.id)}
                      onSplit={() => splitClip(clip.id, currentTime)}
                      onMove={(newStart) => updateClip(clip.id, { startTime: newStart })}
                      onResize={(newDur) => updateClip(clip.id, { duration: newDur })}
                    />
                  ))}
                </div>
              ))}

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 z-20 pointer-events-none"
                style={{ left: `${playheadLeft}px` }}
              >
                <div
                  className="w-px h-full"
                  style={{ background: 'hsl(var(--primary))', boxShadow: '0 0 6px hsl(var(--primary))' }}
                />
                <div
                  className="absolute -top-0 -translate-x-1/2 border-l-4 border-r-4 border-b-6 border-transparent"
                  style={{ borderBottomColor: 'hsl(var(--primary))', borderBottomWidth: '8px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
