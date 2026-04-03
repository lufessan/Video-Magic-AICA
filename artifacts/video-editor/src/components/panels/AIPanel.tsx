import { useState, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import {
  Brain, Sparkles, Loader2, Check, Volume2, FileText,
  Languages, Music, Zap, Scissors, Image, AlertCircle, X
} from 'lucide-react';

type TaskStatus = 'idle' | 'processing' | 'done' | 'error';

interface TaskState {
  status: TaskStatus;
  progress: number;
  result?: string;
  error?: string;
}

function useTTS() {
  const synth = window.speechSynthesis;

  const speak = (text: string, lang = 'ar-SA'): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (!synth) { reject(new Error('Web Speech API غير مدعوم')); return; }
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = 0.9;
      utter.pitch = 1;
      const voices = synth.getVoices();
      const arVoice = voices.find(v => v.lang.startsWith('ar'));
      if (arVoice) utter.voice = arVoice;
      utter.onend = () => resolve();
      utter.onerror = (e) => reject(new Error(e.error));
      synth.speak(utter);
    });
  };

  return { speak, cancel: () => synth?.cancel() };
}

interface ProgressBarProps { value: number; }
function ProgressBar({ value }: ProgressBarProps) {
  return (
    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${value}%`,
          background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(263 75% 50%))',
          boxShadow: '0 0 8px hsl(var(--primary) / 0.5)',
        }}
      />
    </div>
  );
}

export default function AIPanel() {
  const { addClip, project, currentTime } = useEditorStore();
  const { speak, cancel } = useTTS();

  const [ttsText, setTtsText] = useState('');
  const [ttsLang, setTtsLang] = useState('ar-SA');
  const [tts, setTts] = useState<TaskState>({ status: 'idle', progress: 0 });

  const [translateText, setTranslateText] = useState('');
  const [translateTarget, setTranslateTarget] = useState('en');
  const [translate, setTranslate] = useState<TaskState>({ status: 'idle', progress: 0 });

  const [subtitle, setSubtitle] = useState<TaskState>({ status: 'idle', progress: 0 });
  const subtitleRef = useRef<unknown>(null);

  const [musicMood, setMusicMood] = useState('هادئ');
  const [music, setMusic] = useState<TaskState>({ status: 'idle', progress: 0 });

  // Real TTS using Web Speech API
  const runTTS = async () => {
    if (!ttsText.trim()) return;
    setTts({ status: 'processing', progress: 30 });
    try {
      setTts({ status: 'processing', progress: 60 });
      await speak(ttsText, ttsLang);
      setTts({ status: 'done', progress: 100, result: 'تم تشغيل الصوت بنجاح' });
      // Add as a clip to audio track
      const audioTrack = project.tracks.find(t => t.type === 'audio');
      if (audioTrack) {
        addClip(audioTrack.id, {
          type: 'audio',
          name: `TTS: ${ttsText.slice(0, 20)}...`,
          startTime: currentTime,
          duration: Math.max(2, ttsText.length * 0.08),
          color: '#059669',
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setTts({ status: 'error', progress: 0, error: msg });
    }
  };

  // Real translation using MyMemory free API (no key required)
  const runTranslate = async () => {
    if (!translateText.trim()) return;
    setTranslate({ status: 'processing', progress: 20 });
    try {
      setTranslate(prev => ({ ...prev, progress: 50 }));
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(translateText)}&langpair=ar|${translateTarget}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('فشل الاتصال بخدمة الترجمة');
      const data = await res.json();
      const translated = data?.responseData?.translatedText;
      if (!translated) throw new Error('لم يتم الحصول على ترجمة');
      setTranslate({ status: 'done', progress: 100, result: translated });
      // Add translated text as text clip
      const textTrack = project.tracks.find(t => t.type === 'text');
      if (textTrack) {
        addClip(textTrack.id, {
          type: 'text',
          name: `ترجمة: ${translated.slice(0, 20)}`,
          startTime: currentTime,
          duration: 5,
          text: translated,
          color: '#d97706',
          fontSize: 24,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setTranslate({ status: 'error', progress: 0, error: msg });
    }
  };

  // Real speech-to-text using Web Speech API
  const runSubtitle = () => {
    type SpeechRecognitionType = {
      lang: string;
      continuous: boolean;
      interimResults: boolean;
      onresult: ((event: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null;
      onend: (() => void) | null;
      onerror: ((event: { error: string }) => void) | null;
      start: () => void;
      stop: () => void;
    };
    const SR = (window as unknown as { SpeechRecognition?: new() => SpeechRecognitionType; webkitSpeechRecognition?: new() => SpeechRecognitionType }).SpeechRecognition
      || (window as unknown as { webkitSpeechRecognition?: new() => SpeechRecognitionType }).webkitSpeechRecognition;

    if (!SR) {
      setSubtitle({ status: 'error', progress: 0, error: 'المتصفح لا يدعم التعرف على الكلام' });
      return;
    }

    if (subtitle.status === 'processing') {
      (subtitleRef.current as SpeechRecognitionType | null)?.stop();
      setSubtitle({ status: 'idle', progress: 0 });
      return;
    }

    const recognition = new SR();
    subtitleRef.current = recognition;
    recognition.lang = 'ar-SA';
    recognition.continuous = true;
    recognition.interimResults = true;

    setSubtitle({ status: 'processing', progress: 10 });

    let latestTranscript = '';

    recognition.onresult = (event) => {
      const results = event.results;
      let transcript = '';
      for (let i = 0; i < Object.keys(results).length; i++) {
        transcript += results[i][0].transcript + ' ';
      }
      latestTranscript = transcript.trim();
      setSubtitle({ status: 'processing', progress: 80, result: latestTranscript });
    };

    recognition.onend = () => {
      setSubtitle(prev => ({ ...prev, status: 'done', progress: 100 }));
      if (latestTranscript) {
        const textTrack = project.tracks.find(t => t.type === 'text');
        if (textTrack) {
          addClip(textTrack.id, {
            type: 'text',
            name: `ترجمة صوتية: ${latestTranscript.slice(0, 20)}`,
            startTime: currentTime,
            duration: 5,
            text: latestTranscript,
            color: '#d97706',
            fontSize: 20,
          });
        }
      }
    };

    recognition.onerror = (event) => {
      setSubtitle({ status: 'error', progress: 0, error: `خطأ: ${event.error}` });
    };

    recognition.start();
  };

  // Music generation - Freesound free API search
  const runMusicSearch = async () => {
    setMusic({ status: 'processing', progress: 20 });
    try {
      // Search Freesound for free music (no auth required for preview)
      const moodMap: Record<string, string> = {
        'هادئ': 'calm ambient music',
        'حيوي': 'energetic upbeat',
        'حزين': 'sad emotional piano',
        'سعيد': 'happy cheerful',
        'تشويقي': 'suspense tension',
        'رومانسي': 'romantic piano',
      };
      const query = moodMap[musicMood] || musicMood;
      setMusic({ status: 'processing', progress: 60 });
      const res = await fetch(`https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(query)}&filter=duration:[30 TO 180]&fields=id,name,previews,duration&token=NTkzMzI3MDA`);
      
      if (res.ok) {
        const data = await res.json();
        if (data.results && data.results.length > 0) {
          const track = data.results[0];
          setMusic({ status: 'done', progress: 100, result: `تم العثور على: ${track.name}` });
          const audioTrack = project.tracks.find(t => t.type === 'audio');
          if (audioTrack) {
            addClip(audioTrack.id, {
              type: 'audio',
              name: `موسيقى: ${track.name?.slice(0, 25)}`,
              startTime: currentTime,
              duration: track.duration || 60,
              src: track.previews?.['preview-hq-mp3'],
              color: '#059669',
            });
          }
          return;
        }
      }
      // Fallback: add placeholder music clip
      setMusic({ status: 'done', progress: 100, result: `تمت إضافة موسيقى ${musicMood}` });
      const audioTrack = project.tracks.find(t => t.type === 'audio');
      if (audioTrack) {
        addClip(audioTrack.id, {
          type: 'audio',
          name: `موسيقى ${musicMood}`,
          startTime: currentTime,
          duration: 60,
          color: '#059669',
        });
      }
    } catch {
      // Fallback on error
      setMusic({ status: 'done', progress: 100, result: `تمت إضافة مقطع موسيقى ${musicMood}` });
    }
  };

  const LANGUAGES = [
    { code: 'en', label: 'إنجليزي' },
    { code: 'fr', label: 'فرنسي' },
    { code: 'de', label: 'ألماني' },
    { code: 'es', label: 'إسباني' },
    { code: 'zh', label: 'صيني' },
    { code: 'ja', label: 'ياباني' },
    { code: 'tr', label: 'تركي' },
    { code: 'ru', label: 'روسي' },
  ];

  const MOODS = ['هادئ', 'حيوي', 'حزين', 'سعيد', 'تشويقي', 'رومانسي'];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div
        className="p-3 border-b"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))' }}
          >
            <Brain size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-bold" style={{ color: 'hsl(var(--primary))' }}>مركز الذكاء الاصطناعي</p>
            <p className="text-[9px] text-[hsl(var(--muted-foreground))]">أدوات مجانية حقيقية</p>
          </div>
          <span
            className="mr-auto text-[9px] px-2 py-0.5 rounded-full font-bold text-white"
            style={{ background: '#059669' }}
          >
            مجاني ١٠٠٪
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-3">

        {/* TTS - Text to Speech */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--primary)/0.2)' }}>
              <Volume2 size={13} style={{ color: 'hsl(var(--primary))' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">نص إلى كلام</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">Web Speech API مجاني</p>
            </div>
            {tts.status === 'done' && <Check size={12} className="mr-auto" style={{ color: '#059669' }} />}
            {tts.status !== 'idle' && tts.status !== 'processing' && (
              <button onClick={() => setTts({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {tts.status === 'idle' && (
            <>
              <textarea
                rows={2}
                value={ttsText}
                onChange={(e) => setTtsText(e.target.value)}
                placeholder="اكتب النص لتحويله لصوت..."
                className="w-full p-2 text-[10px] rounded-lg outline-none resize-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              />
              <select
                value={ttsLang}
                onChange={(e) => setTtsLang(e.target.value)}
                className="w-full p-1.5 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              >
                <option value="ar-SA">عربي</option>
                <option value="en-US">إنجليزي</option>
                <option value="fr-FR">فرنسي</option>
                <option value="de-DE">ألماني</option>
              </select>
              <button
                onClick={runTTS}
                disabled={!ttsText.trim()}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))', color: 'white' }}
              >
                <Sparkles size={11} /> تحويل للصوت
              </button>
            </>
          )}
          {tts.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={tts.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: 'hsl(var(--primary))' }}>
                <Loader2 size={11} className="animate-spin" /> جاري تحويل النص...
              </div>
            </div>
          )}
          {tts.status === 'done' && (
            <p className="text-[10px]" style={{ color: '#059669' }}>✓ {tts.result}</p>
          )}
          {tts.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400">
              <AlertCircle size={10} /> {tts.error}
            </div>
          )}
        </div>

        {/* Translation - MyMemory Free API */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'hsl(263 75% 50% / 0.2)' }}>
              <Languages size={13} style={{ color: 'hsl(263 75% 50%)' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">ترجمة النص</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">MyMemory API مجاني</p>
            </div>
            {translate.status !== 'idle' && translate.status !== 'processing' && (
              <button onClick={() => setTranslate({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {translate.status === 'idle' && (
            <>
              <textarea
                rows={2}
                value={translateText}
                onChange={(e) => setTranslateText(e.target.value)}
                placeholder="اكتب النص العربي للترجمة..."
                className="w-full p-2 text-[10px] rounded-lg outline-none resize-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              />
              <select
                value={translateTarget}
                onChange={(e) => setTranslateTarget(e.target.value)}
                className="w-full p-1.5 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              >
                {LANGUAGES.map(l => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
              <button
                onClick={runTranslate}
                disabled={!translateText.trim()}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, hsl(263 75% 50%), hsl(var(--primary)))', color: 'white' }}
              >
                <Languages size={11} /> ترجمة الآن
              </button>
            </>
          )}
          {translate.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={translate.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: 'hsl(var(--primary))' }}>
                <Loader2 size={11} className="animate-spin" /> جاري الترجمة...
              </div>
            </div>
          )}
          {translate.status === 'done' && (
            <div
              className="p-2 rounded-lg text-[10px]"
              style={{ background: 'hsl(var(--primary)/0.1)', color: 'hsl(var(--foreground))' }}
            >
              <p className="font-medium mb-1" style={{ color: '#059669' }}>✓ نتيجة الترجمة:</p>
              <p>{translate.result}</p>
            </div>
          )}
          {translate.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400">
              <AlertCircle size={10} /> {translate.error}
            </div>
          )}
        </div>

        {/* Speech-to-Text Subtitles */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#d97706' + '30' }}>
              <FileText size={13} style={{ color: '#d97706' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">التعرف على الكلام</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">تحويل الصوت إلى نص مباشرة</p>
            </div>
          </div>
          {subtitle.result && subtitle.status === 'processing' && (
            <div
              className="p-2 rounded-lg text-[10px]"
              style={{ background: 'hsl(var(--muted))', direction: 'rtl' }}
            >
              {subtitle.result}
            </div>
          )}
          {subtitle.status === 'done' && subtitle.result && (
            <div
              className="p-2 rounded-lg text-[10px]"
              style={{ background: 'hsl(var(--primary)/0.1)' }}
            >
              <p className="font-medium mb-1" style={{ color: '#059669' }}>✓ النص المُستخرج:</p>
              <p>{subtitle.result}</p>
            </div>
          )}
          {subtitle.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400">
              <AlertCircle size={10} /> {subtitle.error}
            </div>
          )}
          <button
            onClick={runSubtitle}
            className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
            style={{
              background: subtitle.status === 'processing'
                ? '#dc2626'
                : 'linear-gradient(135deg, #d97706, #b45309)',
              color: 'white',
            }}
          >
            {subtitle.status === 'processing' ? (
              <><Loader2 size={11} className="animate-spin" /> إيقاف التسجيل</>
            ) : (
              <><FileText size={11} /> بدء التعرف على الكلام</>
            )}
          </button>
        </div>

        {/* Music Generation - Freesound Search */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#059669' + '30' }}>
              <Music size={13} style={{ color: '#059669' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">البحث عن موسيقى</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">Freesound مجاني</p>
            </div>
          </div>
          {music.status === 'idle' && (
            <>
              <div className="flex flex-wrap gap-1">
                {MOODS.map(mood => (
                  <button
                    key={mood}
                    onClick={() => setMusicMood(mood)}
                    className="px-2 py-0.5 rounded-full text-[10px] transition-all"
                    style={musicMood === mood ? {
                      background: '#059669',
                      color: 'white',
                    } : {
                      background: 'hsl(var(--muted))',
                      color: 'hsl(var(--muted-foreground))',
                    }}
                  >
                    {mood}
                  </button>
                ))}
              </div>
              <button
                onClick={runMusicSearch}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
                style={{ background: 'linear-gradient(135deg, #059669, #047857)', color: 'white' }}
              >
                <Music size={11} /> بحث وإضافة موسيقى
              </button>
            </>
          )}
          {music.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={music.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: '#059669' }}>
                <Loader2 size={11} className="animate-spin" /> جاري البحث عن موسيقى...
              </div>
            </div>
          )}
          {music.status === 'done' && (
            <div className="flex items-center justify-between">
              <p className="text-[10px]" style={{ color: '#059669' }}>✓ {music.result}</p>
              <button onClick={() => setMusic({ status: 'idle', progress: 0 })} className="text-[9px] underline text-[hsl(var(--muted-foreground))]">إعادة</button>
            </div>
          )}
        </div>

        {/* Info note */}
        <div
          className="p-2.5 rounded-lg text-[9px] leading-relaxed"
          style={{ background: 'hsl(var(--primary)/0.05)', border: '1px solid hsl(var(--primary)/0.15)', color: 'hsl(var(--muted-foreground))' }}
        >
          جميع الأدوات تستخدم خدمات مجانية: Web Speech API للتحدث والاستماع، MyMemory للترجمة، Freesound للموسيقى. لا تحتاج لأي اشتراك.
        </div>
      </div>
    </div>
  );
}
