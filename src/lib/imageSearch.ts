import type { InspirationImage } from '../types/visionBoard';

const LS_KEY = 'ck_google_cse_key';
const LS_CX = 'ck_google_cse_cx';

export interface GoogleApiConfig {
  apiKey: string;
  cx: string;
}

export function getGoogleApiConfig(): GoogleApiConfig {
  const envKey = import.meta.env.PUBLIC_GOOGLE_CSE_KEY || '';
  const envCx = import.meta.env.PUBLIC_GOOGLE_CSE_CX || '';
  if (typeof window === 'undefined') {
    return { apiKey: envKey, cx: envCx };
  }
  return {
    apiKey: localStorage.getItem(LS_KEY) || envKey,
    cx: localStorage.getItem(LS_CX) || envCx,
  };
}

export function saveGoogleApiConfig(apiKey: string, cx: string): void {
  if (typeof window === 'undefined') return;
  if (apiKey.trim()) localStorage.setItem(LS_KEY, apiKey.trim());
  else localStorage.removeItem(LS_KEY);

  if (cx.trim()) localStorage.setItem(LS_CX, cx.trim());
  else localStorage.removeItem(LS_CX);
}

export function hasGoogleApiConfigured(): boolean {
  const { apiKey, cx } = getGoogleApiConfig();
  return Boolean(apiKey && cx);
}

interface GoogleCseItem {
  link: string;
  title?: string;
  image?: {
    thumbnailLink?: string;
  };
}

/**
 * Searches images using Google Custom Search JSON API (free tier: 100 queries/day).
 */
export async function searchGoogleImages(query: string): Promise<InspirationImage[]> {
  const { apiKey, cx } = getGoogleApiConfig();
  if (!apiKey || !cx) {
    throw new Error('Google Custom Search API Key o CX no configurados.');
  }

  const params = new URLSearchParams({
    key: apiKey,
    cx,
    q: query,
    searchType: 'image',
    num: '9',
    safe: 'active',
    imgType: 'photo',
  });

  const res = await fetch(`https://www.googleapis.com/customsearch/v1?${params.toString()}`);
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const msg = errData?.error?.message || `Error HTTP ${res.status}`;
    throw new Error(msg);
  }

  const data = await res.json();
  const items: GoogleCseItem[] = data.items || [];

  return items.map((item, idx) => ({
    id: `g-${Date.now()}-${idx}`,
    url: item.link,
    thumbUrl: item.image?.thumbnailLink || item.link,
    alt: item.title || query,
    category: 'Viajes',
    source: 'google' as const,
  }));
}

/**
 * Zero-key free fallback using Wikimedia Commons API (CORS-friendly, no API key needed).
 */
export async function searchWikimediaImages(query: string): Promise<InspirationImage[]> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: `${query} filetype:bitmap`,
    gsrlimit: '9',
    prop: 'imageinfo',
    iiprop: 'url|mime',
    iiurlwidth: '500',
    format: 'json',
    origin: '*',
  });

  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
  if (!res.ok) {
    throw new Error('No se pudo consultar Wikimedia Commons.');
  }

  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {}) as Array<{
    pageid: number;
    title: string;
    imageinfo?: Array<{ url: string; thumburl?: string; mime?: string }>;
  }>;

  return pages
    .filter((p) => p.imageinfo?.[0]?.url && !p.imageinfo[0].mime?.includes('svg'))
    .map((p) => {
      const info = p.imageinfo![0];
      return {
        id: `wm-${p.pageid}`,
        url: info.thumburl || info.url,
        thumbUrl: info.thumburl || info.url,
        alt: p.title.replace(/^File:/, '').replace(/\.[^.]+$/, ''),
        category: 'Viajes',
        source: 'wikimedia' as const,
      };
    });
}
