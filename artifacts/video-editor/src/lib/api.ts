// Use absolute /api path so it hits the Vite proxy (dev) or reverse proxy (prod)
const API_BASE = '/api/media';

export async function searchPexelsPhotos(query: string, perPage = 12): Promise<unknown> {
  const res = await fetch(`${API_BASE}/pexels/photos?query=${encodeURIComponent(query)}&per_page=${perPage}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json();
}

export async function searchPexelsVideos(query: string, perPage = 12): Promise<unknown> {
  const res = await fetch(`${API_BASE}/pexels/videos?query=${encodeURIComponent(query)}&per_page=${perPage}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json();
}

export async function translateText(text: string, targetLang = 'en'): Promise<string> {
  const langpair = `ar|${targetLang}`;
  const res = await fetch(`${API_BASE}/translate?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langpair)}`);
  if (!res.ok) throw new Error(`خطأ في الترجمة: ${res.status}`);
  const data = await res.json() as { responseData?: { translatedText: string } };
  const translated = data?.responseData?.translatedText;
  if (!translated) throw new Error('لم يتم الحصول على ترجمة');
  return translated;
}

export async function searchFreesound(query: string): Promise<unknown> {
  const res = await fetch(`${API_BASE}/freesound/search?query=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`خطأ في البحث: ${res.status}`);
  return res.json();
}
