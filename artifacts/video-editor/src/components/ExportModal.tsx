import { useState, useRef, useCallback, type ReactNode } from 'react';
import { useEditorStore } from '../store/editorStore';
import { useCompositor } from '../hooks/useCompositor';
import { X, Download, Video, Music, Image, Loader2, Check, Info } from 'lucide-react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

interface ExportModalProps {
  onClose: () => void;
}

const VIDEO_FORMATS = [
  { id: 'webm', label: 'WebM', ext: 'webm', desc: 'مدعوم بالمتصفحات — VP9', icon: '🌐', mimeType: 'video/webm;codecs=vp9', supported: true },
  { id: 'webm-vp8', label: 'WebM VP8', ext: 'webm', desc: 'جودة جيدة — ضغط VP8', icon: '🎬', mimeType: 'video/webm;codecs=vp8', supported: true },
  { id: 'gif', label: 'GIF', ext: 'gif', desc: 'صورة متحركة — للمواقع', icon: '🎞️', mimeType: 'video/webm', supported: true, note: 'يُصدر كـ WebM' },
  { id: 'mp4', label: 'MP4 (H.264)', ext: 'mp4', desc: 'H.264 عبر FFmpeg — مدعوم ✅', icon: '🎥', mimeType: 'video/webm', supported: true },
  { id: 'mov', label: 'MOV', ext: 'mov', desc: 'Apple QuickTime عبر FFmpeg', icon: '🍎', mimeType: 'video/webm', supported: true },
  { id: 'mkv', label: 'MKV', ext: 'mkv', desc: 'Matroska عبر FFmpeg', icon: '📦', mimeType: 'video/webm', supported: true },
];

const AUDIO_FORMATS: { id: string; label: string; ext: string; desc: string; icon: string; supported: boolean }[] = [
  { id: 'wav', label: 'WAV', ext: 'wav', desc: 'جودة أصلية — بدون ضغط', icon: '🎙️', supported: true },
  { id: 'mp3', label: 'MP3', ext: 'mp3', desc: 'ضغط عالي الجودة — عبر FFmpeg', icon: '🎵', supported: true },
  { id: 'ogg', label: 'OGG Vorbis', ext: 'ogg', desc: 'قريباً', icon: '🔊', supported: false },
  { id: 'aac', label: 'AAC', ext: 'aac', desc: 'قريباً', icon: '🎤', supported: false },
  { id: 'flac', label: 'FLAC', ext: 'flac', desc: 'قريباً', icon: '💎', supported: false },
];

const IMAGE_FORMATS = [
  { id: 'png', label: 'PNG', ext: 'png', desc: 'بدون فقدان — أعلى جودة', icon: '🖼️', supported: true },
  { id: 'jpeg', label: 'JPEG', ext: 'jpg', desc: 'ملف أصغر حجماً', icon: '📷', supported: true },
  { id: 'webp', label: 'WebP', ext: 'webp', desc: 'ضغط حديث وعالي الجودة', icon: '🌐', supported: true },
];

const RESOLUTIONS = [
  { id: '4k', label: '4K UHD', w: 3840, h: 2160, badge: 'PRO', bitrate: 20000000 },
  { id: '1080p', label: '1080p Full HD', w: 1920, h: 1080, badge: '', bitrate: 8000000 },
  { id: '720p', label: '720p HD', w: 1280, h: 720, badge: '', bitrate: 4000000 },
  { id: '480p', label: '480p SD', w: 854, h: 480, badge: '', bitrate: 2000000 },
  { id: '360p', label: '360p', w: 640, h: 360, badge: '', bitrate: 1000000 },
];

