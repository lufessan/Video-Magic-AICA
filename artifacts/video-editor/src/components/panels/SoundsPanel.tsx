import { useState, useRef } from 'react';
import { Search, Loader2, Play, Pause, Plus, Music, Volume2 } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { searchPixabaySounds, searchFreesound } from '../../lib/api';

interface SoundResult {
  id: number | string;
  name: string;
  duration: number;
  previewUrl: string;
  tags?: string;
}

const POPULAR_SOUNDS = [
  { label: '🐑 خروف', query: 'sheep' },
  { label: '💧 ماء', query: 'water' },
  { label: '🌊 أمواج', query: 'waves' },
  { label: '⛈️ رعد', query: 'thunder' },
  { label: '🎶 موسيقى', query: 'music' },
  { label: '🐦 عصافير', query: 'birds' },
  { label: '🌬️ ريح', query: 'wind' },
  { label: '🔥 نار', query: 'fire' },
  { label: '🌧️ مطر', query: 'rain' },
  { label: '👏 تصفيق', query: 'applause' },
  { label: '🔔 جرس', query: 'bell' },
  { label: '🎸 جيتار', query: 'guitar' },
  { label: '🥁 طبول', query: 'drums' },
  { label: '🎹 بيانو', query: 'piano' },
];

export default function SoundsPanel() {
  const { addMediaItem, addClip, project } = useEditorStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SoundResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');
  const [playingId, setPlayingId] = useState<string | number | null>(null);
  const [addedIds, setAddedIds] = useState<Set<string | number>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const doSearch = async (q: string) => {
    if (!q.trim()) return;
    setIsSearching(true);
    setError('');
    setResults([]);

    try {
      // Run both Pixabay and Freesound searches in parallel
      const [pixabayData, freesoundData] = await Promise.allSettled([
        searchPixabaySounds(q),
        searchFreesound(q),
      ]);

      const sounds: SoundResult[] = [];

      // Handle Pixabay results
      if (pixabayData.status === 'fulfilled') {
        const data = pixabayData.value;
        if (data.hits && Array.isArray(data.hits)) {
          data.hits.forEach((item) => {
            sounds.push({
              id: item.id,
              name: item.tags || `صوت #${item.id}`,
              duration: item.duration,
              previewUrl: item.previewURL,
              tags: item.tags,
            });
          });
        }
      }

      // Handle Freesound results
      if (freesoundData.status === 'fulfilled') {
        const fsData = freesoundData.value as { results?: Array<{ id: number; name: string; duration: number; previews?: { 'preview-hq-mp3'?: string } }> };
        if (fsData.results && Array.isArray(fsData.results)) {
          fsData.results.forEach((item) => {
            const preview = item.previews?.['preview-hq-mp3'];
            if (preview) {
              sounds.push({
                id: `fs-${item.id}`,
                name: item.name,
                duration: item.duration,
                previewUrl: preview,
              });
            }
          });
        }
      }

      if (sounds.length === 0) {
        const pixabayMsg = pixabayData.status === 'fulfilled'
          ? (pixabayData.value as { message?: string }).message
          : null;
        const bothFailed = pixabayData.status === 'rejected' && freesoundData.status === 'rejected';
        if (pixabayMsg?.includes('not configured') || bothFailed) {
          setError('أضف PIXABAY_API_KEY أو FREESOUND_TOKEN لتفعيل البحث في مكتبة الأصوات.');
        } else {
          setError('لم يتم العثور على أصوات. جرّب كلمة مختلفة.');
        }
      }
      setResults(sounds);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في البحث');
    } finally {
      setIsSearching(false);
    }
  };

  const playPreview = (sound: SoundResult) => {
    if (playingId === sound.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(sound.previewUrl);
    audioRef.current = audio;
    audio.play().catch(() => {});
    audio.onended = () => setPlayingId(null);
    setPlayingId(sound.id);
  };

  const addToProject = (sound: SoundResult) => {
    const itemId = `sound-${sound.id}`;
    const mediaItem = {
      id: itemId,
      type: 'audio' as const,
      name: sound.name.length > 30 ? sound.name.substring(0, 30) + '...' : sound.name,
      url: sound.previewUrl,
      source: 'web' as const,
      duration: sound.duration,
    };
    addMediaItem(mediaItem);

    // Add to the first available track
    const track = project.tracks[0];
    if (track) {
      const lastEnd = track.clips.reduce((max, c) => Math.max(max, c.startTime + c.duration), 0);
      addClip(track.id, {
        type: 'audio',
        name: mediaItem.name,
        startTime: lastEnd,
        duration: sound.duration || 10,
        src: sound.previewUrl,
        color: '#059669',
      });
    }
    setAddedIds(prev => new Set([...prev, sound.id]));
  };

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden" dir="rtl">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && doSearch(query)}
            placeholder="ابحث عن صوت... (مثلاً: خروف، ماء، رعد)"
            className="flex-1 px-3 py-2 text-xs rounded-lg outline-none"
            style={{
              background: 'hsl(var(--input))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            }}
          />
          <button
            onClick={() => doSearch(query)}
            disabled={isSearching}
            className="px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1 transition-opacity"
            style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
          >
            {isSearching ? <Loader2 size={12} className="animate-spin" /> : <Search size={12} />}
          </button>
        </div>

        {/* Popular searches */}
        <div className="mt-2 flex flex-wrap gap-1">
          {POPULAR_SOUNDS.map(s => (
            <button
              key={s.query}
              onClick={() => { setQuery(s.query); doSearch(s.query); }}
              className="px-2 py-0.5 rounded text-[10px] transition-all hover:brightness-110"
              style={{
                background: 'hsl(var(--secondary))',
                color: 'hsl(var(--secondary-foreground))',
                border: '1px solid hsl(var(--border))',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {isSearching && (
          <div className="flex flex-col items-center justify-center h-32 gap-2">
            <Loader2 size={24} className="animate-spin text-[hsl(var(--primary))]" />
            <span className="text-xs text-[hsl(var(--muted-foreground))]">جاري البحث...</span>
          </div>
        )}

        {error && !isSearching && (
          <div className="p-3 rounded-lg text-xs text-center text-[hsl(var(--muted-foreground))]">
            {error}
            <div className="mt-2 text-[10px] opacity-70">
              تلميح: جرّب الكلمات الإنجليزية مثل: sheep, water, rain
            </div>
          </div>
        )}

        {!isSearching && !error && results.length === 0 && (
          <div className="flex flex-col items-center justify-center h-40 gap-2 text-[hsl(var(--muted-foreground))]">
            <Music size={32} className="opacity-30" />
            <p className="text-xs text-center">
              ابحث عن أصوات من مكتبات عالمية مجانية<br />
              <span className="opacity-70 text-[10px]">Pixabay · Freesound</span>
            </p>
          </div>
        )}

        {results.map(sound => (
          <div
            key={sound.id}
            className="flex items-center gap-2 p-2 rounded-lg group transition-all hover:brightness-110"
            style={{
              background: 'hsl(var(--secondary) / 0.5)',
              border: `1px solid hsl(var(--border))`,
            }}
          >
            {/* Play button */}
            <button
              onClick={() => playPreview(sound)}
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
              style={{
                background: playingId === sound.id ? 'hsl(var(--primary))' : '#059669',
                color: 'white',
              }}
            >
              {playingId === sound.id ? <Pause size={12} /> : <Play size={12} />}
            </button>

            {/* Sound info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{sound.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <Volume2 size={10} className="text-[hsl(var(--muted-foreground))]" />
                <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
                  {formatDuration(sound.duration)}
                </span>
                {sound.tags && (
                  <span className="text-[9px] opacity-60 truncate">{sound.tags.split(' ').slice(0,3).join(' ')}</span>
                )}
              </div>
            </div>

            {/* Add button */}
            <button
              onClick={() => addToProject(sound)}
              className="px-2 py-1 rounded text-[10px] font-medium flex items-center gap-1 flex-shrink-0 transition-all"
              style={{
                background: addedIds.has(sound.id) ? '#059669' : 'hsl(var(--primary))',
                color: 'white',
                opacity: addedIds.has(sound.id) ? 0.7 : 1,
              }}
              title="أضف للمشروع"
            >
              <Plus size={10} />
              {addedIds.has(sound.id) ? 'تمت' : 'أضف'}
            </button>
          </div>
        ))}
      </div>

      {/* Footer note */}
      {results.length > 0 && (
        <div className="p-2 border-t text-center text-[9px] text-[hsl(var(--muted-foreground))]" style={{ borderColor: 'hsl(var(--border))' }}>
          {results.length} نتيجة صوتية مجانية · انقر ▶ للاستماع · + للإضافة للمشروع
        </div>
      )}
    </div>
  );
}
