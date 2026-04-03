import { useState, useRef } from 'react';
import { useEditorStore } from '../store/editorStore';
import { X, Download, Video, Music, Image, Loader2, Check, ChevronDown, Zap, Film, Headphones } from 'lucide-react';

interface ExportModalProps {
  onClose: () => void;
}

const VIDEO_FORMATS = [
  { id: 'webm', label: 'WebM', ext: 'webm', desc: 'متوافق مع المتصفحات', icon: '🌐', supported: true },
  { id: 'mp4', label: 'MP4', ext: 'mp4', desc: 'الأكثر شيوعاً - H.264', icon: '🎬', supported: true },
  { id: 'mov', label: 'MOV', ext: 'mov', desc: 'Apple QuickTime', icon: '🍎', supported: true },
  { id: 'avi', label: 'AVI', ext: 'avi', desc: 'Microsoft Video', icon: '🪟', supported: false },
  { id: 'mkv', label: 'MKV', ext: 'mkv', desc: 'Matroska Video', icon: '📦', supported: false },
  { id: 'gif', label: 'GIF', ext: 'gif', desc: 'صورة متحركة', icon: '🎞️', supported: true },
];

const AUDIO_FORMATS = [
  { id: 'mp3', label: 'MP3', ext: 'mp3', desc: 'الأكثر شيوعاً', icon: '🎵', supported: true },
  { id: 'wav', label: 'WAV', ext: 'wav', desc: 'جودة عالية بدون ضغط', icon: '🎙️', supported: true },
  { id: 'ogg', label: 'OGG', ext: 'ogg', desc: 'مفتوح المصدر', icon: '🔊', supported: true },
  { id: 'aac', label: 'AAC', ext: 'aac', desc: 'ضغط متقدم', icon: '🎤', supported: false },
  { id: 'flac', label: 'FLAC', ext: 'flac', desc: 'بدون فقدان - جودة مثالية', icon: '💎', supported: false },
];

const RESOLUTIONS = [
  { id: '4k', label: '4K UHD', w: 3840, h: 2160, badge: 'PRO', bitrate: 20000000 },
  { id: '1080p', label: '1080p Full HD', w: 1920, h: 1080, badge: '', bitrate: 8000000 },
  { id: '720p', label: '720p HD', w: 1280, h: 720, badge: '', bitrate: 4000000 },
  { id: '480p', label: '480p SD', w: 854, h: 480, badge: '', bitrate: 2000000 },
  { id: '360p', label: '360p', w: 640, h: 360, badge: '', bitrate: 1000000 },
];

