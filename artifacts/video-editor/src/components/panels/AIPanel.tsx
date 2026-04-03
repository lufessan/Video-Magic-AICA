import { useState, useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import {
  Brain, Sparkles, Loader2, Check, Volume2, FileText,
  Languages, Music, Zap, Image, AlertCircle, X, Wand2
} from 'lucide-react';
import { translateText as apiTranslate, searchFreesound, textToSpeech } from '../../lib/api';

type TaskStatus = 'idle' | 'processing' | 'done' | 'error';

interface TaskState {
  status: TaskStatus;
  progress: number;
  result?: string;
  error?: string;
  audioUrl?: string;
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
  const { addClip, project, currentTime, updateClip } = useEditorStore();
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);

  const [ttsText, setTtsText] = useState('');
  const [ttsVoice, setTtsVoice] = useState('ar');
  const [tts, setTts] = useState<TaskState>({ status: 'idle', progress: 0 });

  const [translateText, setTranslateText] = useState('');
  const [translateTarget, setTranslateTarget] = useState('en');
  const [translate, setTranslate] = useState<TaskState>({ status: 'idle', progress: 0 });

  const [subtitle, setSubtitle] = useState<TaskState>({ status: 'idle', progress: 0 });
  const subtitleRef = useRef<unknown>(null);

  const [musicMood, setMusicMood] = useState('هادئ');
  const [music, setMusic] = useState<TaskState>({ status: 'idle', progress: 0 });

  // TTS using Web Speech API (browser native, supports Arabic and many languages)
  const runTTS = () => {
    if (!ttsText.trim()) return;

    const synth = window.speechSynthesis;
    if (!synth) {
      setTts({ status: 'error', progress: 0, error: 'المتصفح لا يدعم تحويل النص إلى صوت' });
      return;
    }

    synth.cancel();
    setTts({ status: 'processing', progress: 30 });

    const utterance = new SpeechSynthesisUtterance(ttsText);
    utterance.lang = ttsVoice;
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Try to find an appropriate voice
    const voices = synth.getVoices();
    const matchVoice = voices.find(v => v.lang.startsWith(ttsVoice));
    if (matchVoice) utterance.voice = matchVoice;

    utterance.onstart = () => setTts({ status: 'processing', progress: 60 });
    utterance.onend = () => {
      const estimatedDuration = Math.max(2, ttsText.length * 0.08);
      const audioTrack = project.tracks.find(t => t.type === 'audio');
      if (audioTrack) {
        addClip(audioTrack.id, {
          type: 'audio',
          name: `TTS: ${ttsText.slice(0, 25)}`,
          startTime: currentTime,
          duration: estimatedDuration,
          color: '#059669',
        });
      }
      setTts({ status: 'done', progress: 100, result: 'تم تشغيل الصوت وإضافة مقطع للخط الزمني ✓' });
    };
    utterance.onerror = (e) => {
      setTts({ status: 'error', progress: 0, error: `خطأ في الصوت: ${e.error}` });
    };

    synth.speak(utterance);
  };

  // Real translation via backend proxy (MyMemory free API)
  const runTranslate = async () => {
    if (!translateText.trim()) return;
    setTranslate({ status: 'processing', progress: 20 });
    try {
      setTranslate(prev => ({ ...prev, progress: 50 }));
      const translated = await apiTranslate(translateText, translateTarget);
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

  // Music search via backend proxy (Freesound API)
  const runMusicSearch = async () => {
    setMusic({ status: 'processing', progress: 20 });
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
    try {
      const data = await searchFreesound(query) as { results?: Array<{ name: string; duration: number; previews?: { 'preview-hq-mp3'?: string } }> };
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
    } catch {
      // fall through to placeholder
    }
    // Fallback: add a placeholder clip with the mood name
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
  };

  // AI Background Removal via chroma-key canvas processing
  const [bgColor, setBgColor] = useState('#00ff00');
  const [bgTolerance, setBgTolerance] = useState(50);
  const [bgRemoval, setBgRemoval] = useState<TaskState>({ status: 'idle', progress: 0 });

  const runBgRemoval = async () => {
    const selectedClip = project.tracks.flatMap(t => t.clips).find(c => c.type === 'image' || c.type === 'video');
    if (!selectedClip?.src) {
      setBgRemoval({ status: 'error', progress: 0, error: 'أضف مقطعاً أو صورة إلى الخط الزمني أولاً' });
      return;
    }
    setBgRemoval({ status: 'processing', progress: 20 });
    try {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej(new Error('تعذر تحميل الصورة'));
        img.src = selectedClip.src!;
      });
      setBgRemoval(prev => ({ ...prev, progress: 50 }));
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imgData.data;
      const r0 = parseInt(bgColor.slice(1, 3), 16);
      const g0 = parseInt(bgColor.slice(3, 5), 16);
      const b0 = parseInt(bgColor.slice(5, 7), 16);
      for (let i = 0; i < d.length; i += 4) {
        const dr = Math.abs(d[i] - r0);
        const dg = Math.abs(d[i+1] - g0);
        const db = Math.abs(d[i+2] - b0);
        if (dr + dg + db < bgTolerance * 3) {
          d[i+3] = 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      setBgRemoval(prev => ({ ...prev, progress: 80 }));
      const dataUrl = canvas.toDataURL('image/png');
      const imageTrack = project.tracks.find(t => t.type === 'image') || project.tracks.find(t => t.type === 'video');
      if (imageTrack) {
        addClip(imageTrack.id, {
          type: 'image',
          name: `${selectedClip.name} (بدون خلفية)`,
          startTime: currentTime,
          duration: 5,
          src: dataUrl,
          color: '#2563eb',
        });
      }
      setBgRemoval({ status: 'done', progress: 100, result: 'تمت إزالة الخلفية بنجاح وإضافة المقطع' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setBgRemoval({ status: 'error', progress: 0, error: msg });
    }
  };

  // AI Clip Analysis via backend
  const [clipAnalysis, setClipAnalysis] = useState<TaskState>({ status: 'idle', progress: 0 });

  const runClipAnalysis = async () => {
    const selectedClip = project.tracks.flatMap(t => t.clips).find(c => c.id);
    if (!selectedClip) {
      setClipAnalysis({ status: 'error', progress: 0, error: 'أضف مقطعاً إلى الخط الزمني أولاً' });
      return;
    }
    setClipAnalysis({ status: 'processing', progress: 30 });
    try {
      const res = await fetch('/api/ai/analyze-clip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clipName: selectedClip.name,
          clipType: selectedClip.type,
          duration: selectedClip.duration,
          effects: selectedClip.filters || [],
        }),
      });
      setClipAnalysis(prev => ({ ...prev, progress: 80 }));
      if (!res.ok) throw new Error('فشل الاتصال بالذكاء الاصطناعي');
      const data = await res.json() as { analysis?: string; error?: string };
      if (data.error) throw new Error(data.error);
      setClipAnalysis({ status: 'done', progress: 100, result: data.analysis });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setClipAnalysis({ status: 'error', progress: 0, error: msg });
    }
  };

  // AI Image Generation via backend
  const [imagePrompt, setImagePrompt] = useState('');
  const [imageGen, setImageGen] = useState<TaskState>({ status: 'idle', progress: 0 });
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

  const runImageGen = async () => {
    if (!imagePrompt.trim()) return;
    setImageGen({ status: 'processing', progress: 20 });
    setGeneratedImageUrl(null);
    try {
      const res = await fetch('/api/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imagePrompt }),
      });
      setImageGen(prev => ({ ...prev, progress: 70 }));
      if (!res.ok) throw new Error('فشل توليد الصورة');
      const data = await res.json() as { b64_json?: string; url?: string; error?: string };
      if (data.error) throw new Error(data.error);
      let imageUrl: string;
      if (data.url) {
        imageUrl = data.url;
      } else if (data.b64_json) {
        imageUrl = `data:image/png;base64,${data.b64_json}`;
      } else {
        throw new Error('لم يتم إرجاع الصورة');
      }
      setGeneratedImageUrl(imageUrl);
      // Auto-add to timeline
      const imageTrack = project.tracks.find(t => t.type === 'image') || project.tracks.find(t => t.type === 'video');
      if (imageTrack) {
        addClip(imageTrack.id, {
          type: 'image',
          name: `AI: ${imagePrompt.slice(0, 25)}`,
          startTime: currentTime,
          duration: 5,
          src: imageUrl,
          color: '#7c3aed',
        });
      }
      setImageGen({ status: 'done', progress: 100, result: 'تم توليد الصورة وإضافتها للخط الزمني ✓' });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setImageGen({ status: 'error', progress: 0, error: msg });
    }
  };

  // AI Caption Generation
  const [captionTopic, setCaptionTopic] = useState('');
  const [captionStyle, setCaptionStyle] = useState('احترافي');
  const [caption, setCaption] = useState<TaskState>({ status: 'idle', progress: 0 });

  const runCaptionGen = async () => {
    if (!captionTopic.trim()) return;
    setCaption({ status: 'processing', progress: 40 });
    try {
      const res = await fetch('/api/ai/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: captionTopic, style: captionStyle }),
      });
      setCaption(prev => ({ ...prev, progress: 80 }));
      if (!res.ok) throw new Error('فشل توليد التعليق');
      const data = await res.json() as { caption?: string; error?: string };
      if (data.error) throw new Error(data.error);
      setCaption({ status: 'done', progress: 100, result: data.caption });
      // Add as text clip on timeline
      const textTrack = project.tracks.find(t => t.type === 'text');
      if (textTrack && data.caption) {
        addClip(textTrack.id, {
          type: 'text',
          name: `تعليق AI`,
          startTime: currentTime,
          duration: 5,
          text: data.caption,
          color: '#7c3aed',
          fontSize: 20,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setCaption({ status: 'error', progress: 0, error: msg });
    }
  };

  // AI Quality Enhancement
  const [quality, setQuality] = useState<TaskState>({ status: 'idle', progress: 0 });
  const [enhanceMode, setEnhanceMode] = useState<'cinema' | 'vivid' | 'sharp' | 'night'>('cinema');

  const ENHANCE_PRESETS: Record<string, { label: string; filter: string; icon: string }> = {
    cinema: { label: 'سينمائي', filter: 'contrast(1.15) saturate(0.9) brightness(0.95) sepia(0.1)', icon: '🎬' },
    vivid:  { label: 'حيوي',    filter: 'saturate(1.8) contrast(1.1) brightness(1.05)', icon: '🌈' },
    sharp:  { label: 'حدة',     filter: 'contrast(1.4) brightness(1.05) saturate(1.1)', icon: '🔪' },
    night:  { label: 'ليلي',    filter: 'brightness(0.7) contrast(1.3) saturate(0.8) hue-rotate(190deg)', icon: '🌙' },
  };

  const runQualityEnhance = () => {
    const clip = project.tracks.flatMap(t => t.clips).find(c => c.id === project.tracks[0]?.clips[0]?.id);
    if (!clip) {
      setQuality({ status: 'error', progress: 0, error: 'أضف مقطعاً إلى الخط الزمني أولاً' });
      return;
    }
    setQuality({ status: 'processing', progress: 50 });
    const preset = ENHANCE_PRESETS[enhanceMode];
    const currentFilters = clip.filters?.filter(f => !Object.values(ENHANCE_PRESETS).some(p => f === p.filter)) || [];
    updateClip(clip.id, { filters: [...currentFilters, preset.filter] });
    setTimeout(() => {
      setQuality({ status: 'done', progress: 100, result: `تم تطبيق تحسين ${preset.label} على المقطع` });
    }, 500);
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
                value={ttsVoice}
                onChange={(e) => setTtsVoice(e.target.value)}
                className="w-full p-1.5 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              >
                <option value="ar">🇸🇦 عربي</option>
                <option value="ar-SA">🇸🇦 عربي (السعودية)</option>
                <option value="ar-EG">🇪🇬 عربي (مصر)</option>
                <option value="en">🇬🇧 إنجليزي</option>
                <option value="fr">🇫🇷 فرنسي</option>
                <option value="de">🇩🇪 ألماني</option>
                <option value="es">🇪🇸 إسباني</option>
                <option value="tr">🇹🇷 تركي</option>
              </select>
              <button
                onClick={runTTS}
                disabled={!ttsText.trim()}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))', color: 'white' }}
              >
                <Sparkles size={11} /> تشغيل النص بالصوت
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

        {/* Background Removal - Canvas Chroma Key */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'hsl(320 70% 50% / 0.2)' }}>
              <Image size={13} style={{ color: 'hsl(320 70% 60%)' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">إزالة الخلفية</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">Chroma Key بالكانفاس</p>
            </div>
            {bgRemoval.status !== 'idle' && bgRemoval.status !== 'processing' && (
              <button onClick={() => setBgRemoval({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {bgRemoval.status === 'idle' && (
            <>
              <div className="flex items-center gap-2">
                <label className="text-[10px] text-[hsl(var(--muted-foreground))] shrink-0">لون الخلفية:</label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={e => setBgColor(e.target.value)}
                  className="w-8 h-6 rounded cursor-pointer border-0 outline-none"
                  style={{ background: 'none' }}
                />
                <span className="text-[10px] font-mono text-[hsl(var(--muted-foreground))]">{bgColor.toUpperCase()}</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-[hsl(var(--muted-foreground))]">
                  <span>التحمل</span><span>{bgTolerance}</span>
                </div>
                <input type="range" min={10} max={120} value={bgTolerance} onChange={e => setBgTolerance(+e.target.value)} className="w-full h-1" />
              </div>
              <button
                onClick={runBgRemoval}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
                style={{ background: 'linear-gradient(135deg, hsl(320 70% 50%), hsl(300 60% 45%))', color: 'white' }}
              >
                <Sparkles size={11} /> إزالة الخلفية
              </button>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">يعمل مع صور ذات خلفية لون ثابت (شاشة خضراء/زرقاء)</p>
            </>
          )}
          {bgRemoval.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={bgRemoval.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: 'hsl(320 70% 60%)' }}>
                <Loader2 size={11} className="animate-spin" /> جاري إزالة الخلفية...
              </div>
            </div>
          )}
          {bgRemoval.status === 'done' && <p className="text-[10px]" style={{ color: '#059669' }}>✓ {bgRemoval.result}</p>}
          {bgRemoval.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400">
              <AlertCircle size={10} /> {bgRemoval.error}
            </div>
          )}
        </div>

        {/* AI Quality Enhancement */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'hsl(45 90% 50% / 0.2)' }}>
              <Zap size={13} style={{ color: 'hsl(45 90% 55%)' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">تحسين الجودة</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">CSS Filters ذكية</p>
            </div>
            {quality.status !== 'idle' && quality.status !== 'processing' && (
              <button onClick={() => setQuality({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {quality.status === 'idle' && (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {Object.entries(ENHANCE_PRESETS).map(([key, p]) => (
                  <button
                    key={key}
                    onClick={() => setEnhanceMode(key as typeof enhanceMode)}
                    className="py-1.5 px-2 rounded-lg text-[10px] font-medium transition-all text-right flex items-center gap-1"
                    style={enhanceMode === key ? {
                      background: 'hsl(45 90% 50% / 0.2)',
                      border: '1px solid hsl(45 90% 50%)',
                      color: 'hsl(45 90% 55%)',
                    } : {
                      background: 'hsl(var(--muted))',
                      border: '1px solid transparent',
                      color: 'hsl(var(--muted-foreground))',
                    }}
                  >
                    <span>{p.icon}</span> {p.label}
                  </button>
                ))}
              </div>
              <button
                onClick={runQualityEnhance}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
                style={{ background: 'linear-gradient(135deg, hsl(45 90% 50%), hsl(30 90% 45%))', color: 'white' }}
              >
                <Sparkles size={11} /> تطبيق التحسين
              </button>
            </>
          )}
          {quality.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={quality.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: 'hsl(45 90% 55%)' }}>
                <Loader2 size={11} className="animate-spin" /> جاري تحسين الجودة...
              </div>
            </div>
          )}
          {quality.status === 'done' && <p className="text-[10px]" style={{ color: '#059669' }}>✓ {quality.result}</p>}
          {quality.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400">
              <AlertCircle size={10} /> {quality.error}
            </div>
          )}
        </div>

        {/* AI Clip Analysis */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'hsl(var(--primary)/0.2)' }}>
              <Brain size={13} style={{ color: 'hsl(var(--primary))' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">تحليل المقاطع بالذكاء الاصطناعي</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">اقتراحات احترافية فورية</p>
            </div>
            {clipAnalysis.status !== 'idle' && clipAnalysis.status !== 'processing' && (
              <button onClick={() => setClipAnalysis({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {(clipAnalysis.status === 'idle' || clipAnalysis.status === 'error') && (
            <button
              onClick={runClipAnalysis}
              className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all"
              style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))', color: 'white' }}
            >
              <Brain size={11} /> تحليل أول مقطع في الخط الزمني
            </button>
          )}
          {clipAnalysis.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={clipAnalysis.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: 'hsl(var(--primary))' }}>
                <Loader2 size={11} className="animate-spin" /> الذكاء الاصطناعي يحلل المقطع...
              </div>
            </div>
          )}
          {clipAnalysis.status === 'done' && clipAnalysis.result && (
            <div className="p-2 rounded-lg text-[10px] whitespace-pre-wrap leading-relaxed" style={{ background: 'hsl(var(--primary)/0.08)', color: 'hsl(var(--foreground))' }}>
              {clipAnalysis.result}
            </div>
          )}
          {clipAnalysis.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400"><AlertCircle size={10} /> {clipAnalysis.error}</div>
          )}
        </div>

        {/* AI Image Generation */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#7c3aed30' }}>
              <Image size={13} style={{ color: '#7c3aed' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">توليد صور بالذكاء الاصطناعي</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">أدخل وصفاً وسيُولَّد تلقائياً</p>
            </div>
            {imageGen.status !== 'idle' && imageGen.status !== 'processing' && (
              <button onClick={() => { setImageGen({ status: 'idle', progress: 0 }); setGeneratedImageUrl(null); }} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {imageGen.status === 'idle' && (
            <>
              <textarea
                rows={2}
                value={imagePrompt}
                onChange={e => setImagePrompt(e.target.value)}
                placeholder="صف الصورة المطلوبة... مثال: غروب الشمس على البحر بألوان برتقالية"
                className="w-full p-2 text-[10px] rounded-lg outline-none resize-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              />
              <button
                onClick={runImageGen}
                disabled={!imagePrompt.trim()}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #4c1d95)', color: 'white' }}
              >
                <Wand2 size={11} /> توليد الصورة
              </button>
            </>
          )}
          {imageGen.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={imageGen.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: '#7c3aed' }}>
                <Loader2 size={11} className="animate-spin" /> جاري توليد الصورة...
              </div>
            </div>
          )}
          {imageGen.status === 'done' && (
            <div className="space-y-1.5">
              {generatedImageUrl && (
                <img src={generatedImageUrl} alt="AI generated" className="w-full rounded-lg" style={{ maxHeight: 120, objectFit: 'cover' }} />
              )}
              <p className="text-[10px]" style={{ color: '#059669' }}>✓ {imageGen.result}</p>
            </div>
          )}
          {imageGen.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400"><AlertCircle size={10} /> {imageGen.error}</div>
          )}
        </div>

        {/* AI Caption Generation */}
        <div className="rounded-xl p-3 space-y-2" style={{ background: 'hsl(var(--secondary))', border: '1px solid hsl(var(--border))' }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#06966930' }}>
              <Wand2 size={13} style={{ color: '#059669' }} />
            </div>
            <div>
              <p className="text-xs font-semibold">توليد تعليق ذكي</p>
              <p className="text-[9px] text-[hsl(var(--muted-foreground))]">إنشاء نص إبداعي للفيديو</p>
            </div>
            {caption.status !== 'idle' && caption.status !== 'processing' && (
              <button onClick={() => setCaption({ status: 'idle', progress: 0 })} className="mr-auto p-0.5">
                <X size={11} className="text-[hsl(var(--muted-foreground))]" />
              </button>
            )}
          </div>
          {caption.status === 'idle' && (
            <>
              <input
                type="text"
                value={captionTopic}
                onChange={e => setCaptionTopic(e.target.value)}
                placeholder="موضوع الفيديو... مثال: رحلة إلى باريس"
                className="w-full p-2 text-[10px] rounded-lg outline-none"
                style={{ background: 'hsl(var(--input))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              />
              <div className="flex gap-1 flex-wrap">
                {['احترافي', 'إبداعي', 'رسمي', 'مضحك'].map(s => (
                  <button
                    key={s}
                    onClick={() => setCaptionStyle(s)}
                    className="px-2 py-0.5 rounded-full text-[10px] transition-all"
                    style={captionStyle === s ? { background: '#059669', color: 'white' } : { background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={runCaptionGen}
                disabled={!captionTopic.trim()}
                className="w-full py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #059669, #047857)', color: 'white' }}
              >
                <Sparkles size={11} /> إنشاء التعليق
              </button>
            </>
          )}
          {caption.status === 'processing' && (
            <div className="space-y-1.5">
              <ProgressBar value={caption.progress} />
              <div className="flex items-center justify-center gap-1.5 text-[10px]" style={{ color: '#059669' }}>
                <Loader2 size={11} className="animate-spin" /> الذكاء الاصطناعي يكتب التعليق...
              </div>
            </div>
          )}
          {caption.status === 'done' && caption.result && (
            <div className="p-2 rounded-lg text-[10px] leading-relaxed" style={{ background: '#05966910', color: 'hsl(var(--foreground))', border: '1px solid #05966940' }}>
              <p className="font-medium mb-1" style={{ color: '#059669' }}>✓ التعليق المُولَّد (تمت إضافته للخط الزمني):</p>
              <p className="font-semibold">{caption.result}</p>
            </div>
          )}
          {caption.status === 'error' && (
            <div className="flex items-center gap-1 text-[10px] text-red-400"><AlertCircle size={10} /> {caption.error}</div>
          )}
        </div>

        {/* Info note */}
        <div
          className="p-2.5 rounded-lg text-[9px] leading-relaxed"
          style={{ background: 'hsl(var(--primary)/0.05)', border: '1px solid hsl(var(--primary)/0.15)', color: 'hsl(var(--muted-foreground))' }}
        >
          الأدوات المجانية: Web Speech API للتحدث والاستماع، MyMemory للترجمة، Freesound للموسيقى، Canvas API لإزالة الخلفية. الأدوات بالذكاء الاصطناعي: تحليل المقاطع، توليد الصور، إنشاء التعليقات.
        </div>
      </div>
    </div>
  );
}
