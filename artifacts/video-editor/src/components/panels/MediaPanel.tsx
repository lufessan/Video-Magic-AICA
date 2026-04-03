import { useState, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { MediaItem } from '../../types/editor';
import { Upload, Search, Plus, Image, Video, Music, Loader2, Globe, Mic, StopCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { searchPexelsPhotos, searchPexelsVideos, searchOpenVerseImages, searchOpenVerseAudio, OpenVerseImage, OpenVerseAudio, PexelsPhoto, PexelsVideo } from '../../lib/api';

type TabType = 'local' | 'images' | 'videos' | 'audio' | 'record';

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      const item: MediaItem = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        name: file.name,
        url,
        source: 'local',
        thumbnail: type === 'image' ? url : undefined,
      };
      addMediaItem(item);
    });
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (!files) return;
    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      const item: MediaItem = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        name: file.name,
        url,
        source: 'local',
        thumbnail: type === 'image' ? url : undefined,
      };
      addMediaItem(item);
    });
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

            {mediaLibrary.length === 0 && (
              <p className="text-center text-[10px] text-[hsl(var(--muted-foreground))]">لا توجد ملفات محلية بعد</p>
            )}

            {mediaLibrary.length > 0 && (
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
