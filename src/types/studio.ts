import type { IDeviceCategories } from './IDeviceCategories';

export type Orientation = 'portrait' | 'landscape';
export type ViewMode = 'single' | 'compare';
export type FrameStyle = 'device' | 'browser' | 'minimal';
export type ProxyMode = 'direct' | 'custom' | 'cors-anywhere';
export type CategoryName = keyof IDeviceCategories | 'Custom';
export type ResizeMode = 'width' | 'height' | 'both';

export interface StudioSettings {
  proxyMode: ProxyMode;
  customProxyPrefix: string;
  defaultFrameStyle: FrameStyle;
  showRulers: boolean;
  snapToBreakpoints: boolean;
}

export interface ComparePack {
  id: string;
  label: string;
  description: string;
  deviceKeys: string[];
}

export interface ToastItem {
  id: number;
  message: string;
  tone?: 'default' | 'success' | 'warning';
}

export const DEMO_STUDIO_URL = 'breakpoint://demo';
export const DEFAULT_CUSTOM_PROXY = 'https://api.allorigins.win/raw?url=';
export const LEGACY_CORS_ANYWHERE = 'https://cors-anywhere.herokuapp.com/';
