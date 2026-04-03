import { Router } from 'express';
import { logger } from '../lib/logger';

const router = Router();

// Pexels API proxy - keeps API key server-side
router.get('/pexels/photos', async (req, res): Promise<void> => {
  const { query, per_page = '12', page = '1' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) {
    req.log.error('PEXELS_API_KEY not configured');
    res.status(500).json({ error: 'Pexels integration not configured' });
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
    req.log.error('PEXELS_API_KEY not configured');
    res.status(500).json({ error: 'Pexels integration not configured' });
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
  const { query, filter = 'duration:[30 TO 180]' } = req.query;
  if (!query || typeof query !== 'string') {
    res.status(400).json({ error: 'query required' });
    return;
  }

  const token = process.env.FREESOUND_TOKEN;
  if (!token) {
    // Return empty results gracefully if no token configured
    res.json({ results: [] });
    return;
  }

  try {
    const url = `https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(query)}&filter=${encodeURIComponent(String(filter))}&fields=id,name,previews,duration&token=${token}`;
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

// Pixabay Sound Effects search (free, no key required for basic use)
router.get('/pixabay/sounds', async (req, res): Promise<void> => {
  const { q, page = '1', per_page = '20' } = req.query;
  if (!q || typeof q !== 'string') {
    res.status(400).json({ error: 'q required' });
    return;
  }

  try {
    const apiKey = process.env.PIXABAY_API_KEY || '';
    // Pixabay API (free tier allows searching without key for basic use, but key gives more results)
    let url: string;
    if (apiKey) {
      url = `https://pixabay.com/api/sounds/?key=${apiKey}&q=${encodeURIComponent(q)}&page=${page}&per_page=${per_page}`;
    } else {
      // Use open CDN search as fallback - search freesound public tracks instead
      url = `https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(q)}&fields=id,name,previews,duration&format=json&page_size=${per_page}`;
    }

    const resp = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    if (!resp.ok) {
      res.status(502).json({ error: `API returned ${resp.status}` });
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

export default router;
