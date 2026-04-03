import { useState, useRef, useEffect, useCallback } from 'react';
import { Music, Play, Pause, Plus, Search, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { searchJamendoMusic, JamendoTrack } from '../../lib/api';

const GENRES = [
  { id: '', label: 'الكل' },
  { id: 'ambient', label: 'أمبيانت' },
  { id: 'electronic', label: 'إلكترونيك' },
  { id: 'hiphop', label: 'هيب هوب' },
  { id: 'jazz', label: 'جاز' },
  { id: 'classical', label: 'كلاسيكي' },
  { id: 'rock', label: 'روك' },
  { id: 'pop', label: 'بوب' },
  { id: 'lounge', label: 'لاونج' },
  { id: 'acoustic', label: 'أكوستيك' },
  { id: 'cinematic', label: 'سينمائي' },
  { id: 'world', label: 'عالمي' },
];

const GENRE_COLORS: Record<string, string> = {
  ambient: '#7c3aed', electronic: '#2563eb', hiphop: '#8b5cf6',
  jazz: '#d97706', classical: '#94a3b8', rock: '#ef4444',
  pop: '#ec4899', lounge: '#06b6d4', acoustic: '#059669',
  cinematic: '#f59e0b', world: '#10b981', '': '#6366f1',
};

function Waveform({ color, playing }: { color: string; playing: boolean }) {
  const bars = Array.from({ length: 18 });
  return (
    <div className="flex items-center gap-[2px] h-6">
      {bars.map((_, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            width: 2,
            background: color,
            height: playing ? `${20 + Math.sin(i * 0.8) * 60}%` : `${15 + (i % 5) * 7}%`,
            opacity: playing ? 1 : 0.4,
            animation: playing ? `waveform ${0.7 + (i % 4) * 0.2}s ease-in-out infinite alternate` : undefined,
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}

function TrackCard({
  track,
  playing,
  onPlay,
  onAdd,
}: {
  track: JamendoTrack;
  playing: boolean;
  onPlay: (track: JamendoTrack) => void;
  onAdd: (track: JamendoTrack) => void;
}) {
  const color = GENRE_COLORS[track.genre?.toLowerCase() || ''] || '#6366f1';
  const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div
      className="group rounded-xl overflow-hidden transition-all"
      style={{
        background: 'hsl(var(--secondary))',
        border: `1px solid ${playing ? color : 'hsl(var(--border))'}`,
        boxShadow: playing ? `0 0 16px ${color}33` : undefined,
      }}
    >
      <div className="flex items-center gap-3 p-3">
        <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: color }} />

        {/* Thumbnail */}
        {track.thumbnail ? (
          <img
            src={track.thumbnail}
            alt={track.name}
            className="w-9 h-9 rounded-lg object-cover shrink-0"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <div className="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center"
            style={{ background: `${color}22` }}>
            <Music size={14} style={{ color }} />
          </div>
        )}

        {/* Play Button */}
        <button
          onClick={() => onPlay(track)}
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all hover:scale-110"
          style={{
            background: playing ? `${color}cc` : `${color}22`,
            border: `1px solid ${color}66`,
          }}
        >
          {playing
            ? <Pause size={12} style={{ color: playing ? '#fff' : color }} />
            : <Play size={12} style={{ color }} />}
        </button>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-1.5 mb-0.5">
            <p className="text-xs font-semibold truncate">{track.name}</p>
            <span className="text-[9px] px-1.5 py-0.5 rounded-full shrink-0"
              style={{ background: `${color}22`, color }}>
              {track.genre || 'موسيقى'}
            </span>
          </div>
          <p className="text-[10px] truncate" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {track.artist}
          </p>
          {playing && <Waveform color={color} playing={playing} />}
        </div>

        {/* Duration + Add */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <p className="text-[10px] font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {fmt(track.duration)}
          </p>
          <button
            onClick={() => onAdd(track)}
            className="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:scale-110 opacity-0 group-hover:opacity-100"
            style={{ background: color, color: 'white' }}
            title="إضافة إلى التايملاين"
          >
            <Plus size={11} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MusicPanel() {
  const { addClip, project, currentTime } = useEditorStore();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [tracks, setTracks] = useState<JamendoTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchTracks = useCallback(async (q: string, g: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await searchJamendoMusic(q, g || undefined, 30);
      setTracks(res.tracks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطأ في تحميل المقاطع');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTracks('', '');
  }, [fetchTracks]);

  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      fetchTracks(search, genre);
    }, 500);
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [search, genre, fetchTracks]);

  const playTrack = (track: JamendoTrack) => {
    if (!track.audio_url) return;

    if (playing === track.id) {
      audioRef.current?.pause();
      setPlaying(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(track.audio_url);
    audio.volume = 0.6;
    audio.play().catch(() => {});
    audio.onended = () => setPlaying(null);
    audioRef.current = audio;
    setPlaying(track.id);
  };

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const addToTimeline = (track: JamendoTrack) => {
    const audioTrack = project.tracks.find(t => t.type === 'audio') || project.tracks[0];
    if (!audioTrack) return;
    const color = GENRE_COLORS[track.genre?.toLowerCase() || ''] || '#6366f1';
    addClip(audioTrack.id, {
      type: 'audio',
      name: `${track.name} - ${track.artist}`,
      startTime: currentTime,
      duration: track.duration || 60,
      src: track.audio_url,
      color,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden" dir="rtl">
      {/* Search */}
      <div className="p-3 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="relative">
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: 'hsl(var(--muted-foreground))' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="ابحث في Jamendo..."
            className="w-full pr-8 pl-3 py-2 text-xs rounded-xl outline-none"
            style={{
              background: 'hsl(var(--secondary))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            }}
          />
        </div>
      </div>

      {/* Genre Filter */}
      <div className="px-3 py-2 border-b overflow-x-auto shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {GENRES.map(g => (
            <button
              key={g.id}
              onClick={() => setGenre(g.id)}
              className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all"
              style={genre === g.id ? {
                background: 'hsl(var(--primary))',
                color: 'hsl(var(--primary-foreground))',
              } : {
                background: 'hsl(var(--muted))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-2">
        {loading && (
          <div className="flex items-center justify-center h-24 gap-2"
            style={{ color: 'hsl(var(--muted-foreground))' }}>
            <Loader2 size={16} className="animate-spin" />
            <span className="text-xs">جارٍ تحميل المقاطع...</span>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center h-24 gap-2">
            <AlertCircle size={20} style={{ color: 'hsl(var(--destructive))' }} />
            <p className="text-xs text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>{error}</p>
            <button
              onClick={() => fetchTracks(search, genre)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs transition-all hover:scale-105"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
            >
              <RefreshCw size={11} />
              إعادة المحاولة
            </button>
          </div>
        )}

        {!loading && !error && tracks.map(track => (
          <TrackCard
            key={track.id}
            track={track}
            playing={playing === track.id}
            onPlay={playTrack}
            onAdd={addToTimeline}
          />
        ))}

        {!loading && !error && tracks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-24 gap-2">
            <Music size={24} style={{ color: 'hsl(var(--muted-foreground))' }} />
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>لا توجد نتائج</p>
          </div>
        )}

        {/* Attribution */}
        {!loading && tracks.length > 0 && (
          <div className="pt-2 pb-1 text-center">
            <a
              href="https://jamendo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] hover:underline"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              موسيقى مقدمة من Jamendo — Creative Commons
            </a>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2 border-t text-center shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <span className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {tracks.length} مقطع متاح من Jamendo
        </span>
      </div>
    </div>
  );
}