function buildSceneCanvas(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, project: ReturnType<typeof useEditorStore.getState>['project'], progressPct: number, frameIdx: number) {
  const grd = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grd.addColorStop(0, '#1a1a2e');
  grd.addColorStop(0.5, '#16213e');
  grd.addColorStop(1, '#0f3460');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  // Rotating rings
  ctx.save();
  ctx.strokeStyle = `hsla(263,75%,65%,${0.08 + 0.04 * Math.sin(frameIdx * 0.05)})`;
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, 80 + i * 70 + Math.sin(frameIdx * 0.03 + i) * 8, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Project name
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = `bold ${Math.floor(canvas.width * 0.04)}px Cairo, Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(project.name || 'مشروع فيديو', cx, cy - 40);

  // Time display
  const totalSec = Math.floor(progressPct * project.duration);
  const m = Math.floor(totalSec / 60).toString().padStart(2, '0');
  const s = (totalSec % 60).toString().padStart(2, '0');
  ctx.fillStyle = 'rgba(167,139,250,0.9)';
  ctx.font = `${Math.floor(canvas.width * 0.025)}px Cairo, Arial`;
  ctx.fillText(`${m}:${s}`, cx, cy + 10);

  // Track info
  const totalClips = project.tracks.reduce((a, t) => a + t.clips.length, 0);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.font = `${Math.floor(canvas.width * 0.016)}px Cairo, Arial`;
  ctx.fillText(`${totalClips} مقطع — ${project.tracks.length} طبقة`, cx, cy + 50);

  // Progress bar
  const barW = canvas.width * 0.5;
  const barH = Math.max(3, canvas.height * 0.004);
  const barX = (canvas.width - barW) / 2;
  const barY = cy + 90;
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  (ctx as CanvasRenderingContext2D & { roundRect: (x: number, y: number, w: number, h: number, r: number) => void }).roundRect(barX, barY, barW, barH, 2);
  ctx.fill();
  const pGrd = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  pGrd.addColorStop(0, 'hsl(263,75%,65%)');
  pGrd.addColorStop(1, 'hsl(200,90%,65%)');
  ctx.fillStyle = pGrd;
  ctx.beginPath();
  (ctx as CanvasRenderingContext2D & { roundRect: (x: number, y: number, w: number, h: number, r: number) => void }).roundRect(barX, barY, barW * progressPct, barH, 2);
  ctx.fill();
}

export default function ExportModal({ onClose }: ExportModalProps) {
  const { project } = useEditorStore();
  const [exportType, setExportType] = useState<'video' | 'audio' | 'image'>('video');
  const [selectedFmt, setSelectedFmt] = useState('webm');
  const [selectedRes, setSelectedRes] = useState('1080p');
  const [fps, setFps] = useState(30);
  const [quality, setQuality] = useState(85);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const cancelRef = useRef(false);

  const totalClips = project.tracks.reduce((acc, t) => acc + t.clips.length, 0);
  const formats = exportType === 'video' ? VIDEO_FORMATS : exportType === 'audio' ? AUDIO_FORMATS : IMAGE_FORMATS;
  const selectedResObj = RESOLUTIONS.find(r => r.id === selectedRes) || RESOLUTIONS[1];
  const selectedFmtObj = formats.find(f => f.id === selectedFmt);

  const { drawFrame, ensureMediaLoaded } = useCompositor({
    width: selectedResObj.w,
    height: selectedResObj.h,
  });

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const exportImage = useCallback(async () => {
    setIsExporting(true);
    setProgress(20);
    try {
      await ensureMediaLoaded(project.tracks);
      setProgress(60);
      const canvas = document.createElement('canvas');
      canvas.width = selectedResObj.w;
      canvas.height = selectedResObj.h;
      const ctx = canvas.getContext('2d')!;

      const totalClipsCount = project.tracks.reduce((a, t) => a + t.clips.length, 0);
      if (totalClipsCount > 0) {
        drawFrame(ctx, project.tracks, 0);
      } else {
        buildSceneCanvas(ctx, canvas, project, 0.5, 0);
      }

      const fmt = IMAGE_FORMATS.find(f => f.id === selectedFmt) || IMAGE_FORMATS[0];
      const mimeMap: Record<string, string> = { png: 'image/png', jpeg: 'image/jpeg', webp: 'image/webp' };
      const mime = mimeMap[fmt.id] || 'image/png';
      const qualityVal = fmt.id !== 'png' ? quality / 100 : undefined;

      canvas.toBlob((blob) => {
        if (!blob) { setErrorMsg('فشل إنشاء الصورة'); setIsExporting(false); return; }
        downloadBlob(blob, `${project.name || 'مشروع'}.${fmt.ext}`);
        setProgress(100);
        setDone(true);
        setIsExporting(false);
      }, mime, qualityVal);
    } catch (err) {
      setErrorMsg(String(err));
      setIsExporting(false);
    }
  }, [selectedFmt, selectedResObj, quality, project, drawFrame, ensureMediaLoaded]);

  const exportAudio = useCallback(async () => {
    setIsExporting(true);
    setProgress(0);
    setErrorMsg('');
    cancelRef.current = false;

    try {
      // Collect all audio clips from timeline — check both src and url fields
      const audioClips = project.tracks.flatMap(t =>
        t.clips.filter(c => {
          const mediaUrl = c.src || c.url;
          return (c.type === 'audio' || c.type === 'video') && mediaUrl && !c.audioMuted;
        })
      );

      if (audioClips.length === 0) {
        setErrorMsg('لا توجد مقاطع صوتية في المشروع. أضف مقاطع صوت أو فيديو أولاً.');
        setIsExporting(false);
        return;
      }

      const sampleRate = 44100;
      const durationSec = Math.max(project.duration, 1);
      const offlineCtx = new OfflineAudioContext(2, Math.ceil(sampleRate * durationSec), sampleRate);

      setProgress(20);

      // Load and schedule each audio clip
      const loadPromises = audioClips.map(async (clip) => {
        const mediaUrl = clip.src || clip.url;
        if (!mediaUrl) return;
        try {
          const resp = await fetch(mediaUrl);
          const arrayBuf = await resp.arrayBuffer();
          const audioBuf = await offlineCtx.decodeAudioData(arrayBuf);
          const srcNode = offlineCtx.createBufferSource();
          srcNode.buffer = audioBuf;
          srcNode.connect(offlineCtx.destination);
          const trimOffset = clip.trimStart ?? 0;
          const dur = Math.min(clip.duration, audioBuf.duration - trimOffset);
          srcNode.start(clip.startTime, trimOffset, dur);
        } catch {
          // Skip unloadable clips silently
        }
      });

      setProgress(50);
      await Promise.all(loadPromises);

      if (cancelRef.current) { setIsExporting(false); return; }
      setProgress(70);

      const renderedBuffer = await offlineCtx.startRendering();
      setProgress(85);

      // Encode to WAV
      const numChannels = renderedBuffer.numberOfChannels;
      const numFrames = renderedBuffer.length;
      const bitsPerSample = 16;
      const byteRate = sampleRate * numChannels * bitsPerSample / 8;
      const blockAlign = numChannels * bitsPerSample / 8;
      const dataSize = numFrames * blockAlign;
      const buf = new ArrayBuffer(44 + dataSize);
      const view = new DataView(buf);
      const ws = (o: number, s: string) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
      ws(0, 'RIFF'); view.setUint32(4, 36 + dataSize, true); ws(8, 'WAVE');
      ws(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
      view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true);
      view.setUint32(28, byteRate, true); view.setUint16(32, blockAlign, true);
      view.setUint16(34, bitsPerSample, true); ws(36, 'data'); view.setUint32(40, dataSize, true);

      let offset = 44;
      for (let i = 0; i < numFrames; i++) {
        for (let ch = 0; ch < numChannels; ch++) {
          const sample = Math.max(-1, Math.min(1, renderedBuffer.getChannelData(ch)[i]));
          view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
          offset += 2;
        }
      }

      const wavBlob = new Blob([buf], { type: 'audio/wav' });

      // If MP3 requested, convert via FFmpeg
      if (selectedFmt === 'mp3') {
        setProgress(88);
        try {
          const ffmpeg = new FFmpeg();
          const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
          await ffmpeg.load({
            coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
            wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
          });
          setProgress(94);
          const inputData = await fetchFile(wavBlob);
          await ffmpeg.writeFile('input.wav', inputData);
          await ffmpeg.exec(['-i', 'input.wav', '-codec:a', 'libmp3lame', '-qscale:a', '2', 'output.mp3']);
          const mp3Data = await ffmpeg.readFile('output.mp3');
          const raw = typeof mp3Data === 'string' ? new TextEncoder().encode(mp3Data) : (mp3Data as Uint8Array);
          const copy = new Uint8Array(raw.length);
          copy.set(raw);
          const mp3Blob = new Blob([copy], { type: 'audio/mpeg' });
          downloadBlob(mp3Blob, `${project.name || 'مشروع'}.mp3`);
          ffmpeg.terminate();
        } catch {
          // Fallback: download as WAV
          downloadBlob(wavBlob, `${project.name || 'مشروع'}.wav`);
          setErrorMsg('تعذّر تحويل إلى MP3 — تم تنزيله كـ WAV');
        }
      } else {
        downloadBlob(wavBlob, `${project.name || 'مشروع'}.wav`);
      }

      setProgress(100);
      setDone(true);
    } catch (err) {
      setErrorMsg('فشل تصدير الصوت: ' + String(err));
    } finally {
      setIsExporting(false);
    }
  }, [project, selectedFmt]);

  const exportVideo = useCallback(async () => {
    setIsExporting(true);
    setProgress(0);
    setErrorMsg('');
    cancelRef.current = false;

    const fmt = VIDEO_FORMATS.find(f => f.id === selectedFmt);
    if (!fmt || !fmt.supported) {
      setErrorMsg('هذه الصيغة تتطلب FFmpeg وستكون متاحة قريباً');
      setIsExporting(false);
      return;
    }

    try {
      await ensureMediaLoaded(project.tracks);
      setProgress(5);

      const canvas = document.createElement('canvas');
      canvas.width = selectedResObj.w;
      canvas.height = selectedResObj.h;
      const ctx = canvas.getContext('2d')!;

      let mimeType = fmt.mimeType;
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        const fallbacks = ['video/webm;codecs=vp8', 'video/webm;codecs=vp9', 'video/webm'];
        mimeType = fallbacks.find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm';
      }

      const bitsPerSec = Math.floor(selectedResObj.bitrate * (quality / 100));
      const stream = canvas.captureStream(fps);
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: bitsPerSec });
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

      const convertWithFFmpeg = async (webmBlob: Blob, targetExt: string): Promise<Blob> => {
        const ffmpeg = new FFmpeg();
        setProgress(96);
        try {
          const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
          await ffmpeg.load({
            coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
            wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
          });
          const inputData = await fetchFile(webmBlob);
          await ffmpeg.writeFile('input.webm', inputData);
          const outputFile = `output.${targetExt}`;
          if (targetExt === 'mp4') {
            await ffmpeg.exec(['-i', 'input.webm', '-c:v', 'libx264', '-preset', 'fast', '-crf', '22', '-c:a', 'aac', outputFile]);
          } else if (targetExt === 'mov') {
            await ffmpeg.exec(['-i', 'input.webm', '-c:v', 'libx264', '-preset', 'fast', '-crf', '22', '-c:a', 'aac', outputFile]);
          } else {
            await ffmpeg.exec(['-i', 'input.webm', outputFile]);
          }
          const data = await ffmpeg.readFile(outputFile);
          const mimeTypes: Record<string, string> = { mp4: 'video/mp4', mov: 'video/quicktime', mkv: 'video/x-matroska' };
          // Convert to buffer that Blob accepts
          // Force Uint8Array to avoid SharedArrayBuffer issues
          const raw = typeof data === 'string' ? new TextEncoder().encode(data) : (data as Uint8Array);
          const copy = new Uint8Array(raw.length);
          copy.set(raw);
          return new Blob([copy], { type: mimeTypes[targetExt] || 'video/mp4' });
        } catch {
          return webmBlob;
        } finally {
          ffmpeg.terminate();
        }
      };

      recorder.onstop = async () => {
        const webmBlob = new Blob(chunks, { type: 'video/webm' });
        const needsConvert = ['mp4', 'mov', 'mkv'].includes(fmt.ext);
        if (needsConvert) {
          setProgress(95);
          let succeeded = false;
          try {
            const convertedBlob = await convertWithFFmpeg(webmBlob, fmt.ext);
            downloadBlob(convertedBlob, `${project.name || 'مشروع'}.${fmt.ext}`);
            succeeded = true;
          } catch {
            // fall through to webm fallback
          }
          if (!succeeded) {
            // Fallback: always use .webm extension to avoid invalid files
            downloadBlob(webmBlob, `${project.name || 'مشروع'}.webm`);
            setErrorMsg('تعذّر تحويل الملف إلى ' + fmt.ext.toUpperCase() + ' — تم تنزيله بصيغة WebM');
          }
        } else {
          downloadBlob(webmBlob, `${project.name || 'مشروع'}.${fmt.ext}`);
        }
        setProgress(100);
        setDone(true);
        setIsExporting(false);
      };

      recorder.onerror = (e) => {
        setErrorMsg('خطأ في التسجيل: ' + (e as ErrorEvent).message);
        setIsExporting(false);
      };

      recorder.start(200);
      const duration = Math.max(project.duration * 1000, 2000);
      const startTime = Date.now();
      let frameIdx = 0;
      const totalClipsCount = project.tracks.reduce((a, t) => a + t.clips.length, 0);

      const drawNextFrame = () => {
        if (cancelRef.current) { recorder.stop(); return; }
        const elapsed = Date.now() - startTime;
        const pct = Math.min(elapsed / duration, 1);
        setProgress(5 + Math.floor(pct * 93));
        const currentTimeSec = pct * project.duration;

        if (totalClipsCount > 0) {
          drawFrame(ctx, project.tracks, currentTimeSec);
        } else {
          buildSceneCanvas(ctx, canvas, project, pct, frameIdx);
        }
        frameIdx++;

        if (elapsed < duration) {
          setTimeout(drawNextFrame, 1000 / fps);
        } else {
          recorder.stop();
        }
      };

      drawNextFrame();
    } catch (err) {
      setErrorMsg('خطأ غير متوقع: ' + String(err));
      setIsExporting(false);
    }
  }, [selectedFmt, selectedResObj, fps, quality, project, drawFrame, ensureMediaLoaded]);

  const handleExport = () => {
    setDone(false);
    setErrorMsg('');
    if (exportType === 'image') exportImage();
    else if (exportType === 'audio') exportAudio();
    else exportVideo();
  };

  const handleTypeChange = (type: 'video' | 'audio' | 'image') => {
    setExportType(type);
    setDone(false);
    setErrorMsg('');
    if (type === 'video') setSelectedFmt('webm');
    else if (type === 'audio') setSelectedFmt('wav');
    else setSelectedFmt('png');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget && !isExporting) onClose(); }}
    >
      <div
        className="relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden fade-scale-in"
        style={{
          background: 'hsl(var(--card))',
          border: '1px solid hsl(var(--border))',
          boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 45%))' }}>
              <Download size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold">استخراج المشروع</h2>
              <p className="text-[10px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{project.name} — {totalClips} مقطع</p>
            </div>
          </div>
          <button onClick={() => { if (!isExporting) onClose(); }} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10">
            <X size={16} style={{ color: 'hsl(var(--muted-foreground))' }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5">
          {/* Export Type */}
          <div>
            <p className="text-[11px] font-semibold mb-2.5" style={{ color: 'hsl(var(--muted-foreground))' }}>نوع الاستخراج</p>
            <div className="grid grid-cols-3 gap-2">
              {(([
                { id: 'video', label: 'فيديو', icon: <Video size={16} />, color: '#7c3aed', desc: 'WebM مدعوم' },
                { id: 'audio', label: 'صوت فقط', icon: <Music size={16} />, color: '#059669', desc: 'WAV مدعوم' },
                { id: 'image', label: 'لقطة شاشة', icon: <Image size={16} />, color: '#2563eb', desc: 'PNG / JPEG / WebP' },
              ] as { id: 'video' | 'audio' | 'image'; label: string; icon: ReactNode; color: string; desc: string }[])).map(t => (
                <button
                  key={t.id}
                  onClick={() => handleTypeChange(t.id)}
                  className="py-3 px-4 rounded-xl flex flex-col items-center gap-1 transition-all border"
                  style={exportType === t.id ? {
                    background: `${t.color}22`,
                    borderColor: t.color,
                    color: t.color,
                    boxShadow: `0 0 16px ${t.color}33`,
                  } : {
                    background: 'hsl(var(--secondary))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--muted-foreground))',
                  }}
                >
                  {t.icon}
                  <span className="text-xs font-medium">{t.label}</span>
                  <span className="text-[9px] opacity-70">{t.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <p className="text-[11px] font-semibold mb-2.5" style={{ color: 'hsl(var(--muted-foreground))' }}>صيغة الملف</p>
            <div className="grid grid-cols-3 gap-2">
              {formats.map(fmt => (
                <button
                  key={fmt.id}
                  onClick={() => fmt.supported && setSelectedFmt(fmt.id)}
                  disabled={!fmt.supported}
                  className="p-3 rounded-xl text-right transition-all border relative"
                  style={selectedFmt === fmt.id ? {
                    background: 'hsl(var(--primary) / 0.15)',
                    borderColor: 'hsl(var(--primary))',
                  } : fmt.supported ? {
                    background: 'hsl(var(--secondary))',
                    borderColor: 'hsl(var(--border))',
                    cursor: 'pointer',
                  } : {
                    background: 'hsl(var(--muted))',
                    borderColor: 'hsl(var(--border))',
                    opacity: 0.5,
                    cursor: 'not-allowed',
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{fmt.icon}</span>
                    {!fmt.supported && (
                      <span className="text-[8px] px-1 py-0.5 rounded" style={{ background: 'hsl(var(--muted-foreground) / 0.2)', color: 'hsl(var(--muted-foreground))' }}>قريباً</span>
                    )}
                    {('note' in fmt) && (fmt as { note?: string }).note && (
                      <span className="text-[8px] px-1 py-0.5 rounded" style={{ background: 'hsl(var(--primary) / 0.15)', color: 'hsl(var(--primary))' }}>
                        <Info size={8} className="inline" />
                      </span>
                    )}
                    {selectedFmt === fmt.id && <Check size={10} style={{ color: 'hsl(var(--primary))' }} />}
                  </div>
                  <p className="text-xs font-bold">{fmt.label}</p>
                  <p className="text-[9px] mt-0.5 leading-tight" style={{ color: 'hsl(var(--muted-foreground))' }}>{fmt.desc}</p>
                </button>
              ))}
            </div>
            {'note' in (selectedFmtObj || {}) && (selectedFmtObj as { note?: string }).note && (
              <p className="text-[9px] mt-1.5 flex items-center gap-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <Info size={9} />
                {(selectedFmtObj as { note?: string }).note}
              </p>
            )}
          </div>

          {/* Resolution (video + image) */}
          {exportType !== 'audio' && (
            <div>
              <p className="text-[11px] font-semibold mb-2" style={{ color: 'hsl(var(--muted-foreground))' }}>الدقة</p>
              <div className="space-y-1.5">
                {RESOLUTIONS.map(res => (
                  <button
                    key={res.id}
                    onClick={() => setSelectedRes(res.id)}
                    className="w-full flex items-center justify-between px-4 py-2 rounded-xl transition-all border"
                    style={selectedRes === res.id ? {
                      background: 'hsl(var(--primary) / 0.12)',
                      borderColor: 'hsl(var(--primary))',
                    } : {
                      background: 'hsl(var(--secondary))',
                      borderColor: 'hsl(var(--border))',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full border-2 flex items-center justify-center" style={{ borderColor: selectedRes === res.id ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                        {selectedRes === res.id && <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--primary))' }} />}
                      </div>
                      <span className="text-xs font-medium">{res.label}</span>
                      {res.badge && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold" style={{ background: 'hsl(var(--primary) / 0.2)', color: 'hsl(var(--primary))' }}>
                          {res.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{res.w}×{res.h}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FPS + Quality (video only) */}
          {exportType === 'video' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>معدل الإطارات</p>
                  <span className="text-[11px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{fps} FPS</span>
                </div>
                <div className="flex gap-1.5">
                  {[24, 30, 60].map(f => (
                    <button key={f} onClick={() => setFps(f)} className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                      style={fps === f ? { background: 'hsl(var(--primary))', color: 'white' } : { background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>جودة الفيديو</p>
                  <span className="text-[11px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{quality}%</span>
                </div>
                <input type="range" min={20} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ background: `linear-gradient(to left, hsl(var(--primary)) ${quality}%, hsl(var(--secondary)) ${quality}%)` }} />
              </div>
            </div>
          )}

          {/* Quality (image + audio) */}
          {(exportType === 'image' && selectedFmt !== 'png') && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>جودة الصورة</p>
                <span className="text-[11px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{quality}%</span>
              </div>
              <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to left, hsl(var(--primary)) ${quality}%, hsl(var(--secondary)) ${quality}%)` }} />
            </div>
          )}

          {/* Summary */}
          <div className="p-4 rounded-xl" style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}>
            <p className="text-[10px] font-semibold mb-2" style={{ color: 'hsl(var(--muted-foreground))' }}>ملخص الاستخراج</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: 'الصيغة', value: (selectedFmtObj?.label || selectedFmt).toUpperCase() },
                { label: 'المدة', value: exportType === 'image' ? 'لقطة' : `${project.duration}ث` },
                { label: exportType !== 'audio' ? 'الدقة' : 'القنوات', value: exportType !== 'audio' ? selectedResObj.label.split(' ')[0] : 'ستيريو' },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.label}</p>
                  <p className="text-xs font-bold mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>جاري الاستخراج...</span>
                <span className="text-xs font-mono" style={{ color: 'hsl(var(--primary))' }}>{progress}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(263 100% 70%))', boxShadow: '0 0 8px hsl(var(--primary) / 0.6)' }} />
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: '#dc262622', border: '1px solid #dc2626' }}>
              <X size={14} color="#dc2626" />
              <p className="text-xs text-red-400">{errorMsg}</p>
            </div>
          )}

          {done && (
            <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: '#05966933', border: '1px solid #059669' }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#059669' }}>
                <Check size={14} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-green-400">تم الاستخراج بنجاح!</p>
                <p className="text-[10px] text-green-400/70">تم تحميل الملف تلقائياً إلى جهازك</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center justify-between shrink-0" style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--muted) / 0.5)' }}>
          <button onClick={() => { if (!isExporting) onClose(); }} className="px-4 py-2 rounded-xl text-sm transition-all hover:bg-white/5" style={{ color: 'hsl(var(--muted-foreground))' }}>
            إغلاق
          </button>
          <button
            onClick={done ? onClose : () => { setErrorMsg(''); handleExport(); }}
            disabled={isExporting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: done ? '#059669' : errorMsg ? '#dc2626' : 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 100% 55%))',
              color: 'white',
              opacity: isExporting ? 0.8 : 1,
              boxShadow: done ? '0 4px 16px #05966944' : '0 4px 16px hsl(var(--primary) / 0.4)',
            }}
          >
            {isExporting ? (
              <><Loader2 size={15} className="animate-spin" />جاري الاستخراج...</>
            ) : done ? (
              <><Check size={15} />تم بنجاح</>
            ) : errorMsg ? (
              <><Download size={15} />أعد المحاولة</>
            ) : (
              <><Download size={15} />استخراج</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
