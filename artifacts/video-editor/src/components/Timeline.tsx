import { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { Track, Clip, TrackType } from '../types/editor';
import {
  Plus, Lock, Unlock, Volume2, VolumeX, Trash2,
  ChevronDown, ChevronUp, Video, Music, Type, Sparkles, Image,
  Scissors, Copy, MoreHorizontal, ZoomIn, ZoomOut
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

function TimeRuler({ duration, zoom }: { duration: number; zoom: number }) {
  const pixelsPerSecond = 50 * zoom;
  const totalWidth = duration * pixelsPerSecond;
  
  const step = zoom < 0.5 ? 10 : zoom < 1 ? 5 : zoom < 2 ? 2 : 1;
  const markers: number[] = [];
  for (let i = 0; i <= duration; i += step) {
    markers.push(i);
  }

  return (
    <div
      className="relative h-7 border-b"
      style={{
        width: `${totalWidth}px`,
        minWidth: '100%',
        borderColor: 'hsl(var(--border))',
        background: 'hsl(var(--secondary) / 0.5)',
      }}
    >
      {markers.map(sec => (
        <div
          key={sec}
          className="absolute top-0 bottom-0 flex flex-col justify-between"
          style={{ left: `${sec * pixelsPerSecond}px` }}
        >
          <div className="w-px h-3" style={{ background: 'hsl(var(--muted-foreground) / 0.4)' }} />
          <span className="text-[9px] pl-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {formatTime(sec)}
          </span>
        </div>
      ))}
    </div>
  );
}

function ClipBlock({
  clip,
  pixelsPerSecond,
  trackColor,
  isSelected,
  onSelect,
  onRemove,
  onSplit,
  currentTime,
}: {
  clip: Clip;
  pixelsPerSecond: number;
  trackColor: string;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onSplit: () => void;
  currentTime: number;
}) {
  const [dragging, setDragging] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const dragStartRef = useRef({ mouseX: 0, startTime: 0 });

  const left = clip.startTime * pixelsPerSecond;
  const width = Math.max(clip.duration * pixelsPerSecond, 20);

  return (
    <div
      className="absolute top-1 bottom-1 rounded-md overflow-hidden cursor-pointer select-none group"
      style={{
        left: `${left}px`,
        width: `${width}px`,
        background: `linear-gradient(135deg, ${clip.color || trackColor}cc, ${clip.color || trackColor}88)`,
        border: isSelected ? `2px solid ${clip.color || trackColor}` : `1px solid ${clip.color || trackColor}88`,
        boxShadow: isSelected ? `0 0 10px ${clip.color || trackColor}60` : undefined,
        transition: 'box-shadow 0.2s, border 0.2s',
      }}
      onClick={(e) => { e.stopPropagation(); onSelect(); }}
    >
      {/* Content */}
      <div className="h-full flex items-center px-1.5 gap-1 overflow-hidden">
        <div className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />
        <span className="text-[9px] text-white/90 font-medium truncate">{clip.name}</span>
        {clip.type === 'audio' && (
          <div className="flex items-end gap-px h-3 mr-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-px rounded-full bg-white/50"
                style={{ height: `${(Math.sin(i) + 1) * 6 + 2}px` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Resize Handle Left */}
      <div
        className="absolute right-0 top-0 bottom-0 w-2 cursor-e-resize hover:bg-white/20 transition-colors"
        style={{ right: 0 }}
      />
      <div
        className="absolute left-0 top-0 bottom-0 w-2 cursor-w-resize hover:bg-white/20 transition-colors"
      />

      {/* Actions on hover */}
      {isSelected && (
        <div className="absolute top-0.5 left-0.5 flex gap-0.5">
          <button
            onClick={(e) => { e.stopPropagation(); onSplit(); }}
            className="w-4 h-4 rounded flex items-center justify-center bg-black/50 hover:bg-black/70 transition-colors"
            title="قص"
          >
            <Scissors size={8} className="text-white" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            className="w-4 h-4 rounded flex items-center justify-center bg-black/50 hover:bg-red-500/70 transition-colors"
            title="حذف"
          >
            <Trash2 size={8} className="text-white" />
          </button>
        </div>
      )}
    </div>
  );
}

function TrackRow({
  track,
  zoom,
  currentTime,
}: {
  track: Track;
  zoom: number;
  currentTime: number;
}) {
  const { selectedClipId, setSelectedClip, removeClip, splitClip, removeTrack, toggleTrackMute, toggleTrackLock } = useEditorStore();
  const pixelsPerSecond = 50 * zoom;

  return (
    <div
      className="flex border-b"
      style={{
        height: `${track.height + 8}px`,
        borderColor: 'hsl(var(--border))',
      }}
    >
      {/* Track Header */}
      <div
        className="flex items-center gap-1.5 px-2 border-l shrink-0"
        style={{
          width: '140px',
          borderColor: 'hsl(var(--border))',
          background: 'hsl(var(--secondary) / 0.6)',
        }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: TRACK_TYPE_COLORS[track.type] }}
        />
        <div
          className="p-1 rounded"
          style={{ color: TRACK_TYPE_COLORS[track.type] }}
        >
          {TRACK_TYPE_ICONS[track.type]}
        </div>
        <span className="text-[10px] font-medium flex-1 truncate">{track.name}</span>
        <div className="flex gap-0.5">
          <button
            onClick={() => toggleTrackMute(track.id)}
            className="p-0.5 rounded hover:bg-white/10 transition-colors"
            title={track.muted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
          >
            {track.muted ? <VolumeX size={10} className="text-red-400" /> : <Volume2 size={10} className="text-[hsl(var(--muted-foreground))]" />}
          </button>
          <button
            onClick={() => toggleTrackLock(track.id)}
            className="p-0.5 rounded hover:bg-white/10 transition-colors"
            title={track.locked ? 'إلغاء القفل' : 'قفل'}
          >
            {track.locked ? <Lock size={10} className="text-yellow-400" /> : <Unlock size={10} className="text-[hsl(var(--muted-foreground))]" />}
          </button>
          <button
            onClick={() => removeTrack(track.id)}
            className="p-0.5 rounded hover:bg-red-500/20 transition-colors"
            title="حذف الطبقة"
          >
            <Trash2 size={10} className="text-[hsl(var(--muted-foreground))] hover:text-red-400" />
          </button>
        </div>
      </div>

      {/* Track Clips Area */}
      <div
        className="flex-1 relative overflow-hidden"
        style={{
          background: track.muted ? 'hsl(var(--muted) / 0.3)' : 'transparent',
        }}
        onClick={() => setSelectedClip(null)}
      >
        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.3) ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.3) ${pixelsPerSecond}px)`,
          }}
        />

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
            currentTime={currentTime}
          />
        ))}
      </div>
    </div>
  );
}

export default function Timeline() {
  const { project, currentTime, setCurrentTime, zoom, setZoom, addTrack } = useEditorStore();
  const timelineRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const pixelsPerSecond = 50 * zoom;
  const totalWidth = project.duration * pixelsPerSecond;

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + (scrollRef.current?.scrollLeft || 0);
    const time = x / pixelsPerSecond;
    setCurrentTime(Math.max(0, Math.min(time, project.duration)));
  };

  const playheadLeft = currentTime * pixelsPerSecond;

  return (
    <div
      className="flex flex-col border-t"
      style={{
        height: '240px',
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
      }}
    >
      {/* Timeline Toolbar */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 border-b shrink-0"
        style={{
          borderColor: 'hsl(var(--border))',
          background: 'hsl(var(--secondary) / 0.4)',
        }}
      >
        {/* Add Track Buttons */}
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">إضافة طبقة:</span>
        {([
          { type: 'video' as TrackType, label: 'فيديو', icon: <Video size={10} /> },
          { type: 'audio' as TrackType, label: 'صوت', icon: <Music size={10} /> },
          { type: 'text' as TrackType, label: 'نص', icon: <Type size={10} /> },
          { type: 'effect' as TrackType, label: 'تأثير', icon: <Sparkles size={10} /> },
          { type: 'image' as TrackType, label: 'صورة', icon: <Image size={10} /> },
        ] as { type: TrackType; label: string; icon: React.ReactNode }[]).map(({ type, label, icon }) => (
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
            {icon}
            {label}
          </button>
        ))}

        <div className="flex-1" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoom(zoom / 1.3)}
            className="p-1 rounded hover:bg-white/10 transition-colors"
          >
            <ZoomOut size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
          <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(zoom * 1.3)}
            className="p-1 rounded hover:bg-white/10 transition-colors"
          >
            <ZoomIn size={12} className="text-[hsl(var(--muted-foreground))]" />
          </button>
        </div>
      </div>

      {/* Timeline Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Track Headers Column (sticky) */}
        <div
          className="w-[140px] shrink-0 overflow-hidden border-l"
          style={{ borderColor: 'hsl(var(--border))' }}
        >
          {/* Ruler spacer */}
          <div className="h-7 border-b" style={{ borderColor: 'hsl(var(--border))' }} />
          {/* Track headers */}
          <div className="overflow-hidden">
            {project.tracks.map(track => (
              <div
                key={track.id}
                className="flex items-center gap-1.5 px-2 border-b"
                style={{
                  height: `${track.height + 8}px`,
                  borderColor: 'hsl(var(--border))',
                  background: 'hsl(var(--secondary) / 0.6)',
                }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: TRACK_TYPE_COLORS[track.type] }} />
                <div className="p-1 rounded" style={{ color: TRACK_TYPE_COLORS[track.type] }}>
                  {TRACK_TYPE_ICONS[track.type]}
                </div>
                <span className="text-[10px] font-medium flex-1 truncate">{track.name}</span>
                <div className="flex gap-0.5">
                  <button onClick={() => useEditorStore.getState().toggleTrackMute(track.id)} className="p-0.5 rounded hover:bg-white/10">
                    {track.muted ? <VolumeX size={10} className="text-red-400" /> : <Volume2 size={10} className="text-[hsl(var(--muted-foreground))]" />}
                  </button>
                  <button onClick={() => useEditorStore.getState().removeTrack(track.id)} className="p-0.5 rounded hover:bg-red-500/20">
                    <Trash2 size={10} className="text-[hsl(var(--muted-foreground))]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Timeline Content */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-thin"
        >
          <div style={{ width: `${Math.max(totalWidth, 500)}px`, minWidth: '100%' }} className="relative">
            {/* Time Ruler */}
            <div className="cursor-pointer" onClick={handleRulerClick}>
              <TimeRuler duration={project.duration} zoom={zoom} />
            </div>

            {/* Tracks */}
            <div className="relative">
              {project.tracks.map(track => {
                const selectedClipId = useEditorStore.getState().selectedClipId;
                return (
                  <div
                    key={track.id}
                    className="flex border-b"
                    style={{
                      height: `${track.height + 8}px`,
                      borderColor: 'hsl(var(--border))',
                    }}
                  >
                    {/* Clips */}
                    <div
                      className="flex-1 relative"
                      style={{
                        backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.3) ${pixelsPerSecond - 1}px, hsl(var(--border) / 0.3) ${pixelsPerSecond}px)`,
                      }}
                    >
                      {track.clips.map(clip => (
                        <ClipBlock
                          key={clip.id}
                          clip={clip}
                          pixelsPerSecond={pixelsPerSecond}
                          trackColor={TRACK_TYPE_COLORS[track.type]}
                          isSelected={selectedClipId === clip.id}
                          onSelect={() => useEditorStore.getState().setSelectedClip(clip.id)}
                          onRemove={() => useEditorStore.getState().removeClip(clip.id)}
                          onSplit={() => useEditorStore.getState().splitClip(clip.id, currentTime)}
                          currentTime={currentTime}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 z-20 pointer-events-none"
                style={{ left: `${playheadLeft}px` }}
              >
                <div
                  className="w-px h-full"
                  style={{
                    background: 'hsl(var(--primary))',
                    boxShadow: '0 0 6px hsl(var(--primary))',
                  }}
                />
                <div
                  className="absolute -top-0 -translate-x-1/2 w-3 h-3"
                  style={{
                    background: 'hsl(var(--primary))',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                    rotate: '180deg',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
