import { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { MediaItem } from '../../types/editor';
import { Upload, Search, Plus, Image, Video, Music, Loader2, Globe, Mic, StopCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { searchPexelsPhotos, searchPexelsVideos, searchOpenVerseImages, searchOpenVerseAudio, OpenVerseImage, OpenVerseAudio, PexelsPhoto, PexelsVideo } from '../../lib/api';

type TabType = 'local' | 'images' | 'videos' | 'audio' | 'record';

interface UploadingItem {
  id: string;
  name: string;
  progress: number;   // 0-100
  type: 'video' | 'audio' | 'image';
  sizeMB: number;
  done: boolean;
}

// ── Coffee-cup upload progress card ──────────────────────────────
function UploadCard({ item }: { item: UploadingItem }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const dash = circ * (item.progress / 100);

  return (
    <div
      className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center gap-1 p-2 select-none"
      style={{
        aspectRatio: '1',
        background: item.done
          ? 'linear-gradient(135deg, #1e3a5f, #1e4080)'
          : 'linear-gradient(135deg, #0f172a, #1e293b)',
        border: `1.5px solid ${item.done ? '#22d3ee60' : '#3b82f660'}`,
        boxShadow: item.done ? '0 0 16px #22d3ee30' : 'none',
      }}
    >
      {/* Circular progress ring + icon */}
      <div className="relative flex items-center justify-center" style={{ width: 56, height: 56 }}>
        <svg width={56} height={56} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
          {/* Track */}
          <circle cx={28} cy={28} r={r} fill="none" stroke="#1e40af40" strokeWidth={4} />
          {/* Progress arc */}
          <circle
            cx={28} cy={28} r={r} fill="none"
            stroke={item.done ? '#22d3ee' : '#3b82f6'}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: 'stroke-dasharray 0.25s ease, stroke 0.3s' }}
          />
        </svg>
        {/* Icon */}
        <div className="z-10 text-center" style={{ fontSize: 20, lineHeight: 1 }}>
          {item.done ? '✅' : item.type === 'video' ? '🎬' : item.type === 'audio' ? '🎵' : '🖼️'}
        </div>
        {/* Steam animation (only while uploading) */}
        {!item.done && (
          <div className="absolute -top-2 left-1/2 flex gap-1" style={{ transform: 'translateX(-50%)' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 3, height: 8, borderRadius: 2,
                background: '#60a5fa',
                opacity: 0.7,
                animation: `steam 1.2s ease-in-out ${i * 0.3}s infinite`,
              }} />
            ))}
          </div>
        )}
      </div>

      {/* Progress text */}
      <div className="text-center">
        <div className="text-[11px] font-bold" style={{ color: item.done ? '#22d3ee' : '#60a5fa' }}>
          {item.done ? 'اكتمل ✓' : `${Math.round(item.progress)}%`}
        </div>
        <div className="text-[8px] opacity-60 truncate max-w-[70px]" style={{ color: '#94a3b8' }}>
          {item.name.length > 10 ? item.name.slice(0, 9) + '…' : item.name}
        </div>
        {!item.done && (
          <div className="text-[7px] mt-0.5" style={{ color: '#64748b' }}>
            {item.sizeMB.toFixed(1)} MB
          </div>
        )}
      </div>
    </div>
  );
}

