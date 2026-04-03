import { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Plus, ExternalLink, Search, Square } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import ItemPreviewDrawer, { PreviewItem } from '../ItemPreviewDrawer';

const MUSIC_LIBRARY = [
  { id: 'm1', name: 'موجات هادئة', artist: 'Free Ambient', duration: 180, genre: 'هادئ', bpm: 80, color: '#7c3aed', desc: 'موسيقى أمبيانت هادئة ومريحة' },
  { id: 'm2', name: 'إيقاع حيوي', artist: 'Free Beats', duration: 120, genre: 'حيوي', bpm: 128, color: '#059669', desc: 'بيت إيلكتروني نشيط وحيوي' },
  { id: 'm3', name: 'جاز عصري', artist: 'Jazz Studio', duration: 240, genre: 'جاز', bpm: 95, color: '#d97706', desc: 'جاز بيانو عصري وأنيق' },
  { id: 'm4', name: 'إلكترونيك', artist: 'Electro Free', duration: 150, genre: 'إلكترونيك', bpm: 140, color: '#2563eb', desc: 'موسيقى إلكترونية متطورة ومثيرة' },
  { id: 'm5', name: 'أكوستيك', artist: 'Guitar Free', duration: 200, genre: 'أكوستيك', bpm: 75, color: '#dc2626', desc: 'جيتار أكوستيكي ناعم ودافئ' },
  { id: 'm6', name: 'أمبيانت مستقبلي', artist: 'Future Ambient', duration: 300, genre: 'أمبيانت', bpm: 60, color: '#06b6d4', desc: 'مشهد صوتي مستقبلي ومثير' },
  { id: 'm7', name: 'هيب هوب', artist: 'Beat Maker', duration: 90, genre: 'هيب هوب', bpm: 95, color: '#8b5cf6', desc: 'بيت هيب هوب أصيل وقوي' },
  { id: 'm8', name: 'موسيقى أفلام', artist: 'Cinema Tones', duration: 180, genre: 'سينمائي', bpm: 70, color: '#f59e0b', desc: 'موسيقى سينمائية ملحمية' },
  { id: 'm9', name: 'بيانو حزين', artist: 'Piano Solo', duration: 210, genre: 'كلاسيكي', bpm: 60, color: '#94a3b8', desc: 'بيانو عاطفي ورومانسي' },
  { id: 'm10', name: 'تراب', artist: 'Trap Free', duration: 135, genre: 'تراب', bpm: 150, color: '#f43f5e', desc: 'بيت تراب مدروس ومتقن' },
  { id: 'm11', name: 'روك', artist: 'Rock Band', duration: 195, genre: 'روك', bpm: 120, color: '#ef4444', desc: 'روك انرجي وجيتارات صاخبة' },
  { id: 'm12', name: 'أمبيانت طبيعة', artist: 'Nature Sounds', duration: 360, genre: 'أمبيانت', bpm: 0, color: '#22c55e', desc: 'أصوات الطبيعة والغابات المريحة' },
  { id: 'm13', name: 'لو-في', artist: 'Lo-Fi Beats', duration: 165, genre: 'لو-في', bpm: 85, color: '#a78bfa', desc: 'موسيقى لو-في هادئة للتركيز' },
  { id: 'm14', name: 'أوركسترا', artist: 'Orchestra Free', duration: 240, genre: 'كلاسيكي', bpm: 90, color: '#fbbf24', desc: 'موسيقى أوركسترالية ملحمية' },
  { id: 'm15', name: 'R&B سموث', artist: 'RnB Studio', duration: 200, genre: 'R&B', bpm: 90, color: '#ec4899', desc: 'موسيقى R&B ناعمة وأنيقة' },
];

const GENRES = ['الكل', 'هادئ', 'حيوي', 'جاز', 'إلكترونيك', 'أكوستيك', 'أمبيانت', 'هيب هوب', 'سينمائي', 'كلاسيكي', 'تراب', 'روك', 'لو-في', 'R&B'];

