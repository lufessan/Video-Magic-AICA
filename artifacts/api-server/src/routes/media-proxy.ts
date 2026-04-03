import { Router } from 'express';
import { logger } from '../lib/logger';

const router = Router();

// OpenVerse API - completely free, no API key required
// Used for searching images and audio
router.get('/openverse/images', async (req, res): Promise<void> => {
  const { query, page_size = '12', page = '1' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  try {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=${page_size}&page=${page}&license_type=commercial,modification`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'VideoEditor/1.0 (contact@example.com)',
        'Accept': 'application/json',
      }
    });
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'OpenVerse Images API error');
      res.status(502).json({ error: `OpenVerse API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'OpenVerse images proxy error');
    res.status(502).json({ error: msg });
  }
});

router.get('/openverse/audio', async (req, res): Promise<void> => {
  const { query, page_size = '12', page = '1' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  try {
    const url = `https://api.openverse.org/v1/audio/?q=${encodeURIComponent(query)}&page_size=${page_size}&page=${page}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'VideoEditor/1.0 (contact@example.com)',
        'Accept': 'application/json',
      }
    });
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'OpenVerse Audio API error');
      res.status(502).json({ error: `OpenVerse API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as { results?: Array<{ id: string; title?: string; audio_url?: string; url?: string; thumbnail?: string; duration?: number; creator?: string; license?: string }> };
    // Normalize field names
    const results = (data.results || []).map(item => ({
      id: item.id,
      title: item.title || 'بدون عنوان',
      audio_url: item.audio_url || item.url || '',
      thumbnail: item.thumbnail || '',
      duration: item.duration || 0,
      creator: item.creator || 'غير معروف',
      license: item.license || 'cc',
    }));
    res.json({ results, count: results.length });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'OpenVerse audio proxy error');
    res.status(502).json({ error: msg });
  }
});