export default function MediaPanel() {
  const { mediaLibrary, addMediaItem, addClip, project, currentTime } = useEditorStore();
  const [tab, setTab] = useState<TabType>('local');
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<(OpenVerseImage | OpenVerseAudio | PexelsPhoto | PexelsVideo)[]>([]);
  const [searchError, setSearchError] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const [uploadingItems, setUploadingItems] = useState<UploadingItem[]>([]);

  // ── Steam keyframe animation injected once ──────────────────────
  useEffect(() => {
    const id = 'steam-keyframes';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.textContent = `
        @keyframes steam {
          0%   { transform: translateY(0)  scaleX(1);   opacity: 0.7; }
          50%  { transform: translateY(-6px) scaleX(1.4); opacity: 0.4; }
          100% { transform: translateY(-12px) scaleX(0.8); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // ── Process a single file with animated progress ───────────────
  const processFile = (file: File) => {
    const uid = Math.random().toString(36).substr(2, 9);
    const type: 'video' | 'audio' | 'image' = file.type.startsWith('video') ? 'video'
      : file.type.startsWith('audio') ? 'audio' : 'image';
    const sizeMB = file.size / (1024 * 1024);

    // Add uploading placeholder
    setUploadingItems(prev => [...prev, { id: uid, name: file.name, progress: 0, type, sizeMB, done: false }]);

    // Animate progress to 40% immediately (reading)
    let prog = 0;
    const tick = () => {
      prog = Math.min(prog + (Math.random() * 12 + 6), 40);
      setUploadingItems(prev => prev.map(u => u.id === uid ? { ...u, progress: prog } : u));
    };
    const timer = setInterval(tick, 120);

    const url = URL.createObjectURL(file);

    const finish = (extraData: Partial<MediaItem> = {}) => {
      clearInterval(timer);
      // Animate to 100%
      let p = prog;
      const done = setInterval(() => {
        p = Math.min(p + 15, 100);
        setUploadingItems(prev => prev.map(u => u.id === uid ? { ...u, progress: p, done: p >= 100 } : u));
        if (p >= 100) {
          clearInterval(done);
          const item: MediaItem = {
            id: uid, type, name: file.name, url, source: 'local',
            thumbnail: type === 'image' ? url : undefined,
            ...extraData,
          };
          addMediaItem(item);
          // Remove from uploading list after 1.5s
          setTimeout(() => setUploadingItems(prev => prev.filter(u => u.id !== uid)), 1500);
        }
      }, 80);
    };

    if (type === 'video' || type === 'audio') {
      // Get duration via HTML5 media element
      const media = type === 'video' ? document.createElement('video') : document.createElement('audio');
      media.preload = 'metadata';
      media.onloadedmetadata = () => {
        const duration = media.duration || 10;
        let thumb: string | undefined;
        if (type === 'video') {
          try {
            const canvas = document.createElement('canvas');
            media.currentTime = Math.min(1, duration / 4);
            media.onseeked = () => {
              canvas.width = 160; canvas.height = 90;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.drawImage(media as HTMLVideoElement, 0, 0, 160, 90);
                thumb = canvas.toDataURL('image/jpeg', 0.6);
              }
              finish({ duration, thumbnail: thumb });
            };
          } catch {
            finish({ duration });
          }
        } else {
          finish({ duration });
        }
      };
      media.onerror = () => finish();
      media.src = url;
    } else {
      // Image: brief delay to show animation
      setTimeout(() => finish(), 600 + Math.random() * 400);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(processFile);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (!files) return;
    Array.from(files).forEach(processFile);
  };

  const addToTimeline = (item: { name: string; duration?: number; type: 'video' | 'audio' | 'image'; thumbnail?: string; url?: string; id: string }) => {
    const trackType = item.type === 'audio' ? 'audio' : item.type === 'image' ? 'image' : 'video';
    const track = project.tracks.find(t => t.type === trackType) || project.tracks[0];
    if (!track) return;
    const existingClips = track.clips;
    const lastEnd = existingClips.reduce((max, c) => Math.max(max, c.startTime + c.duration), 0);
    addClip(track.id, {
      type: trackType,
      name: item.name,
      startTime: lastEnd,
      duration: item.duration || 10,
      src: item.url || item.thumbnail,
      color: trackType === 'video' ? '#7c3aed' : trackType === 'audio' ? '#059669' : '#2563eb',
    });
  };

  const performSearch = async () => {
    if (!search.trim()) return;
    setIsSearching(true);
    setSearchError('');
    setResults([]);
    try {
      if (tab === 'images') {
        // Try Pexels first, falls back to OpenVerse on server if no key
        const data = await searchPexelsPhotos(search);
        if (data.photos && data.photos.length > 0) {
          setResults(data.photos);
        } else {
          // Fallback to direct OpenVerse call
          const ovData = await searchOpenVerseImages(search);
          setResults(ovData.results || []);
        }
      } else if (tab === 'videos') {
        const data = await searchPexelsVideos(search);
        if (data.videos && data.videos.length > 0) {
          setResults(data.videos);
        } else {
          setSearchError(data.message || 'لا توجد نتائج فيديو. حاول رفع ملف فيديو محلياً.');
        }
      } else if (tab === 'audio') {
        const data = await searchOpenVerseAudio(search);
        setResults(data.results || []);
        if ((data.results || []).length === 0) setSearchError('لم يتم العثور على نتائج صوتية');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setSearchError(msg);
    } finally {
      setIsSearching(false);
    }
  };

  const addResultToTimeline = (item: OpenVerseImage | OpenVerseAudio | PexelsPhoto | PexelsVideo) => {
    if (tab === 'images') {
      if ('src' in item) {
        // Pexels photo
        const photo = item as PexelsPhoto;
        addToTimeline({ id: String(photo.id), name: photo.alt || `صورة #${photo.id}`, type: 'image', duration: 5, url: photo.src.large, thumbnail: photo.src.medium });
      } else {
        // OpenVerse image
        const img = item as OpenVerseImage;
        addToTimeline({ id: img.id, name: img.title || `صورة`, type: 'image', duration: 5, url: img.url, thumbnail: img.thumbnail });
      }
    } else if (tab === 'videos') {
      const vid = item as PexelsVideo;
      const file = vid.video_files?.find(f => f.quality === 'sd') || vid.video_files?.[0];
      addToTimeline({ id: String(vid.id), name: `فيديو #${vid.id}`, type: 'video', duration: vid.duration, url: file?.link, thumbnail: vid.image });
    } else if (tab === 'audio') {
      const audio = item as OpenVerseAudio;
      addToTimeline({ id: audio.id, name: audio.title || 'مقطع صوتي', type: 'audio', duration: audio.duration || 30, url: audio.audio_url });
    }
  };

  const getResultThumbnail = (item: OpenVerseImage | OpenVerseAudio | PexelsPhoto | PexelsVideo): string => {
    if ('src' in item) return (item as PexelsPhoto).src.medium;
    if ('image' in item) return (item as PexelsVideo).image;
    if ('thumbnail' in item && (item as OpenVerseImage | OpenVerseAudio).thumbnail) return (item as OpenVerseImage | OpenVerseAudio).thumbnail;
    return '';
  };

  const getResultLabel = (item: OpenVerseImage | OpenVerseAudio | PexelsPhoto | PexelsVideo): string => {
    if ('alt' in item) return (item as PexelsPhoto).alt || `صورة`;
    if ('user' in item) return `فيديو ${(item as PexelsVideo).duration}ث`;
    if ('title' in item) return (item as OpenVerseImage | OpenVerseAudio).title;
    return 'عنصر وسائط';
  };

  const startRecording = async () => {
    setRecordingError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setRecordingError('المتصفح لا يدعم التسجيل الصوتي');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordingChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordingChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordingChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const item: MediaItem = {
          id: Math.random().toString(36).substr(2, 9),
          type: 'audio',
          name: `تسجيل ${new Date().toLocaleTimeString('ar')}`,
          url,
          source: 'local',
          duration: recordingTime,
        };
        addMediaItem(item);
        stream.getTracks().forEach(t => t.stop());
      };
      recorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(t => t + 1);
      }, 1000);
    } catch (err: unknown) {
      const e = err as { name?: string };
      if (e?.name === 'NotAllowedError') {
        setRecordingError('تم رفض إذن الميكروفون. يرجى السماح بالوصول.');
      } else if (e?.name === 'NotFoundError') {
        setRecordingError('لم يتم العثور على ميكروفون متصل');
      } else {
        setRecordingError('فشل التسجيل. تأكد من توصيل الميكروفون.');
      }
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    setIsRecording(false);
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'local', label: 'محلي', icon: <Upload size={12} /> },
    { id: 'images', label: 'صور', icon: <Image size={12} /> },
    { id: 'videos', label: 'فيديو', icon: <Video size={12} /> },
    { id: 'audio', label: 'صوت', icon: <Music size={12} /> },
    { id: 'record', label: 'تسجيل', icon: <Mic size={12} /> },
  ];

  const isSearchTab = tab === 'images' || tab === 'videos' || tab === 'audio';

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="relative">
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && isSearchTab && performSearch()}
            placeholder={isSearchTab ? 'ابحث مجاناً...' : 'بحث في الوسائط...'}
            className="w-full pr-8 pl-3 py-2 text-xs rounded-lg outline-none transition-all"
            style={{
              background: 'hsl(var(--input))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b overflow-x-auto" style={{ borderColor: 'hsl(var(--border))' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setResults([]); setSearchError(''); }}
            className={`flex-1 flex items-center justify-center gap-1 py-2 text-[10px] transition-all shrink-0 ${
              tab === t.id ? 'border-b-2' : 'opacity-60 hover:opacity-80'
            }`}
            style={tab === t.id ? {
              borderColor: 'hsl(var(--primary))',
              color: 'hsl(var(--primary))',
            } : { color: 'hsl(var(--muted-foreground))' }}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        {/* Local Tab */}
        {tab === 'local' && (
          <div className="space-y-3">
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.05)]"
              style={{ borderColor: 'hsl(var(--border))' }}
            >
              <Upload size={20} className="mx-auto mb-2 text-[hsl(var(--muted-foreground))]" />
              <p className="text-xs text-[hsl(var(--muted-foreground))]">اسحب الملفات هنا</p>
              <p className="text-[10px] text-[hsl(var(--muted-foreground))] mt-1">أو انقر للاختيار</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))] mt-1">فيديو، صوت، صور</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,audio/*,image/*"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>

            {mediaLibrary.length === 0 && uploadingItems.length === 0 && (
              <p className="text-center text-[10px] text-[hsl(var(--muted-foreground))]">لا توجد ملفات محلية بعد</p>
            )}

            {/* Uploading items grid — always shown when there's activity */}
            {uploadingItems.length > 0 && (
              <div>
                <p className="text-[9px] font-semibold mb-1.5 px-0.5" style={{ color: '#60a5fa' }}>
                  ⬆ جارِ المعالجة ({uploadingItems.filter(u => !u.done).length} من {uploadingItems.length})
                </p>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {uploadingItems.map(u => <UploadCard key={u.id} item={u} />)}
                </div>
              </div>
            )}

            {(mediaLibrary.length > 0 || uploadingItems.length > 0) && (
              <div className="grid grid-cols-2 gap-2">
                {mediaLibrary
                  .filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
                  .map(item => (
                    <div
                      key={item.id}
                      className="group relative rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-[1.02]"
                      style={{ background: 'hsl(var(--secondary))' }}
                    >
                      <div className="aspect-video flex items-center justify-center bg-black/20">
                        {item.thumbnail ? (
                          <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" />
                        ) : item.type === 'audio' ? (
                          <Music size={20} className="text-[hsl(var(--muted-foreground))]" />
                        ) : (
                          <Video size={20} className="text-[hsl(var(--muted-foreground))]" />
                        )}
                      </div>
                      <div className="p-1.5">
                        <p className="text-[10px] truncate">{item.name}</p>
                        {item.duration && (
                          <p className="text-[9px] text-[hsl(var(--muted-foreground))]">
                            {Math.floor(item.duration / 60)}:{Math.floor(item.duration % 60).toString().padStart(2, '0')}
                          </p>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-1">
                        <button
                          onClick={() => addToTimeline(item)}
                          className="p-1.5 rounded-lg text-white transition-transform hover:scale-110"
                          style={{ background: 'hsl(var(--primary))' }}
                          title="إضافة للخط الزمني"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Search Tabs: Images, Videos, Audio */}
        {isSearchTab && (
          <div className="space-y-3">
            <button
              onClick={performSearch}
              disabled={isSearching || !search.trim()}
              className="w-full py-2 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))', color: 'white' }}
            >
              {isSearching ? <Loader2 size={11} className="animate-spin" /> : <Search size={11} />}
              {isSearching ? 'جاري البحث...' : `بحث في ${tab === 'images' ? 'الصور' : tab === 'videos' ? 'الفيديو' : 'الصوت'} المجاني`}
            </button>

            {tab === 'images' && (
              <p className="text-[9px] text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>
                مدعوم بـ OpenVerse + Pexels • مجاني بالكامل
              </p>
            )}
            {tab === 'audio' && (
              <p className="text-[9px] text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>
                مدعوم بـ OpenVerse Audio • مجاني بالكامل
              </p>
            )}
            {tab === 'videos' && (
              <p className="text-[9px] text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>
                ارفع فيديوهاتك المحلية أو استخدم رابط مباشر
              </p>
            )}

            {searchError && (
              <div className="flex items-center gap-1.5 p-2.5 rounded-lg text-[10px]" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
                <AlertCircle size={12} className="shrink-0" />
                <span>{searchError}</span>
                <button onClick={() => { setSearchError(''); performSearch(); }} className="mr-auto" title="إعادة المحاولة">
                  <RefreshCw size={10} />
                </button>
              </div>
            )}

            {results.length > 0 && (
              <div className={tab === 'audio' ? 'space-y-2' : 'grid grid-cols-2 gap-2'}>
                {results.map((item, idx) => {
                  const thumb = getResultThumbnail(item);
                  const label = getResultLabel(item);
                  const key = ('id' in item ? item.id : idx).toString();

                  if (tab === 'audio') {
                    const audio = item as OpenVerseAudio;
                    return (
                      <div
                        key={key}
                        className="flex items-center justify-between p-2 rounded-lg transition-all hover:bg-white/5"
                        style={{ background: 'hsl(var(--secondary))' }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#059669' + '20' }}>
                            {thumb ? <img src={thumb} alt={label} className="w-8 h-8 rounded-lg object-cover" /> : <Music size={14} style={{ color: '#059669' }} />}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium truncate">{label}</p>
                            {audio.creator && <p className="text-[9px] truncate" style={{ color: 'hsl(var(--muted-foreground))' }}>{audio.creator}</p>}
                            {audio.duration && (
                              <p className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
                                {Math.floor(audio.duration / 60)}:{Math.floor(audio.duration % 60).toString().padStart(2, '0')}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => addResultToTimeline(item)}
                          className="p-1.5 rounded-lg text-white shrink-0 mr-2"
                          style={{ background: 'hsl(var(--primary))' }}
                          title="إضافة للخط الزمني"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={key}
                      className="group relative rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-[1.02]"
                    >
                      <div className="aspect-video bg-black/20">
                        {thumb ? (
                          <img src={thumb} alt={label} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Image size={20} className="text-[hsl(var(--muted-foreground))]" />
                          </div>
                        )}
                      </div>
                      <div className="p-1" style={{ background: 'hsl(var(--secondary))' }}>
                        <p className="text-[9px] truncate">{label}</p>
                      </div>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                        <button
                          onClick={() => addResultToTimeline(item)}
                          className="p-1.5 rounded-lg text-white"
                          style={{ background: 'hsl(var(--primary))' }}
                          title="إضافة للخط الزمني"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {results.length === 0 && !isSearching && !searchError && (
              <div className="text-center py-4">
                <Globe size={24} className="mx-auto mb-2 text-[hsl(var(--muted-foreground))]" />
                <p className="text-[10px] text-[hsl(var(--muted-foreground))]">
                  {tab === 'images' && 'ابحث عن صور مجانية مرخصة للاستخدام التجاري'}
                  {tab === 'videos' && 'ارفع فيديوهاتك المحلية لإضافتها للمشروع'}
                  {tab === 'audio' && 'ابحث عن مقاطع صوتية مجانية مرخصة'}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Record Tab */}
        {tab === 'record' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center relative"
              style={{
                background: isRecording ? '#dc2626' : 'hsl(var(--primary))',
                boxShadow: isRecording
                  ? '0 0 30px rgba(220,38,38,0.6), 0 0 60px rgba(220,38,38,0.3)'
                  : '0 0 20px hsl(var(--primary) / 0.4)',
              }}
            >
              {isRecording && (
                <div
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ background: 'rgba(220,38,38,0.3)' }}
                />
              )}
              <button onClick={isRecording ? stopRecording : startRecording}>
                {isRecording ? (
                  <StopCircle size={28} className="text-white" />
                ) : (
                  <Mic size={28} className="text-white" />
                )}
              </button>
            </div>

            {isRecording && (
              <div className="text-center">
                <div className="text-xl font-mono font-bold" style={{ color: '#dc2626' }}>
                  {Math.floor(recordingTime / 60).toString().padStart(2, '0')}:{(recordingTime % 60).toString().padStart(2, '0')}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <p className="text-xs text-red-400">جاري التسجيل</p>
                </div>
              </div>
            )}

            {!isRecording && !recordingError && (
              <p className="text-xs text-[hsl(var(--muted-foreground))] text-center">
                انقر لبدء تسجيل الصوت<br />
                <span className="text-[9px]">سيتم حفظه في مكتبتك المحلية</span>
              </p>
            )}

            {recordingError && (
              <div className="w-full p-3 rounded-lg text-center" style={{ background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)' }}>
                <p className="text-xs text-red-400">{recordingError}</p>
                <button
                  onClick={() => setRecordingError(null)}
                  className="text-[10px] text-red-300 mt-1 underline"
                >
                  حسناً
                </button>
              </div>
            )}

            {mediaLibrary.filter(m => m.name.startsWith('تسجيل')).map(item => (
              <div
                key={item.id}
                className="w-full flex items-center justify-between p-2 rounded-lg"
                style={{ background: 'hsl(var(--secondary))' }}
              >
                <p className="text-[10px]">{item.name}</p>
                <button
                  onClick={() => addToTimeline(item)}
                  className="p-1 rounded text-white text-[9px]"
                  style={{ background: 'hsl(var(--primary))' }}
                >
                  <Plus size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