function Waveform({ color, playing }: { color: string; playing: boolean }) {
  const bars = Array.from({ length: 20 });
  return (
    <div className="flex items-center gap-[2px] h-7">
      {bars.map((_, i) => (
        <div
          key={i}
          className="rounded-full transition-all"
          style={{
            width: 2,
            background: color,
            height: playing ? `${20 + Math.random() * 60}%` : `${15 + (i % 5) * 8}%`,
            animation: playing ? `waveform ${0.8 + (i % 4) * 0.2}s ease-in-out infinite` : undefined,
            animationDelay: `${i * 0.05}s`,
            opacity: playing ? 1 : 0.5,
            transition: 'height 0.15s ease',
          }}
        />
      ))}
    </div>
  );
}

export default function MusicPanel() {
  const { addClip, project, currentTime } = useEditorStore();
  const [playing, setPlaying] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('الكل');
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);
  const audioRef = useRef<OscillatorNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const filtered = MUSIC_LIBRARY.filter(m =>
    (genre === 'الكل' || m.genre === genre) &&
    (m.name.includes(search) || m.artist.includes(search) || m.genre.includes(search))
  );

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const stopAudio = () => {
    if (audioRef.current) {
      try { audioRef.current.stop(); } catch { }
      audioRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    gainRef.current = null;
  };

  const playPreview = (track: typeof MUSIC_LIBRARY[0]) => {
    stopAudio();
    if (playing === track.id) {
      setPlaying(null);
      return;
    }

    try {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const gain = ctx.createGain();
      gainRef.current = gain;
      gain.gain.value = 0.3;
      gain.connect(ctx.destination);

      const freqs = track.bpm > 0
        ? [220, 330, 440, 550].map(f => f * (1 + track.bpm / 1000))
        : [220, 277, 330];

      const now = ctx.currentTime;
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = track.genre === 'كلاسيكي' ? 'sine' : track.genre === 'تراب' || track.genre === 'هيب هوب' ? 'square' : 'triangle';
        osc.frequency.value = freq;
        osc.connect(gain);
        osc.start(now + idx * 0.1);
        osc.stop(now + 5);
        if (idx === 0) audioRef.current = osc;
      });

      setTimeout(() => {
        stopAudio();
        setPlaying(null);
      }, 5000);

      setPlaying(track.id);
    } catch {
      setPlaying(track.id);
      setTimeout(() => setPlaying(null), 3000);
    }
  };

  useEffect(() => () => stopAudio(), []);

  const addToTimeline = (track: typeof MUSIC_LIBRARY[0]) => {
    const audioTrack = project.tracks.find(t => t.type === 'audio') || project.tracks[0];
    if (!audioTrack) return;
    addClip(audioTrack.id, {
      type: 'audio',
      name: track.name,
      startTime: currentTime,
      duration: track.duration,
      color: track.color,
    });
  };

  const handlePreview = (track: typeof MUSIC_LIBRARY[0]) => {
    setPreviewItem({
      id: track.id,
      name: track.name,
      description: track.desc,
      category: track.genre,
      type: 'music',
      color: track.color,
      duration: track.duration,
      previewGradient: `linear-gradient(135deg, ${track.color}33, ${track.color}11)`,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="relative">
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'hsl(var(--muted-foreground))' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في المكتبة الموسيقية..."
            className="w-full pr-8 pl-3 py-2 text-xs rounded-xl outline-none transition-all"
            style={{
              background: 'hsl(var(--secondary))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'hsl(var(--primary))')}
            onBlur={(e) => (e.target.style.borderColor = 'hsl(var(--border))')}
          />
        </div>
      </div>

      {/* Genre Filter */}
      <div className="px-3 py-2 border-b overflow-x-auto shrink-0" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {GENRES.map(g => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all"
              style={genre === g ? {
                background: 'hsl(var(--primary))',
                color: 'hsl(var(--primary-foreground))',
              } : {
                background: 'hsl(var(--secondary))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-2">
        {/* Tracks */}
        {filtered.map(track => (
          <div
            key={track.id}
            className="group rounded-xl overflow-hidden transition-all hover:scale-[1.01] cursor-pointer"
            style={{
              background: 'hsl(var(--secondary))',
              border: `1px solid ${playing === track.id ? track.color : 'hsl(var(--border))'}`,
              boxShadow: playing === track.id ? `0 0 16px ${track.color}33` : undefined,
            }}
            onClick={() => handlePreview(track)}
          >
            <div className="flex items-center gap-3 p-3">
              {/* Color indicator */}
              <div
                className="w-1 self-stretch rounded-full shrink-0"
                style={{ background: track.color }}
              />

              {/* Play Button */}
              <button
                onClick={(e) => { e.stopPropagation(); playPreview(track); }}
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all hover:scale-110"
                style={{
                  background: playing === track.id ? `${track.color}cc` : `${track.color}33`,
                  border: `1px solid ${track.color}66`,
                }}
              >
                {playing === track.id
                  ? <Square size={12} style={{ color: track.color }} />
                  : <Play size={12} style={{ color: track.color }} />}
              </button>

              {/* Info + Waveform */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5 mb-0.5">
                  <p className="text-xs font-semibold truncate">{track.name}</p>
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full shrink-0"
                    style={{ background: `${track.color}22`, color: track.color }}
                  >
                    {track.genre}
                  </span>
                </div>
                <p className="text-[10px] mb-1" style={{ color: 'hsl(var(--muted-foreground))' }}>{track.artist}</p>
                {playing === track.id && <Waveform color={track.color} playing={true} />}
              </div>

              {/* Duration + BPM + Add */}
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <p className="text-[10px] font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>{formatTime(track.duration)}</p>
                {track.bpm > 0 && (
                  <p className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{track.bpm} BPM</p>
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); addToTimeline(track); }}
                  className="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:scale-110 opacity-0 group-hover:opacity-100"
                  style={{ background: track.color, color: 'white' }}
                >
                  <Plus size={11} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center h-24 gap-2">
            <Music size={24} style={{ color: 'hsl(var(--muted-foreground))' }} />
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>لا توجد نتائج</p>
          </div>
        )}

        {/* External Links */}
        <div className="pt-3 space-y-2">
          <p className="text-[10px] font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>📦 موارد خارجية مجانية</p>
          {[
            { name: 'Freesound.org', url: 'https://freesound.org', desc: 'مكتبة أصوات ضخمة مجانية تماماً' },
            { name: 'ccMixter', url: 'http://ccmixter.org', desc: 'موسيقى Creative Commons' },
            { name: 'Free Music Archive', url: 'https://freemusicarchive.org', desc: 'أرشيف موسيقي مجاني ومتنوع' },
            { name: 'YouTube Audio Library', url: 'https://www.youtube.com/audiolibrary', desc: 'مكتبة يوتيوب الصوتية المجانية' },
          ].map(site => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl transition-all hover:scale-[1.01]"
              style={{
                background: 'hsl(var(--muted))',
                border: '1px solid hsl(var(--border))',
              }}
            >
              <div>
                <p className="text-[11px] font-medium">{site.name}</p>
                <p className="text-[9px]" style={{ color: 'hsl(var(--muted-foreground))' }}>{site.desc}</p>
              </div>
              <ExternalLink size={12} style={{ color: 'hsl(var(--muted-foreground))' }} />
            </a>
          ))}
        </div>
      </div>

      {previewItem && (
        <ItemPreviewDrawer
          item={previewItem}
          onClose={() => setPreviewItem(null)}
          onApply={(item) => {
            const track = MUSIC_LIBRARY.find(m => m.id === item.id);
            if (track) addToTimeline(track);
          }}
        />
      )}
    </div>
  );
}
