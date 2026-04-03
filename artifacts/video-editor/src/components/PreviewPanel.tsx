import { useState, useRef, useEffect, useCallback } from 'react';
import { useEditorStore } from '../store/editorStore';
import { useCompositor } from '../hooks/useCompositor';
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX,
  Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw, Scissors,
  Monitor, Move
} from 'lucide-react';

const formatTime = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 30);
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
};

const ASPECT_RATIOS = [
  { label: '16:9', value: 16/9 },
  { label: '9:16', value: 9/16 },
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4/3 },
];

export default function PreviewPanel() {
  const { currentTime, isPlaying, setCurrentTime, setIsPlaying, isMuted, setMuted, volume, setVolume, project, selectedClipId, updateClip } = useEditorStore();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewZoom, setPreviewZoom] = useState(100);
  const [aspectRatio, setAspectRatio] = useState(16/9);
  const [showAspectMenu, setShowAspectMenu] = useState(false);
  const [aspectMenuPos, setAspectMenuPos] = useState({ top: 0, right: 0 });
  const aspectBtnRef = useRef<HTMLButtonElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rafRef = useRef<number>(0);
  const playbackStartRef = useRef<number>(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const currentTimeRef = useRef(currentTime);
  currentTimeRef.current = currentTime;

  // Find selected clip
  const selectedClip = selectedClipId
    ? project.tracks.flatMap(t => t.clips).find(c => c.id === selectedClipId) || null
    : null;

  const COMP_W = 1920;
  const COMP_H = 1080;
  const { drawFrame, ensureMediaLoaded } = useCompositor({ width: COMP_W, height: COMP_H });

  useEffect(() => {
    if (isPlaying) {
      playbackStartRef.current = Date.now() - currentTime * 1000;
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - playbackStartRef.current) / 1000;
        if (elapsed >= project.duration) {
          setIsPlaying(false);
          setCurrentTime(0);
        } else {
          setCurrentTime(elapsed);
        }
      }, 33);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawFrame(ctx, project.tracks, currentTimeRef.current);
  }, [drawFrame, project.tracks]);

  useEffect(() => {
    ensureMediaLoaded(project.tracks);
  }, [project.tracks, ensureMediaLoaded]);

  useEffect(() => {
    const loop = () => {
      renderFrame();
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [renderFrame]);

  const togglePlay = () => {
    if (!isPlaying && totalClips === 0) return;
    setIsPlaying(!isPlaying);
  };
  const skipBackward = () => setCurrentTime(Math.max(0, currentTime - 5));
  const skipForward = () => setCurrentTime(Math.min(project.duration, currentTime + 5));
  const goToStart = () => { setCurrentTime(0); setIsPlaying(false); };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;
    setCurrentTime(ratio * project.duration);
  };

  const totalClips = project.tracks.reduce((acc, t) => acc + t.clips.length, 0);

  return (
    <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
      {/* Preview Area */}
      <div
        className="flex-1 flex items-center justify-center relative overflow-hidden"
        style={{ background: '#000' }}
      >
        {/* Canvas Preview */}
        <div
          ref={previewContainerRef}
          className="relative overflow-visible rounded-lg"
          style={{
            width: `${Math.min(previewZoom, 100)}%`,
            aspectRatio: aspectRatio,
            maxHeight: '100%',
            background: 'linear-gradient(135deg, #111 0%, #1a1a2e 50%, #16213e 100%)',
            boxShadow: '0 0 40px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)',
          }}
        >
          {/* Canvas Compositor - always rendered, shows empty state when no clips */}
          <canvas
            ref={canvasRef}
            width={COMP_W}
            height={COMP_H}
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: 'contain', display: totalClips > 0 ? 'block' : 'none' }}
          />

          {/* ── Visual Transform Handles (CapCut style) ── */}
          {selectedClip && totalClips > 0 && (() => {
            const container = previewContainerRef.current;
            if (!container) return null;
            const domW = container.offsetWidth;
            const domH = container.offsetHeight;

            // Clip center in canvas space
            const clipCx = COMP_W / 2 + (selectedClip.x ?? 0);
            const clipCy = COMP_H / 2 + (selectedClip.y ?? 0);
            // Clip size in canvas space
            const scaleX = selectedClip.scaleX ?? 1;
            const scaleY = selectedClip.scaleY ?? 1;
            const clipW = (selectedClip.width ?? 100) / 100 * COMP_W * scaleX;
            const clipH = (selectedClip.height ?? 100) / 100 * COMP_H * scaleY;

            // Convert to DOM pixels
            const dcx = (clipCx / COMP_W) * domW;
            const dcy = (clipCy / COMP_H) * domH;
            const dw = (clipW / COMP_W) * domW;
            const dh = (clipH / COMP_H) * domH;
            const dx = dcx - dw / 2;
            const dy = dcy - dh / 2;

            const handleDragStart = (
              e: React.MouseEvent,
              mode: 'move' | 'tl' | 'tr' | 'bl' | 'br' | 'rotate'
            ) => {
              e.preventDefault();
              e.stopPropagation();
              const startX = e.clientX;
              const startY = e.clientY;
              const startClipX = selectedClip.x ?? 0;
              const startClipY = selectedClip.y ?? 0;
              const startScaleX = selectedClip.scaleX ?? 1;
              const startScaleY = selectedClip.scaleY ?? 1;
              const startRot = selectedClip.rotation ?? 0;

              const onMove = (ev: MouseEvent) => {
                const ddx = ev.clientX - startX;
                const ddy = ev.clientY - startY;
                // Convert DOM delta to canvas delta
                const cdx = (ddx / domW) * COMP_W;
                const cdy = (ddy / domH) * COMP_H;

                if (mode === 'move') {
                  updateClip(selectedClip.id, { x: startClipX + cdx, y: startClipY + cdy });
                } else if (mode === 'tl') {
                  updateClip(selectedClip.id, {
                    scaleX: Math.max(0.05, startScaleX - (ddx / domW) * 2),
                    scaleY: Math.max(0.05, startScaleY - (ddy / domH) * 2),
                  });
                } else if (mode === 'tr') {
                  updateClip(selectedClip.id, {
                    scaleX: Math.max(0.05, startScaleX + (ddx / domW) * 2),
                    scaleY: Math.max(0.05, startScaleY - (ddy / domH) * 2),
                  });
                } else if (mode === 'bl') {
                  updateClip(selectedClip.id, {
                    scaleX: Math.max(0.05, startScaleX - (ddx / domW) * 2),
                    scaleY: Math.max(0.05, startScaleY + (ddy / domH) * 2),
                  });
                } else if (mode === 'br') {
                  updateClip(selectedClip.id, {
                    scaleX: Math.max(0.05, startScaleX + (ddx / domW) * 2),
                    scaleY: Math.max(0.05, startScaleY + (ddy / domH) * 2),
                  });
                } else if (mode === 'rotate') {
                  updateClip(selectedClip.id, { rotation: startRot + ddx });
                }
              };
              const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
              };
              window.addEventListener('mousemove', onMove);
              window.addEventListener('mouseup', onUp);
            };

            const hSize = 10;
            const handleStyle = (cursor: string): React.CSSProperties => ({
              position: 'absolute',
              width: hSize,
              height: hSize,
              background: 'white',
              border: '2px solid hsl(var(--primary))',
              borderRadius: '2px',
              cursor,
              zIndex: 100,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 6px rgba(0,0,0,0.5)',
            });

            return (
              <div
                style={{
                  position: 'absolute',
                  left: dx,
                  top: dy,
                  width: dw,
                  height: dh,
                  border: '2px solid hsl(var(--primary))',
                  boxSizing: 'border-box',
                  pointerEvents: 'none',
                  zIndex: 50,
                }}
              >
                {/* Move: center drag area */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    cursor: 'move',
                    pointerEvents: 'all',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onMouseDown={(e) => handleDragStart(e, 'move')}
                >
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%',
                    background: 'hsl(var(--primary))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0.8, boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                  }}>
                    <Move size={12} color="white" />
                  </div>
                </div>
                {/* TL */}
                <div style={{ ...handleStyle('nwse-resize'), left: 0, top: 0, pointerEvents: 'all' }}
                  onMouseDown={(e) => handleDragStart(e, 'tl')} />
                {/* TR */}
                <div style={{ ...handleStyle('nesw-resize'), left: '100%', top: 0, pointerEvents: 'all' }}
                  onMouseDown={(e) => handleDragStart(e, 'tr')} />
                {/* BL */}
                <div style={{ ...handleStyle('nesw-resize'), left: 0, top: '100%', pointerEvents: 'all' }}
                  onMouseDown={(e) => handleDragStart(e, 'bl')} />
                {/* BR */}
                <div style={{ ...handleStyle('nwse-resize'), left: '100%', top: '100%', pointerEvents: 'all' }}
                  onMouseDown={(e) => handleDragStart(e, 'br')} />
                {/* TC - rotate handle */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: -24,
                    width: hSize,
                    height: hSize,
                    background: '#f59e0b',
                    border: '2px solid white',
                    borderRadius: '50%',
                    cursor: 'ew-resize',
                    zIndex: 100,
                    transform: 'translate(-50%, 0)',
                    pointerEvents: 'all',
                    boxShadow: '0 0 6px rgba(0,0,0,0.5)',
                  }}
                  onMouseDown={(e) => handleDragStart(e, 'rotate')}
                  title="تدوير"
                />
                {/* Rotation line */}
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: -18,
                  width: 1,
                  height: 18,
                  background: '#f59e0b',
                  transform: 'translateX(-50%)',
                  pointerEvents: 'none',
                }} />
              </div>
            );
          })()}

          {totalClips === 0 && (
            /* Empty State */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center float-animation"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--primary) / 0.1))',
                  border: '1px solid hsl(var(--primary) / 0.3)',
                }}
              >
                <Monitor size={28} style={{ color: 'hsl(var(--primary))' }} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-white/60">لم يتم إضافة وسائط بعد</p>
                <p className="text-xs text-white/30 mt-1">اسحب مقاطع الفيديو إلى الخط الزمني</p>
              </div>
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full"
                    style={{
                      background: `hsl(var(--primary))`,
                      left: `${15 + i * 14}%`,
                      top: `${30 + Math.sin(i) * 20}%`,
                      opacity: 0.4,
                      animation: `float-up ${2 + i * 0.3}s ease-in-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Time indicator overlay */}
          {isPlaying && (
            <div
              className="absolute bottom-2 left-2 px-2 py-1 rounded text-[10px] font-mono"
              style={{ background: 'rgba(0,0,0,0.7)', color: 'hsl(var(--primary))' }}
            >
              {formatTime(currentTime)}
            </div>
          )}

          {/* Safe zone guide */}
          <div
            className="absolute inset-[5%] border border-white/10 pointer-events-none"
            style={{ display: totalClips > 0 ? 'block' : 'none' }}
          />
        </div>

        {/* Zoom & Aspect Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1">
          <div className="relative">
            <button
              ref={aspectBtnRef}
              onClick={() => {
                if (!showAspectMenu && aspectBtnRef.current) {
                  const rect = aspectBtnRef.current.getBoundingClientRect();
                  setAspectMenuPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
                }
                setShowAspectMenu(!showAspectMenu);
              }}
              className="flex items-center gap-1 px-2 py-1 rounded text-[10px] transition-all"
              style={{ background: 'rgba(0,0,0,0.7)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <Monitor size={10} />
              {ASPECT_RATIOS.find(a => Math.abs(a.value - aspectRatio) < 0.01)?.label || 'نسبة'}
            </button>
            {showAspectMenu && (
              <div
                style={{
                  position: 'fixed',
                  top: `${aspectMenuPos.top}px`,
                  right: `${aspectMenuPos.right}px`,
                  zIndex: 99999,
                  background: 'rgba(10,10,20,0.97)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  minWidth: '90px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
                }}
              >
                {ASPECT_RATIOS.map(ar => (
                  <button
                    key={ar.label}
                    onClick={() => { setAspectRatio(ar.value); setShowAspectMenu(false); }}
                    className="w-full px-3 py-1.5 text-[11px] text-right hover:bg-white/10 transition-all"
                    style={{
                      color: Math.abs(aspectRatio - ar.value) < 0.01 ? 'hsl(var(--primary))' : 'white',
                      background: Math.abs(aspectRatio - ar.value) < 0.01 ? 'rgba(255,255,255,0.05)' : 'transparent',
                    }}
                  >
                    {ar.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setPreviewZoom(Math.min(100, previewZoom + 10))}
            className="p-1.5 rounded transition-all hover:bg-white/10"
            style={{ background: 'rgba(0,0,0,0.7)', color: 'white' }}
          >
            <ZoomIn size={12} />
          </button>
          <button
            onClick={() => setPreviewZoom(Math.max(30, previewZoom - 10))}
            className="p-1.5 rounded transition-all hover:bg-white/10"
            style={{ background: 'rgba(0,0,0,0.7)', color: 'white' }}
          >
            <ZoomOut size={12} />
          </button>
        </div>
      </div>

      {/* Scrubber + Controls */}
      <div
        className="px-4 pt-2 pb-3 space-y-2 border-t"
        style={{
          background: 'hsl(var(--card))',
          borderColor: 'hsl(var(--border))',
        }}
      >
        {/* Scrubber */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] w-16 text-right">
            {formatTime(currentTime)}
          </span>
          <div
            className="flex-1 h-2 rounded-full relative cursor-pointer group"
            style={{ background: 'hsl(var(--muted))' }}
            onClick={handleScrub}
          >
            {/* Progress */}
            <div
              className="absolute right-0 top-0 h-full rounded-full transition-all"
              style={{
                width: `${(currentTime / project.duration) * 100}%`,
                left: 0,
                background: `linear-gradient(to left, hsl(var(--primary)), hsl(263 75% 50%))`,
                boxShadow: '0 0 6px hsl(var(--primary) / 0.6)',
              }}
            />
            {/* Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all group-hover:scale-110"
              style={{
                left: `${(currentTime / project.duration) * 100}%`,
                transform: 'translate(-50%, -50%)',
                background: 'white',
                borderColor: 'hsl(var(--primary))',
                boxShadow: '0 0 8px hsl(var(--primary) / 0.6)',
              }}
            />
          </div>
          <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))] w-16">
            {formatTime(project.duration)}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {/* Volume */}
            <button
              onClick={() => setMuted(!isMuted)}
              className="p-1.5 rounded-lg transition-all hover:bg-white/5"
            >
              {isMuted ? <VolumeX size={16} className="text-[hsl(var(--muted-foreground))]" /> : <Volume2 size={16} className="text-[hsl(var(--muted-foreground))]" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              onChange={(e) => { setVolume(Number(e.target.value)); if (isMuted) setMuted(false); }}
              className="w-16 h-1 appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to left, hsl(var(--primary)) ${isMuted ? 0 : volume}%, hsl(var(--secondary)) ${isMuted ? 0 : volume}%)`,
              }}
            />
          </div>

          {/* Main Controls */}
          <div className="flex items-center gap-2">
            <button onClick={goToStart} className="p-2 rounded-lg transition-all hover:bg-white/5">
              <RotateCcw size={14} className="text-[hsl(var(--muted-foreground))]" />
            </button>
            <button onClick={skipBackward} className="p-2 rounded-lg transition-all hover:bg-white/5">
              <SkipBack size={14} className="text-[hsl(var(--muted-foreground))]" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              disabled={totalClips === 0 && !isPlaying}
              title={totalClips === 0 ? 'أضف مقاطع إلى الخط الزمني أولاً' : undefined}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={totalClips === 0 ? {
                background: 'hsl(var(--muted))',
                cursor: 'not-allowed',
                opacity: 0.5,
              } : {
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))',
                boxShadow: '0 0 16px hsl(var(--primary) / 0.5)',
                cursor: 'pointer',
              }}
            >
              {isPlaying ? (
                <Pause size={18} className="text-white" />
              ) : (
                <Play size={18} className="text-white mr-0.5" />
              )}
            </button>

            <button onClick={skipForward} className="p-2 rounded-lg transition-all hover:bg-white/5">
              <SkipForward size={14} className="text-[hsl(var(--muted-foreground))]" />
            </button>

            <button className="p-2 rounded-lg transition-all hover:bg-white/5">
              <Scissors size={14} className="text-[hsl(var(--muted-foreground))]" />
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg transition-all hover:bg-white/5"
            >
              {isFullscreen ? <Minimize2 size={14} className="text-[hsl(var(--muted-foreground))]" /> : <Maximize2 size={14} className="text-[hsl(var(--muted-foreground))]" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
