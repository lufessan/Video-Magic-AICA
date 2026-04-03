import { useEffect, useRef, useCallback } from 'react';
import { Clip, Track } from '../types/editor';

interface CompositorOptions {
  width: number;
  height: number;
}

interface LoadedMedia {
  type: 'image' | 'video';
  element: HTMLImageElement | HTMLVideoElement;
  ready: boolean;
}

const mediaCache = new Map<string, LoadedMedia>();

function loadMedia(src: string, type: 'image' | 'video'): Promise<LoadedMedia> {
  if (mediaCache.has(src)) {
    return Promise.resolve(mediaCache.get(src)!);
  }

  return new Promise(resolve => {
    if (type === 'image') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const entry: LoadedMedia = { type: 'image', element: img, ready: false };
      img.onload = () => {
        entry.ready = true;
        mediaCache.set(src, entry);
        resolve(entry);
      };
      img.onerror = () => {
        entry.ready = false;
        resolve(entry);
      };
      img.src = src;
      mediaCache.set(src, entry);
    } else {
      const video = document.createElement('video');
      video.crossOrigin = 'anonymous';
      video.preload = 'auto';
      video.muted = true;
      const entry: LoadedMedia = { type: 'video', element: video, ready: false };
      video.addEventListener('loadedmetadata', () => {
        entry.ready = true;
        mediaCache.set(src, entry);
        resolve(entry);
      }, { once: true });
      video.addEventListener('error', () => {
        entry.ready = false;
        resolve(entry);
      }, { once: true });
      video.src = src;
      mediaCache.set(src, entry);
    }
  });
}

function getActiveClips(tracks: Track[], time: number): Clip[] {
  const clips: Clip[] = [];
  for (const track of tracks) {
    if (track.muted) continue;
    for (const clip of track.clips) {
      if (clip.startTime <= time && time < clip.startTime + clip.duration) {
        if (clip.type !== 'audio') {
          clips.push(clip);
        }
      }
    }
  }
  return clips;
}

function drawClip(
  ctx: CanvasRenderingContext2D,
  clip: Clip,
  time: number,
  media: LoadedMedia | null,
  canvasW: number,
  canvasH: number
) {
  ctx.save();

  // Opacity: stored as 0-100 in store
  const opacity = clip.opacity !== undefined ? clip.opacity / 100 : 1;
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

  // CSS filter
  const clipFilter = clip.filters?.join(' ') || '';
  if (clipFilter) {
    try { ctx.filter = clipFilter; } catch (_) { /* ignore */ }
  }

  // Transform values
  const offsetX = clip.x ?? 0;           // pixel offset from center
  const offsetY = clip.y ?? 0;           // pixel offset from center
  const scaleX = clip.scaleX ?? 1;
  const scaleY = clip.scaleY ?? 1;
  const rotation = ((clip.rotation ?? 0) * Math.PI) / 180;
  const flipX = (clip as { flippedX?: boolean }).flippedX ?? false;
  const flipY = (clip as { flippedY?: boolean }).flippedY ?? false;

  // Center point in canvas
  const cx = canvasW / 2 + offsetX;
  const cy = canvasH / 2 + offsetY;

  // Apply transform around center
  ctx.translate(cx, cy);
  if (rotation !== 0) ctx.rotate(rotation);
  if (flipX) ctx.scale(-1, 1);
  if (flipY) ctx.scale(1, -1);
  ctx.translate(-cx, -cy);

  if (clip.type === 'text') {
    const sz = clip.fontSize || 48;
    // fontSize stored as 1-200, map to canvas height fraction
    const scaledSz = (sz / 100) * canvasH * scaleX;
    ctx.font = `bold ${scaledSz}px Cairo, Arial`;
    ctx.fillStyle = clip.fontColor || '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 8;
    const lines = (clip.text || '').split('\n');
    const lineH = scaledSz * 1.3;
    const totalH = lines.length * lineH;
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, cy - totalH / 2 + i * lineH + lineH / 2);
    });
  } else if (clip.type === 'video' && media?.ready && media.type === 'video') {
    const video = media.element as HTMLVideoElement;
    const localTime = time - clip.startTime;
    if (Math.abs(video.currentTime - localTime) > 0.1) {
      video.currentTime = localTime;
    }
    const w = (clip.width !== undefined ? clip.width / 100 : 1) * canvasW * scaleX;
    const h = (clip.height !== undefined ? clip.height / 100 : 1) * canvasH * scaleY;
    const x = cx - w / 2;
    const y = cy - h / 2;
    try {
      ctx.drawImage(video, x, y, w, h);
    } catch (_) {
      drawFallback(ctx, clip, x, y, w, h);
    }
  } else if (clip.type === 'image' && media?.ready && media.type === 'image') {
    const w = (clip.width !== undefined ? clip.width / 100 : 1) * canvasW * scaleX;
    const h = (clip.height !== undefined ? clip.height / 100 : 1) * canvasH * scaleY;
    const x = cx - w / 2;
    const y = cy - h / 2;
    try {
      ctx.drawImage(media.element as HTMLImageElement, x, y, w, h);
    } catch (_) {
      drawFallback(ctx, clip, x, y, w, h);
    }
  } else if (clip.type === 'effect') {
    drawEffectOverlay(ctx, clip, canvasW, canvasH, time);
  } else {
    const w = (clip.width !== undefined ? clip.width / 100 : 1) * canvasW * scaleX;
    const h = (clip.height !== undefined ? clip.height / 100 : 1) * canvasH * scaleY;
    const x = cx - w / 2;
    const y = cy - h / 2;
    drawFallback(ctx, clip, x, y, w, h);
  }

  ctx.restore();
}

