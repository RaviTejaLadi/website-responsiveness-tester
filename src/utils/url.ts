import {
  DEFAULT_CUSTOM_PROXY,
  DEMO_STUDIO_URL,
  LEGACY_CORS_ANYWHERE,
  type FrameStyle,
  type Orientation,
  type ProxyMode,
  type ViewMode,
} from '@/types/studio';

export interface QuickPresetLink {
  label: string;
  url: string;
  hint: string;
  isBuiltin?: boolean;
}

export const QUICK_LINKS: QuickPresetLink[] = [
  {
    label: 'Live Demo App',
    url: DEMO_STUDIO_URL,
    hint: 'Interactive Aura Analytics showcase (instant, zero CORS issues)',
    isBuiltin: true,
  },
  {
    label: 'kalki-ui.vercel.app',
    url: 'https://kalki-ui.vercel.app',
    hint: 'Kalki UI documentation site',
  },
  {
    label: 'example.com',
    url: 'https://example.com',
    hint: 'Minimal embed-friendly test page',
  },
  {
    label: 'localhost:3000',
    url: 'http://localhost:3000',
    hint: 'Test your local dev server',
  },
];

const LOCAL_HOST_PATTERN =
  /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\d{1,3}(?:\.\d{1,3}){3}|\[::1\]|[a-z0-9-]+\.local)(:\d+)?(\/|$)/i;

export const isDemoUrl = (value: string): boolean => value === DEMO_STUDIO_URL;

export const normalizeUrl = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed === DEMO_STUDIO_URL) return DEMO_STUDIO_URL;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (LOCAL_HOST_PATTERN.test(trimmed)) return `http://${trimmed}`;
  return `https://${trimmed}`;
};

export const isValidHttpUrl = (value: string): boolean => {
  if (value === DEMO_STUDIO_URL) return true;
  try {
    const parsed = new URL(value);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};

export const formatDisplayUrl = (value: string): string => {
  if (!value) return '';
  if (value === DEMO_STUDIO_URL) return 'bloom.studio (interactive demo)';
  try {
    const parsed = new URL(value);
    const path = parsed.pathname === '/' ? '' : parsed.pathname;
    return `${parsed.host}${path}${parsed.search}`;
  } catch {
    return value.replace(/^https?:\/\//i, '');
  }
};

export const isSecureUrl = (value: string): boolean => {
  if (value === DEMO_STUDIO_URL) return true;
  return /^https:\/\//i.test(value);
};

export const buildPreviewUrl = (
  targetUrl: string,
  proxyMode: ProxyMode,
  customProxyPrefix: string = DEFAULT_CUSTOM_PROXY
): string => {
  if (!targetUrl || targetUrl === DEMO_STUDIO_URL) return targetUrl;
  if (proxyMode === 'cors-anywhere') {
    return `${LEGACY_CORS_ANYWHERE}${targetUrl}`;
  }
  if (proxyMode === 'custom') {
    const prefix = customProxyPrefix.trim() || DEFAULT_CUSTOM_PROXY;
    return `${prefix}${encodeURIComponent(targetUrl)}`;
  }
  return targetUrl;
};

export interface SharedStudioState {
  url?: string;
  device?: string;
  view?: ViewMode;
  frame?: FrameStyle;
  orientation?: Orientation;
  width?: number;
  height?: number;
  compare?: string[];
}

export const encodeShareUrl = (state: SharedStudioState): string => {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams();
  if (state.url) params.set('url', state.url);
  if (state.device) params.set('device', state.device);
  if (state.view) params.set('view', state.view);
  if (state.frame) params.set('frame', state.frame);
  if (state.orientation) params.set('o', state.orientation);
  if (state.device === 'custom' && state.width && state.height) {
    params.set('w', String(state.width));
    params.set('h', String(state.height));
  }
  if (state.view === 'compare' && state.compare && state.compare.length > 0) {
    params.set('compare', state.compare.join(','));
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  const query = params.toString();
  return query ? `${base}?${query}` : base;
};

export const decodeShareUrl = (): SharedStudioState => {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const rawUrl = params.get('url');
  const rawDevice = params.get('device');
  const rawView = params.get('view');
  const rawFrame = params.get('frame');
  const rawOrientation = params.get('o');
  const rawWidth = params.get('w');
  const rawHeight = params.get('h');
  const rawCompare = params.get('compare');

  const result: SharedStudioState = {};
  if (rawUrl) {
    const normalized = normalizeUrl(rawUrl);
    if (isValidHttpUrl(normalized)) result.url = normalized;
  }
  if (rawDevice) result.device = rawDevice;
  if (rawView === 'single' || rawView === 'compare') result.view = rawView;
  if (rawFrame === 'device' || rawFrame === 'browser' || rawFrame === 'minimal') result.frame = rawFrame;
  if (rawOrientation === 'portrait' || rawOrientation === 'landscape') result.orientation = rawOrientation;
  if (rawWidth) {
    const w = Number.parseInt(rawWidth, 10);
    if (Number.isFinite(w) && w >= 280 && w <= 5120) result.width = w;
  }
  if (rawHeight) {
    const h = Number.parseInt(rawHeight, 10);
    if (Number.isFinite(h) && h >= 320 && h <= 3200) result.height = h;
  }
  if (rawCompare) {
    result.compare = rawCompare
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);
  }
  return result;
};