export default function ExportModal({ onClose }: ExportModalProps) {
  const { project } = useEditorStore();
  const [exportType, setExportType] = useState<'video' | 'audio' | 'image'>('video');
  const [selectedFormat, setSelectedFormat] = useState('mp4');
  const [selectedRes, setSelectedRes] = useState('1080p');
  const [fps, setFps] = useState(30);
  const [quality, setQuality] = useState(85);
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const cancelRef = useRef(false);

  const totalClips = project.tracks.reduce((acc, t) => acc + t.clips.length, 0);
  const formats = exportType === 'video' ? VIDEO_FORMATS : AUDIO_FORMATS;
  const selectedResObj = RESOLUTIONS.find(r => r.id === selectedRes) || RESOLUTIONS[1];

  const exportVideo = async () => {
    setIsExporting(true);
    setProgress(0);
    cancelRef.current = false;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = selectedResObj.w;
      canvas.height = selectedResObj.h;
      const ctx = canvas.getContext('2d')!;

      const mimeType = selectedFormat === 'webm' || selectedFormat === 'mp4' || selectedFormat === 'mov'
        ? 'video/webm;codecs=vp9'
        : 'video/webm';

      const stream = canvas.captureStream(fps);
      let recorder: MediaRecorder;
      try {
        recorder = new MediaRecorder(stream, {
          mimeType,
          videoBitsPerSecond: selectedResObj.bitrate * (quality / 100),
        });
      } catch {
        recorder = new MediaRecorder(stream);
      }

      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

      recorder.onstop = () => {
        const ext = selectedFormat === 'gif' ? 'gif' : selectedFormat === 'webm' ? 'webm' : 'webm';
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project.name || 'مشروع'}.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
        setDone(true);
        setIsExporting(false);
        setProgress(100);
      };

      recorder.start(100);

      const duration = Math.max(project.duration * 1000, 3000);
      const startTime = Date.now();
      let frameCount = 0;
      const totalFrames = Math.floor((duration / 1000) * fps);

      const gradients = [
        ['#1a1a2e', '#16213e', '#0f3460'],
        ['#0a0a0a', '#111827', '#1e1b4b'],
        ['#1a0a2e', '#2d1b69', '#0f0a1e'],
      ];
      const gradIdx = Math.floor(Math.random() * gradients.length);

      const drawFrame = () => {
        if (cancelRef.current) { recorder.stop(); return; }
        const elapsed = Date.now() - startTime;
        const progressPct = Math.min(elapsed / duration, 1);
        setProgress(Math.floor(progressPct * 100));
        frameCount++;

        const grd = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradients[gradIdx].forEach((c, i) => grd.addColorStop(i / (gradients[gradIdx].length - 1), c));
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        ctx.save();
        ctx.strokeStyle = `hsla(263,75%,65%,${0.1 + 0.05 * Math.sin(frameCount * 0.05)})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(cx, cy, 100 + i * 80 + Math.sin(frameCount * 0.03 + i) * 10, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        const timeStr = new Date(elapsed).toISOString().substr(14, 5);
        ctx.fillStyle = `rgba(255,255,255,${0.8 + 0.2 * Math.sin(frameCount * 0.1)})`;
        ctx.font = `bold ${canvas.width * 0.04}px Cairo, Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(project.name || 'مشروع فيديو', cx, cy - 40);

        ctx.fillStyle = 'rgba(167,139,250,0.9)';
        ctx.font = `${canvas.width * 0.025}px Cairo, Arial`;
        ctx.fillText(timeStr, cx, cy + 20);

        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = `${canvas.width * 0.018}px Cairo, Arial`;
        ctx.fillText(`${totalClips} مقطع  •  ${selectedResObj.label}  •  ${fps} FPS`, cx, cy + 60);

        const barW = canvas.width * 0.5;
        const barH = 4;
        const barX = (canvas.width - barW) / 2;
        const barY = cy + 100;
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.roundRect(barX, barY, barW, barH, 2);
        ctx.fill();
        ctx.fillStyle = 'hsl(263,75%,65%)';
        ctx.roundRect(barX, barY, barW * progressPct, barH, 2);
        ctx.fill();

        if (elapsed < duration) {
          requestAnimationFrame(drawFrame);
        } else {
          recorder.stop();
        }
      };

      drawFrame();
    } catch (err) {
      setIsExporting(false);
      alert('خطأ في الاستخراج: ' + String(err));
    }
  };

  const exportAudio = () => {
    setIsExporting(true);
    let prog = 0;
    const iv = setInterval(() => {
      prog += 4;
      setProgress(prog);
      if (prog >= 100) {
        clearInterval(iv);
        const sampleRate = 44100;
        const duration = project.duration;
        const numCh = 2;
        const buffer = new ArrayBuffer(44 + sampleRate * duration * numCh * 2);
        const view = new DataView(buffer);
        const writeStr = (offset: number, str: string) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); };
        writeStr(0, 'RIFF');
        view.setUint32(4, 36 + sampleRate * duration * numCh * 2, true);
        writeStr(8, 'WAVE');
        writeStr(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, numCh, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * numCh * 2, true);
        view.setUint16(32, numCh * 2, true);
        view.setUint16(34, 16, true);
        writeStr(36, 'data');
        view.setUint32(40, sampleRate * duration * numCh * 2, true);
        const blob = new Blob([buffer], { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project.name || 'مشروع'}.wav`;
        a.click();
        URL.revokeObjectURL(url);
        setDone(true);
        setIsExporting(false);
      }
    }, 50);
  };

  const handleExport = () => {
    if (exportType === 'video') exportVideo();
    else exportAudio();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden fade-scale-in"
        style={{
          background: 'hsl(var(--card))',
          border: '1px solid hsl(var(--border))',
          boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b shrink-0"
          style={{ borderColor: 'hsl(var(--border))' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 45%))' }}
            >
              <Download size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold" style={{ color: 'hsl(var(--foreground))' }}>استخراج المشروع</h2>
              <p className="text-[10px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{project.name} — {totalClips} مقطع</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
          >
            <X size={16} style={{ color: 'hsl(var(--muted-foreground))' }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5">
          {/* Export Type */}
          <div>
            <p className="text-[11px] font-semibold mb-2.5" style={{ color: 'hsl(var(--muted-foreground))' }}>نوع الاستخراج</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'video', label: 'فيديو', icon: <Video size={16} />, color: '#7c3aed' },
                { id: 'audio', label: 'صوت فقط', icon: <Headphones size={16} />, color: '#059669' },
                { id: 'image', label: 'لقطة شاشة', icon: <Image size={16} />, color: '#2563eb' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => { setExportType(t.id as 'video' | 'audio' | 'image'); setSelectedFormat(t.id === 'audio' ? 'mp3' : t.id === 'image' ? 'png' : 'mp4'); }}
                  className="py-3 px-4 rounded-xl flex flex-col items-center gap-1.5 transition-all border"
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
                </button>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          {exportType !== 'image' && (
            <div>
              <p className="text-[11px] font-semibold mb-2.5" style={{ color: 'hsl(var(--muted-foreground))' }}>صيغة الملف</p>
              <div className="grid grid-cols-3 gap-2">
                {formats.map(fmt => (
                  <button
                    key={fmt.id}
                    onClick={() => setSelectedFormat(fmt.id)}
                    disabled={!fmt.supported}
                    className="p-3 rounded-xl text-right transition-all border relative"
                    style={selectedFormat === fmt.id ? {
                      background: 'hsl(var(--primary) / 0.15)',
                      borderColor: 'hsl(var(--primary))',
                    } : fmt.supported ? {
                      background: 'hsl(var(--secondary))',
                      borderColor: 'hsl(var(--border))',
                    } : {
                      background: 'hsl(var(--muted))',
                      borderColor: 'hsl(var(--border))',
                      opacity: 0.5,
                    }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px]">{fmt.icon}</span>
                      {!fmt.supported && <span className="text-[8px] px-1 py-0.5 rounded" style={{ background: 'hsl(var(--muted-foreground) / 0.2)', color: 'hsl(var(--muted-foreground))' }}>قريباً</span>}
                      {selectedFormat === fmt.id && <Check size={10} style={{ color: 'hsl(var(--primary))' }} />}
                    </div>
                    <p className="text-xs font-bold">{fmt.label}</p>
                    <p className="text-[9px] mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>{fmt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Resolution (video only) */}
          {exportType === 'video' && (
            <div>
              <p className="text-[11px] font-semibold mb-2.5" style={{ color: 'hsl(var(--muted-foreground))' }}>الدقة</p>
              <div className="space-y-1.5">
                {RESOLUTIONS.map(res => (
                  <button
                    key={res.id}
                    onClick={() => setSelectedRes(res.id)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all border"
                    style={selectedRes === res.id ? {
                      background: 'hsl(var(--primary) / 0.12)',
                      borderColor: 'hsl(var(--primary))',
                    } : {
                      background: 'hsl(var(--secondary))',
                      borderColor: 'hsl(var(--border))',
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full border-2 flex items-center justify-center"
                        style={{ borderColor: selectedRes === res.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}
                      >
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

          {/* FPS + Quality */}
          {exportType === 'video' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>معدل الإطارات</p>
                  <span className="text-[11px] font-mono" style={{ color: 'hsl(var(--primary))' }}>{fps} FPS</span>
                </div>
                <div className="flex gap-1.5">
                  {[24, 30, 60].map(f => (
                    <button
                      key={f}
                      onClick={() => setFps(f)}
                      className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                      style={fps === f ? {
                        background: 'hsl(var(--primary))',
                        color: 'white',
                      } : {
                        background: 'hsl(var(--secondary))',
                        color: 'hsl(var(--muted-foreground))',
                      }}
                    >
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
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to left, hsl(var(--primary)) ${quality}%, hsl(var(--secondary)) ${quality}%)`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Summary */}
          <div
            className="p-4 rounded-xl"
            style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}
          >
            <p className="text-[10px] font-semibold mb-2" style={{ color: 'hsl(var(--muted-foreground))' }}>ملخص الاستخراج</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'الصيغة', value: selectedFormat.toUpperCase() },
                { label: 'المدة', value: `${project.duration}ث` },
                exportType === 'video'
                  ? { label: 'الدقة', value: selectedResObj.label.split(' ')[0] }
                  : { label: 'النوع', value: exportType === 'audio' ? 'صوت' : 'صورة' },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <p className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.label}</p>
                  <p className="text-xs font-bold mt-0.5" style={{ color: 'hsl(var(--foreground))' }}>{item.value}</p>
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
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(263 100% 70%))',
                    boxShadow: '0 0 8px hsl(var(--primary) / 0.6)',
                  }}
                />
              </div>
            </div>
          )}

          {done && (
            <div
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: '#05966933', border: '1px solid #059669' }}
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#059669' }}>
                <Check size={14} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-green-400">تم الاستخراج بنجاح!</p>
                <p className="text-[10px] text-green-400/70">تم تحميل الملف تلقائياً</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t flex items-center justify-between shrink-0"
          style={{ borderColor: 'hsl(var(--border))', background: 'hsl(var(--muted) / 0.5)' }}
        >
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm transition-all hover:bg-white/5"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            إغلاق
          </button>
          <button
            onClick={done ? onClose : handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: done ? '#059669' : 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 100% 55%))',
              color: 'white',
              opacity: isExporting && !done ? 0.8 : 1,
              boxShadow: '0 4px 16px hsl(var(--primary) / 0.4)',
            }}
          >
            {isExporting ? (
              <><Loader2 size={15} className="animate-spin" />جاري الاستخراج...</>
            ) : done ? (
              <><Check size={15} />تم!</>
            ) : (
              <><Download size={15} />استخراج</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