function drawFallback(
  ctx: CanvasRenderingContext2D,
  clip: Clip,
  x: number, y: number, w: number, h: number
) {
  const grd = ctx.createLinearGradient(x, y, x + w, y + h);
  grd.addColorStop(0, clip.color + 'cc');
  grd.addColorStop(1, clip.color + '44');
  ctx.fillStyle = grd;
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = 'bold 16px Cairo, Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(clip.name, x + w / 2, y + h / 2);

  if (clip.src) {
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '10px Cairo, Arial';
    ctx.fillText('لا يمكن تحميل الوسائط', x + w / 2, y + h / 2 + 24);
  }
}

function drawEffectOverlay(
  ctx: CanvasRenderingContext2D,
  clip: Clip,
  w: number, h: number,
  time: number
) {
  const t = time * 10;
  switch (clip.name) {
    case 'rain': {
      ctx.strokeStyle = 'rgba(150,200,255,0.4)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 40; i++) {
        const rx = ((i * 137 + Math.floor(t) * 50) % w);
        const ry = ((i * 89 + Math.floor(t) * 80) % h);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 2, ry + 12);
        ctx.stroke();
      }
      break;
    }
    case 'vignette': {
      const grd = ctx.createRadialGradient(w/2, h/2, h * 0.3, w/2, h/2, h);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(1, 'rgba(0,0,0,0.7)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'glow': {
      const grd = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, h * 0.6);
      const pulse = Math.sin(time * 3) * 0.1 + 0.2;
      grd.addColorStop(0, `rgba(167,139,250,${pulse})`);
      grd.addColorStop(1, 'rgba(167,139,250,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    default: {
      ctx.fillStyle = clip.color + '22';
      ctx.fillRect(0, 0, w, h);
    }
  }
}

export function useCompositor(options: CompositorOptions) {
  const { width, height } = options;
  const mediaMapRef = useRef<Map<string, LoadedMedia | null>>(new Map());
  const pendingRef = useRef<Set<string>>(new Set());

  const preloadClips = useCallback(async (clips: Clip[]) => {
    const toLoad = clips.filter(c =>
      c.src && (c.type === 'image' || c.type === 'video') && !mediaMapRef.current.has(c.src!)
    );

    for (const clip of toLoad) {
      if (!clip.src || pendingRef.current.has(clip.src)) continue;
      pendingRef.current.add(clip.src!);
      mediaMapRef.current.set(clip.src!, null);
      loadMedia(clip.src!, clip.type as 'image' | 'video').then(entry => {
        mediaMapRef.current.set(clip.src!, entry);
        pendingRef.current.delete(clip.src!);
      });
    }
  }, []);

  const drawFrame = useCallback((
    ctx: CanvasRenderingContext2D,
    tracks: Track[],
    time: number
  ) => {
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);

    const activeClips = getActiveClips(tracks, time);
    if (activeClips.length === 0) return false;

    for (const clip of activeClips) {
      const media = clip.src ? mediaMapRef.current.get(clip.src) || null : null;
      drawClip(ctx, clip, time, media, width, height);
    }

    return true;
  }, [width, height]);

  const getAllClips = (tracks: Track[]) => tracks.flatMap(t => t.clips);

  const ensureMediaLoaded = useCallback(async (tracks: Track[]) => {
    const allClips = getAllClips(tracks);
    await preloadClips(allClips);
  }, [preloadClips]);

  return { drawFrame, preloadClips, ensureMediaLoaded };
}
