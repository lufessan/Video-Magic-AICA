import { useState, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { MediaItem } from '../../types/editor';
import { Upload, Search, Play, Plus, Image, Video, Music, Loader2, Globe, Mic } from 'lucide-react';

const PEXELS_SAMPLES = [
  { id: 'p1', name: 'طبيعة', thumbnail: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?w=200', type: 'video' as const, duration: 15 },
  { id: 'p2', name: 'مدينة', thumbnail: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?w=200', type: 'video' as const, duration: 20 },
  { id: 'p3', name: 'بحر', thumbnail: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?w=200', type: 'video' as const, duration: 12 },
  { id: 'p4', name: 'سماء', thumbnail: 'https://images.pexels.com/photos/1420440/pexels-photo-1420440.jpeg?w=200', type: 'video' as const, duration: 18 },
  { id: 'p5', name: 'جبال', thumbnail: 'https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?w=200', type: 'video' as const, duration: 25 },
  { id: 'p6', name: 'مطر', thumbnail: 'https://images.pexels.com/photos/789292/pexels-photo-789292.jpeg?w=200', type: 'video' as const, duration: 10 },
];

const SAMPLE_AUDIO = [
  { id: 'a1', name: 'موسيقى هادئة', type: 'audio' as const, duration: 180 },
  { id: 'a2', name: 'إيقاع سريع', type: 'audio' as const, duration: 120 },
  { id: 'a3', name: 'أمبيانت', type: 'audio' as const, duration: 240 },
];

type TabType = 'local' | 'pexels' | 'audio' | 'record';

export default function MediaPanel() {
  const { mediaLibrary, addMediaItem, addClip, project } = useEditorStore();
  const [tab, setTab] = useState<TabType>('local');
  const [search, setSearch] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    addClip(track.id, {
      type: trackType,
      name: item.name,
      startTime: 0,
      duration: item.duration || 10,
      src: item.url || item.thumbnail,
      color: trackType === 'video' ? '#7c3aed' : trackType === 'audio' ? '#059669' : '#2563eb',
    });
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'local', label: 'محلي', icon: <Upload size={12} /> },
    { id: 'pexels', label: 'Pexels', icon: <Globe size={12} /> },
    { id: 'audio', label: 'صوت', icon: <Music size={12} /> },
    { id: 'record', label: 'تسجيل', icon: <Mic size={12} /> },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="relative">
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في الوسائط..."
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
      <div className="flex border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex items-center justify-center gap-1 py-2 text-[10px] transition-all ${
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
            {/* Drop Zone */}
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
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,audio/*,image/*"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />
            </div>

            {/* Uploaded Files */}
            {mediaLibrary.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {mediaLibrary.filter(m => m.name.toLowerCase().includes(search.toLowerCase())).map(item => (
                  <div
                    key={item.id}
                    className="group relative rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-[1.02]"
                    style={{ background: 'hsl(var(--secondary))' }}
                  >
                    <div className="aspect-video flex items-center justify-center">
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
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-1">
                      <button
                        onClick={() => addToTimeline(item)}
                        className="p-1.5 rounded-lg text-white transition-transform hover:scale-110"
                        style={{ background: 'hsl(var(--primary))' }}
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

        {/* Pexels Tab */}
        {tab === 'pexels' && (
          <div className="space-y-3">
            <p className="text-[10px] text-[hsl(var(--muted-foreground))] text-center">مقاطع فيديو مجانية من Pexels</p>
            <div className="grid grid-cols-2 gap-2">
              {PEXELS_SAMPLES.filter(m => m.name.includes(search)).map(item => (
                <div
                  key={item.id}
                  className="group relative rounded-lg overflow-hidden cursor-pointer transition-all hover:scale-[1.02]"
                >
                  <div className="aspect-video">
                    <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-1.5" style={{ background: 'hsl(var(--secondary))' }}>
                    <p className="text-[10px] truncate">{item.name}</p>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{item.duration}ث</p>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-1">
                    <button
                      onClick={() => addToTimeline({ ...item, url: item.thumbnail })}
                      className="p-1.5 rounded-lg text-white"
                      style={{ background: 'hsl(var(--primary))' }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-[10px] underline"
              style={{ color: 'hsl(var(--primary))' }}
            >
              المزيد على Pexels.com
            </a>
          </div>
        )}

        {/* Audio Tab */}
        {tab === 'audio' && (
          <div className="space-y-2">
            <p className="text-[10px] text-[hsl(var(--muted-foreground))] text-center">مقاطع صوتية مجانية</p>
            {SAMPLE_AUDIO.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2 rounded-lg transition-all hover:bg-white/5"
                style={{ background: 'hsl(var(--secondary))' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--primary)/0.2)' }}>
                    <Music size={14} style={{ color: 'hsl(var(--primary))' }} />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium">{item.name}</p>
                    <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{Math.floor(item.duration / 60)}:{(item.duration % 60).toString().padStart(2, '0')}</p>
                  </div>
                </div>
                <button
                  onClick={() => addToTimeline(item)}
                  className="p-1.5 rounded-lg transition-all hover:scale-110"
                  style={{ background: 'hsl(var(--primary))', color: 'white' }}
                >
                  <Plus size={10} />
                </button>
              </div>
            ))}
            <a
              href="https://freesound.org"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-[10px] underline mt-2"
              style={{ color: 'hsl(var(--primary))' }}
            >
              تصفح Freesound.org
            </a>
          </div>
        )}

        {/* Record Tab */}
        {tab === 'record' && (
          <div className="flex flex-col items-center gap-4 py-6">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isRecording ? 'scale-110' : 'hover:scale-105'
              }`}
              style={{
                background: isRecording
                  ? '#dc2626'
                  : 'hsl(var(--primary))',
                boxShadow: isRecording
                  ? '0 0 30px rgba(220,38,38,0.6)'
                  : '0 0 20px hsl(var(--primary) / 0.4)',
              }}
            >
              {isRecording ? <Loader2 size={24} className="text-white animate-spin" /> : <Mic size={24} className="text-white" />}
            </button>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              {isRecording ? 'جاري التسجيل...' : 'انقر للتسجيل'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