// Pexels API proxy - uses API key if configured, otherwise falls back gracefully
router.get('/pexels/photos', async (req, res): Promise<void> => {
  const { query, per_page = '12', page = '1' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    // Redirect to OpenVerse when Pexels key is not available
    try {
      const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=${per_page}&page=${page}&license_type=commercial,modification`;
      const resp = await fetch(url, {
        headers: {
          'User-Agent': 'VideoEditor/1.0 (contact@example.com)',
          'Accept': 'application/json',
        }
      });
      if (!resp.ok) {
        res.status(502).json({ error: `OpenVerse fallback returned ${resp.status}` });
        return;
      }
      const data = await resp.json() as { results?: Array<{ id: string; title: string; thumbnail: string; url: string; creator: string; width: number; height: number }> };
      // Transform OpenVerse format to Pexels-like format
      const photos = (data.results || []).map(item => ({
        id: item.id,
        width: item.width || 1920,
        height: item.height || 1080,
        url: item.url,
        photographer: item.creator || 'OpenVerse',
        src: {
          medium: item.thumbnail || item.url,
          large: item.url,
          original: item.url,
        },
        alt: item.title || `صورة`,
      }));
      res.json({ photos, total_results: photos.length, page: Number(page), per_page: Number(per_page) });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      logger.error({ err }, 'OpenVerse fallback error');
      res.status(502).json({ error: msg });
    }
    return;
  }

  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${per_page}&page=${page}`;
    const resp = await fetch(url, { headers: { Authorization: apiKey } });
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'Pexels API error');
      res.status(502).json({ error: `Pexels API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Pexels photos proxy error');
    res.status(502).json({ error: msg });
  }
});

router.get('/pexels/videos', async (req, res): Promise<void> => {
  const { query, per_page = '12', page = '1' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    // Return empty with helpful message when no Pexels key
    res.json({ videos: [], total_results: 0, page: Number(page), per_page: Number(per_page), message: 'مفتاح Pexels غير متوفر - يرجى رفع فيديوهات محلية' });
    return;
  }

  try {
    const url = `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=${per_page}&page=${page}`;
    const resp = await fetch(url, { headers: { Authorization: apiKey } });
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'Pexels API error');
      res.status(502).json({ error: `Pexels API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Pexels videos proxy error');
    res.status(502).json({ error: msg });
  }
});

// Translation proxy - MyMemory free API (no key required)
router.get('/translate', async (req, res): Promise<void> => {
  const { q, langpair = 'ar|en' } = req.query;
  if (!q || typeof q !== 'string') {
    res.status(400).json({ error: 'q required' });
    return;
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(String(langpair))}`;
    const resp = await fetch(url);
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'Translation API error');
      res.status(502).json({ error: `Translation API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Translation proxy error');
    res.status(502).json({ error: msg });
  }
});

// Freesound search proxy
router.get('/freesound/search', async (req, res): Promise<void> => {
  const { query } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  const token = process.env.FREESOUND_TOKEN;
  if (!token) {
    // Fallback to OpenVerse audio
    try {
      const url = `https://api.openverse.org/v1/audio/?q=${encodeURIComponent(query)}&page_size=12&license_type=commercial,modification`;
      const resp = await fetch(url, {
        headers: {
          'User-Agent': 'VideoEditor/1.0 (contact@example.com)',
          'Accept': 'application/json',
        }
      });
      if (!resp.ok) {
        res.json({ results: [] });
        return;
      }
      const data = await resp.json() as { results?: Array<{ id: string; title: string; audio_url: string; thumbnail: string; duration: number; creator: string }> };
      const results = (data.results || []).map(item => ({
        id: item.id,
        name: item.title,
        duration: item.duration || 30,
        previews: { 'preview-hq-mp3': item.audio_url },
        creator: item.creator,
      }));
      res.json({ results, count: results.length });
    } catch {
      res.json({ results: [] });
    }
    return;
  }

  try {
    const filter = 'duration:[30 TO 180]';
    const url = `https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(query)}&filter=${encodeURIComponent(filter)}&fields=id,name,previews,duration&token=${token}`;
    const resp = await fetch(url);
    if (!resp.ok) {
      req.log.warn({ status: resp.status }, 'Freesound API error');
      res.status(502).json({ error: `Freesound API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Freesound proxy error');
    res.status(502).json({ error: msg });
  }
});

// Pixabay Sound Effects search
router.get('/pixabay/sounds', async (req, res): Promise<void> => {
  const { q } = req.query;
  if (!q || typeof q !== 'string') {
    res.status(400).json({ error: 'q required' });
    return;
  }

  const apiKey = process.env.PIXABAY_API_KEY || '';
  if (!apiKey) {
    res.json({ hits: [], total: 0, totalHits: 0 });
    return;
  }

  try {
    const url = `https://pixabay.com/api/sounds/?key=${apiKey}&q=${encodeURIComponent(q)}&page=1&per_page=20`;
    const resp = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    if (!resp.ok) {
      res.status(502).json({ error: `Pixabay API returned ${resp.status}` });
      return;
    }
    const data = await resp.json() as unknown;
    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Pixabay sounds proxy error');
    res.status(502).json({ error: msg });
  }
});

// Music search via OpenVerse (CC-licensed audio)
router.get('/jamendo/tracks', async (req, res): Promise<void> => {
  const { query = 'music', genre, limit = '20' } = req.query;

  const genreQueryMap: Record<string, string> = {
    ambient: 'ambient music', electronic: 'electronic music', hiphop: 'hip hop beat',
    jazz: 'jazz music', classical: 'classical music piano', rock: 'rock music',
    pop: 'pop music', lounge: 'lounge music', acoustic: 'acoustic guitar',
    cinematic: 'cinematic music film score', world: 'world music',
  };

  const effectiveQuery = genre && typeof genre === 'string' && genreQueryMap[genre]
    ? genreQueryMap[genre]
    : (query && typeof query === 'string' && query.trim() ? query : 'ambient music');

  try {
    const params = new URLSearchParams({
      q: effectiveQuery as string,
      format: 'json',
      page_size: String(Math.min(Number(limit) || 20, 40)),
      page: '1',
      source: 'freesound,jamendo',
    });

    const url = `https://api.openverse.org/v1/audio/?${params.toString()}`;
    const resp = await fetch(url, {
      headers: { 'Accept': 'application/json', 'User-Agent': 'VideoEditor/1.0' },
    });

    if (!resp.ok) {
      res.status(502).json({ error: `OpenVerse API returned ${resp.status}` });
      return;
    }

    const data = await resp.json() as {
      results?: Array<{
        id: string;
        title: string;
        audio_url?: string;
        url?: string;
        creator?: string;
        creator_url?: string;
        thumbnail?: string;
        duration?: number;
        tags?: Array<{ name: string }>;
        source?: string;
      }>;
      count?: number;
    };

    const tracks = (data.results || [])
      .filter(t => t.audio_url || t.url)
      .map(t => ({
        id: t.id,
        name: t.title || 'بدون عنوان',
        artist: t.creator || 'فنان مجهول',
        album: t.source || 'OpenVerse',
        duration: t.duration ? (t.duration > 10000 ? Math.round(t.duration / 1000) : t.duration) : 120,
        audio_url: t.audio_url || t.url || '',
        thumbnail: t.thumbnail || '',
        genre: genre && typeof genre === 'string' ? genre : 'موسيقى',
      }));

    res.json({ tracks, count: tracks.length });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ err }, 'Music search proxy error');
    res.status(502).json({ error: msg });
  }
});

export default router;
