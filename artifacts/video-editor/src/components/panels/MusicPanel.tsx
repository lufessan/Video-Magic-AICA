import { useState } from 'react';
import { Music, Play, Pause, Plus, ExternalLink, Search, Mic2 } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

const MUSIC_LIBRARY = [
  { id: 'm1', name: 'موجات هادئة', artist: 'ميوزيك مجاني', duration: 180, genre: 'هادئ', bpm: 80, waveColor: '#7c3aed' },
  { id: 'm2', name: 'إيقاع حيوي', artist: 'فري بيتس', duration: 120, genre: 'حيوي', bpm: 128, waveColor: '#059669' },
  { id: 'm3', name: 'جاز حديث', artist: 'جاز ستوديو', duration: 240, genre: 'جاز', bpm: 95, waveColor: '#d97706' },
  { id: 'm4', name: 'إلكترونيك', artist: 'إليكترو', duration: 150, genre: 'إلكترونيك', bpm: 140, waveColor: '#2563eb' },
  { id: 'm5', name: 'أكوستيك', artist: 'جيتار فري', duration: 200, genre: 'أكوستيك', bpm: 75, waveColor: '#dc2626' },
  { id: 'm6', name: 'أمبيانت', artist: 'أمبيانت موسيك', duration: 300, genre: 'أمبيانت', bpm: 60, waveColor: '#06b6d4' },
  { id: 'm7', name: 'هيب هوب', artist: 'بيت ماكر', duration: 90, genre: 'هيب هوب', bpm: 95, waveColor: '#8b5cf6' },
  { id: 'm8', name: 'موسيقى أفلام', artist: 'سينيما تونز', duration: 180, genre: 'سينمائي', bpm: 70, waveColor: '#f59e0b' },
];

const GENRES = ['الكل', 'هادئ', 'حيوي', 'جاز', 'إلكترونيك', 'أكوستيك', 'أمبيانت', 'هيب هوب', 'سينمائي'];

const WaveformVisualizer = ({ color }: { color: string }) => (
  <div className="flex items-center gap-[2px] h-6">
    {Array.from({ length: 16 }).map((_, i) => (
      <div
        key={i}
        className="waveform-bar w-[2px] rounded-full"
        style={{
          background: color,
          height: `${Math.random() * 80 + 20}%`,
          animationDelay: `${i * 0.1}s`,
        }}
      />
    ))}
  </div>
);

export default function MusicPanel() {
  const { addClip, project, currentTime } = useEditorStore();
  const [playing, setPlaying] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('الكل');

  const filteredMusic = MUSIC_LIBRARY.filter(m =>
    (genre === 'الكل' || m.genre === genre) &&
    (m.name.includes(search) || m.artist.includes(search))
  );

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const addToTimeline = (track: typeof MUSIC_LIBRARY[0]) => {
    const audioTrack = project.tracks.find(t => t.type === 'audio') || project.tracks[0];
    if (!audioTrack) return;
    addClip(audioTrack.id, {
      type: 'audio',
      name: track.name,
      startTime: currentTime,
      duration: track.duration,
      color: track.waveColor,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="relative">
          <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في المكتبة..."
            className="w-full pr-8 pl-3 py-2 text-xs rounded-lg outline-none"
            style={{
              background: 'hsl(var(--input))',
              color: 'hsl(var(--foreground))',
              border: '1px solid hsl(var(--border))',
            }}
          />
        </div>
      </div>

      {/* Genre Filter */}
      <div className="px-3 py-2 border-b overflow-x-auto" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {GENRES.map(g => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className="shrink-0 px-2 py-1 rounded text-[10px] transition-all"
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
        {filteredMusic.map(track => (
          <div
            key={track.id}
            className="p-3 rounded-xl transition-all hover:scale-[1.01]"
            style={{
              background: 'hsl(var(--secondary))',
              border: '1px solid hsl(var(--border))',
            }}
          >
            <div className="flex items-center gap-3">
              {/* Play Button */}
              <button
                onClick={() => setPlaying(playing === track.id ? null : track.id)}
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all hover:brightness-110"
                style={{
                  background: playing === track.id ? '#dc2626' : track.waveColor,
                  boxShadow: `0 0 12px ${track.waveColor}60`,
                }}
              >
                {playing === track.id ? <Pause size={14} className="text-white" /> : <Play size={14} className="text-white" />}
              </button>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{track.name}</p>
                <p className="text-[10px] text-[hsl(var(--muted-foreground))]">{track.artist}</p>
                {playing === track.id && <WaveformVisualizer color={track.waveColor} />}
              </div>

              <div className="text-left shrink-0">
                <p className="text-[10px] text-[hsl(var(--muted-foreground))]">{formatTime(track.duration)}</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{track.bpm} BPM</p>
              </div>

              <button
                onClick={() => addToTimeline(track)}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                style={{ background: 'hsl(var(--primary))', color: 'white' }}
              >
                <Plus size={12} />
              </button>
            </div>
          </div>
        ))}

        {/* External Links */}
        <div className="pt-2 space-y-2">
          <p className="text-[10px] text-[hsl(var(--muted-foreground))] font-medium">موارد خارجية مجانية</p>
          {[
            { name: 'Freesound.org', url: 'https://freesound.org', desc: 'مكتبة أصوات مجانية ضخمة' },
            { name: 'ccMixter', url: 'http://ccmixter.org', desc: 'موسيقى تحت رخصة Creative Commons' },
            { name: 'Free Music Archive', url: 'https://freemusicarchive.org', desc: 'أرشيف موسيقى مجانية' },
            { name: 'YouTube Audio Library', url: 'https://studio.youtube.com/channel/music', desc: 'مكتبة صوتية من يوتيوب' },
          ].map(site => (
            <a
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-lg transition-all hover:bg-white/5"
              style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}
            >
              <div>
                <p className="text-[11px] font-medium">{site.name}</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{site.desc}</p>
              </div>
              <ExternalLink size={12} className="text-[hsl(var(--muted-foreground))]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
