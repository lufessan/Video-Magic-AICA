const API_BASE = '/api/media';
const AI_BASE = '/api/ai';

// ---- OpenVerse (free, no API key) ----
export interface OpenVerseImage {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  creator: string;
  width: number;
  height: number;
  license: string;
}

export interface OpenVerseAudio {
  id: string;
  title: string;
  audio_url: string;
  thumbnail: string;
  duration: number;
  creator: string;
  license: string;
}

export async function searchOpenVerseImages(query: string, pageSize = 12): Promise<{ results: OpenVerseImage[]; count: number }> {
  const res = await fetch(`${API_BASE}/openverse/images?query=${encodeURIComponent(query)}&page_size=${pageSize}`);
  if (!res.ok) throw new Error(`خطأ في البحث عن الصور: ${res.status}`);
  return res.json() as Promise<{ results: OpenVerseImage[]; count: number }>;
}

export async function searchOpenVerseAudio(query: string, pageSize = 12): Promise<{ results: OpenVerseAudio[]; count: number }> {
  const res = await fetch(`${API_BASE}/openverse/audio?query=${encodeURIComponent(query)}&page_size=${pageSize}`);
  if (!res.ok) throw new Error(`خطأ في البحث عن الصوت: ${res.status}`);
  return res.json() as Promise<{ results: OpenVerseAudio[]; count: number }>;
}

// ---- Pexels (falls back to OpenVerse when no key) ----
export interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  src: { medium: string; original: string; large: string };
  alt: string;
}

export interface PexelsVideo {
  id: number;
  width: number;
  height: number;
  url: string;
  duration: number;
  user: { name: string };
  image: string;
  video_files: Array<{ link: string; quality: string; file_type: string }>;
}

export async function searchPexelsPhotos(query: string, perPage = 12): Promise<{ photos: PexelsPhoto[] }> {
  const res = await fetch(`${API_BASE}/pexels/photos?query=${encodeURIComponent(query)}&per_page=${perPage}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json() as Promise<{ photos: PexelsPhoto[] }>;
}

export async function searchPexelsVideos(query: string, perPage = 12): Promise<{ videos: PexelsVideo[]; message?: string }> {
  const res = await fetch(`${API_BASE}/pexels/videos?query=${encodeURIComponent(query)}&per_page=${perPage}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json() as Promise<{ videos: PexelsVideo[]; message?: string }>;
}

// ---- Translation (MyMemory, free, no key) ----
export async function translateText(text: string, targetLang = 'en'): Promise<string> {
  const langpair = `ar|${targetLang}`;
  const res = await fetch(`${API_BASE}/translate?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langpair)}`);
  if (!res.ok) throw new Error(`خطأ في الترجمة: ${res.status}`);
  const data = await res.json() as { responseData?: { translatedText: string } };
  const translated = data?.responseData?.translatedText;
  if (!translated) throw new Error('لم يتم الحصول على ترجمة');
  return translated;
}

// ---- Freesound (falls back to OpenVerse audio) ----
export async function searchFreesound(query: string): Promise<{ results: Array<{ id: string | number; name: string; duration: number; previews?: { 'preview-hq-mp3'?: string } }> }> {
  const res = await fetch(`${API_BASE}/freesound/search?query=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json() as Promise<{ results: Array<{ id: string | number; name: string; duration: number; previews?: { 'preview-hq-mp3'?: string } }> }>;
}

// ---- AI features ----
export async function analyzeClip(clipName: string, clipType: string, duration: number): Promise<string> {
  const res = await fetch(`${AI_BASE}/analyze-clip`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clipName, clipType, duration }),
  });
  if (!res.ok) throw new Error(`خطأ في التحليل: ${res.status}`);
  const data = await res.json() as { analysis?: string; error?: string };
  if (data.error) throw new Error(data.error);
  return data.analysis || '';
}

export async function generateImage(prompt: string): Promise<string> {
  const res = await fetch(`${AI_BASE}/generate-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error(`خطأ في توليد الصورة: ${res.status}`);
  const data = await res.json() as { b64_json?: string; url?: string; error?: string };
  if (data.error) throw new Error(data.error);
  if (data.url) return data.url;
  if (data.b64_json) return `data:image/png;base64,${data.b64_json}`;
  throw new Error('لم يتم توليد الصورة');
}

// Jamendo music search
export interface JamendoTrack {
  id: string;
  name: string;
  artist: string;
  album: string;
  duration: number;
  audio_url: string;
  thumbnail: string;
  genre: string;
}

export async function searchJamendoMusic(query: string, genre?: string, limit = 20): Promise<{ tracks: JamendoTrack[]; count: number }> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (query.trim()) params.set('query', query);
  if (genre) params.set('genre', genre);
  const res = await fetch(`${API_BASE}/jamendo/tracks?${params.toString()}`);
  if (!res.ok) throw new Error(`خطأ في البحث عن الموسيقى: ${res.status}`);
  return res.json() as Promise<{ tracks: JamendoTrack[]; count: number }>;
}

export async function generateCaption(topic: string, style = 'احترافي', lang = 'ar', duration?: number): Promise<string> {
  const res = await fetch(`${AI_BASE}/generate-caption`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, style, lang, duration }),
  });
  if (!res.ok) throw new Error(`خطأ في توليد التعليق: ${res.status}`);
  const data = await res.json() as { caption?: string; error?: string };
  if (data.error) throw new Error(data.error);
  return data.caption || '';
}

export async function textToSpeech(text: string, voice = 'alloy'): Promise<string> {
  const res = await fetch(`${AI_BASE}/tts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice }),
  });
  if (!res.ok) throw new Error(`خطأ في تحويل النص: ${res.status}`);
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}
