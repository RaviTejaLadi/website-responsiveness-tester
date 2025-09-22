import type { IScreenSizes } from '@/types/IScreenSizes';
import { Monitor, Tablet, Smartphone, Laptop } from 'lucide-react';

export const screenSizes: IScreenSizes = {
  // Mobile Devices - iPhone
  'iphone-se-2020': { width: 375, height: 667, label: 'iPhone SE (2020)', category: 'Mobile', icon: Smartphone },
  'iphone-se-2022': { width: 375, height: 667, label: 'iPhone SE (2022)', category: 'Mobile', icon: Smartphone },
  'iphone-12-mini': { width: 375, height: 812, label: 'iPhone 12 Mini', category: 'Mobile', icon: Smartphone },
  'iphone-12': { width: 390, height: 844, label: 'iPhone 12', category: 'Mobile', icon: Smartphone },
  'iphone-12-pro': { width: 390, height: 844, label: 'iPhone 12 Pro', category: 'Mobile', icon: Smartphone },
  'iphone-12-pro-max': { width: 428, height: 926, label: 'iPhone 12 Pro Max', category: 'Mobile', icon: Smartphone },
  'iphone-13-mini': { width: 375, height: 812, label: 'iPhone 13 Mini', category: 'Mobile', icon: Smartphone },
  'iphone-13': { width: 390, height: 844, label: 'iPhone 13', category: 'Mobile', icon: Smartphone },
  'iphone-13-pro': { width: 390, height: 844, label: 'iPhone 13 Pro', category: 'Mobile', icon: Smartphone },
  'iphone-13-pro-max': { width: 428, height: 926, label: 'iPhone 13 Pro Max', category: 'Mobile', icon: Smartphone },
  'iphone-14': { width: 390, height: 844, label: 'iPhone 14', category: 'Mobile', icon: Smartphone },
  'iphone-14-plus': { width: 428, height: 926, label: 'iPhone 14 Plus', category: 'Mobile', icon: Smartphone },
  'iphone-14-pro': { width: 393, height: 852, label: 'iPhone 14 Pro', category: 'Mobile', icon: Smartphone },
  'iphone-14-pro-max': { width: 430, height: 932, label: 'iPhone 14 Pro Max', category: 'Mobile', icon: Smartphone },
  'iphone-15': { width: 393, height: 852, label: 'iPhone 15', category: 'Mobile', icon: Smartphone },
  'iphone-15-plus': { width: 430, height: 932, label: 'iPhone 15 Plus', category: 'Mobile', icon: Smartphone },
  'iphone-15-pro': { width: 393, height: 852, label: 'iPhone 15 Pro', category: 'Mobile', icon: Smartphone },
  'iphone-15-pro-max': { width: 430, height: 932, label: 'iPhone 15 Pro Max', category: 'Mobile', icon: Smartphone },

  // Mobile Devices - Samsung Galaxy
  'samsung-s20': { width: 360, height: 800, label: 'Samsung Galaxy S20', category: 'Mobile', icon: Smartphone },
  'samsung-s20-plus': { width: 384, height: 854, label: 'Samsung Galaxy S20+', category: 'Mobile', icon: Smartphone },
  'samsung-s20-ultra': {
    width: 412,
    height: 915,
    label: 'Samsung Galaxy S20 Ultra',
    category: 'Mobile',
    icon: Smartphone,
  },
  'samsung-s21': { width: 360, height: 800, label: 'Samsung Galaxy S21', category: 'Mobile', icon: Smartphone },
  'samsung-s21-plus': { width: 384, height: 854, label: 'Samsung Galaxy S21+', category: 'Mobile', icon: Smartphone },
  'samsung-s21-ultra': {
    width: 412,
    height: 915,
    label: 'Samsung Galaxy S21 Ultra',
    category: 'Mobile',
    icon: Smartphone,
  },
  'samsung-s22': { width: 360, height: 780, label: 'Samsung Galaxy S22', category: 'Mobile', icon: Smartphone },
  'samsung-s22-plus': { width: 384, height: 854, label: 'Samsung Galaxy S22+', category: 'Mobile', icon: Smartphone },
  'samsung-s22-ultra': {
    width: 384,
    height: 854,
    label: 'Samsung Galaxy S22 Ultra',
    category: 'Mobile',
    icon: Smartphone,
  },
  'samsung-s23': { width: 360, height: 780, label: 'Samsung Galaxy S23', category: 'Mobile', icon: Smartphone },
  'samsung-s23-plus': { width: 384, height: 854, label: 'Samsung Galaxy S23+', category: 'Mobile', icon: Smartphone },
  'samsung-s23-ultra': {
    width: 384,
    height: 854,
    label: 'Samsung Galaxy S23 Ultra',
    category: 'Mobile',
    icon: Smartphone,
  },
  'samsung-s24': { width: 360, height: 780, label: 'Samsung Galaxy S24', category: 'Mobile', icon: Smartphone },
  'samsung-s24-plus': { width: 384, height: 854, label: 'Samsung Galaxy S24+', category: 'Mobile', icon: Smartphone },
  'samsung-s24-ultra': {
    width: 384,
    height: 854,
    label: 'Samsung Galaxy S24 Ultra',
    category: 'Mobile',
    icon: Smartphone,
  },

  // Mobile Devices - Google Pixel
  'pixel-4': { width: 353, height: 745, label: 'Google Pixel 4', category: 'Mobile', icon: Smartphone },
  'pixel-4-xl': { width: 412, height: 869, label: 'Google Pixel 4 XL', category: 'Mobile', icon: Smartphone },
  'pixel-5': { width: 393, height: 851, label: 'Google Pixel 5', category: 'Mobile', icon: Smartphone },
  'pixel-6': { width: 412, height: 915, label: 'Google Pixel 6', category: 'Mobile', icon: Smartphone },
  'pixel-6-pro': { width: 412, height: 892, label: 'Google Pixel 6 Pro', category: 'Mobile', icon: Smartphone },
  'pixel-7': { width: 412, height: 915, label: 'Google Pixel 7', category: 'Mobile', icon: Smartphone },
  'pixel-7-pro': { width: 412, height: 892, label: 'Google Pixel 7 Pro', category: 'Mobile', icon: Smartphone },
  'pixel-8': { width: 412, height: 915, label: 'Google Pixel 8', category: 'Mobile', icon: Smartphone },
  'pixel-8-pro': { width: 448, height: 998, label: 'Google Pixel 8 Pro', category: 'Mobile', icon: Smartphone },

  // Mobile Devices - OnePlus
  'oneplus-8': { width: 412, height: 892, label: 'OnePlus 8', category: 'Mobile', icon: Smartphone },
  'oneplus-8-pro': { width: 412, height: 919, label: 'OnePlus 8 Pro', category: 'Mobile', icon: Smartphone },
  'oneplus-9': { width: 412, height: 892, label: 'OnePlus 9', category: 'Mobile', icon: Smartphone },
  'oneplus-9-pro': { width: 412, height: 919, label: 'OnePlus 9 Pro', category: 'Mobile', icon: Smartphone },
  'oneplus-10': { width: 412, height: 919, label: 'OnePlus 10 Pro', category: 'Mobile', icon: Smartphone },
  'oneplus-11': { width: 412, height: 919, label: 'OnePlus 11', category: 'Mobile', icon: Smartphone },

  // Mobile Devices - Xiaomi
  'xiaomi-mi-11': { width: 393, height: 851, label: 'Xiaomi Mi 11', category: 'Mobile', icon: Smartphone },
  'xiaomi-12': { width: 393, height: 851, label: 'Xiaomi 12', category: 'Mobile', icon: Smartphone },
  'xiaomi-13': { width: 393, height: 851, label: 'Xiaomi 13', category: 'Mobile', icon: Smartphone },
  'redmi-note-11': { width: 393, height: 873, label: 'Redmi Note 11', category: 'Mobile', icon: Smartphone },
  'redmi-note-12': { width: 393, height: 873, label: 'Redmi Note 12', category: 'Mobile', icon: Smartphone },

  // Mobile Devices - Other Popular Brands
  'huawei-p30': { width: 360, height: 780, label: 'Huawei P30', category: 'Mobile', icon: Smartphone },
  'huawei-p40': { width: 360, height: 800, label: 'Huawei P40', category: 'Mobile', icon: Smartphone },
  'oppo-find-x3': { width: 412, height: 892, label: 'Oppo Find X3', category: 'Mobile', icon: Smartphone },
  'vivo-x60': { width: 393, height: 851, label: 'Vivo X60', category: 'Mobile', icon: Smartphone },

  // Tablets - iPad
  'ipad-mini-6': { width: 744, height: 1133, label: 'iPad Mini (6th gen)', category: 'Tablet', icon: Tablet },
  'ipad-9': { width: 810, height: 1080, label: 'iPad (9th gen)', category: 'Tablet', icon: Tablet },
  'ipad-10': { width: 820, height: 1180, label: 'iPad (10th gen)', category: 'Tablet', icon: Tablet },
  'ipad-air-4': { width: 820, height: 1180, label: 'iPad Air (4th gen)', category: 'Tablet', icon: Tablet },
  'ipad-air-5': { width: 820, height: 1180, label: 'iPad Air (5th gen)', category: 'Tablet', icon: Tablet },
  'ipad-pro-11-2021': { width: 834, height: 1194, label: 'iPad Pro 11" (2021)', category: 'Tablet', icon: Tablet },
  'ipad-pro-11-2022': { width: 834, height: 1194, label: 'iPad Pro 11" (2022)', category: 'Tablet', icon: Tablet },
  'ipad-pro-12-2021': { width: 1024, height: 1366, label: 'iPad Pro 12.9" (2021)', category: 'Tablet', icon: Tablet },
  'ipad-pro-12-2022': { width: 1024, height: 1366, label: 'iPad Pro 12.9" (2022)', category: 'Tablet', icon: Tablet },

  // Tablets - Android
  'samsung-tab-s7': { width: 753, height: 1037, label: 'Samsung Galaxy Tab S7', category: 'Tablet', icon: Tablet },
  'samsung-tab-s7-plus': {
    width: 800,
    height: 1280,
    label: 'Samsung Galaxy Tab S7+',
    category: 'Tablet',
    icon: Tablet,
  },
  'samsung-tab-s8': { width: 753, height: 1037, label: 'Samsung Galaxy Tab S8', category: 'Tablet', icon: Tablet },
  'samsung-tab-s8-plus': {
    width: 800,
    height: 1280,
    label: 'Samsung Galaxy Tab S8+',
    category: 'Tablet',
    icon: Tablet,
  },
  'samsung-tab-s8-ultra': {
    width: 1848,
    height: 1194,
    label: 'Samsung Galaxy Tab S8 Ultra',
    category: 'Tablet',
    icon: Tablet,
  },
  'samsung-tab-s9': { width: 753, height: 1037, label: 'Samsung Galaxy Tab S9', category: 'Tablet', icon: Tablet },
  'samsung-tab-s9-plus': {
    width: 800,
    height: 1280,
    label: 'Samsung Galaxy Tab S9+',
    category: 'Tablet',
    icon: Tablet,
  },
  'samsung-tab-s9-ultra': {
    width: 1848,
    height: 1194,
    label: 'Samsung Galaxy Tab S9 Ultra',
    category: 'Tablet',
    icon: Tablet,
  },

  // Tablets - Microsoft Surface
  'surface-go-2': { width: 1368, height: 912, label: 'Surface Go 2', category: 'Tablet', icon: Tablet },
  'surface-go-3': { width: 1368, height: 912, label: 'Surface Go 3', category: 'Tablet', icon: Tablet },
  'surface-pro-7': { width: 1368, height: 912, label: 'Surface Pro 7', category: 'Tablet', icon: Tablet },
  'surface-pro-8': { width: 1368, height: 912, label: 'Surface Pro 8', category: 'Tablet', icon: Tablet },
  'surface-pro-9': { width: 1368, height: 912, label: 'Surface Pro 9', category: 'Tablet', icon: Tablet },

  // Laptops - MacBook
  'macbook-air-13-m1': { width: 1440, height: 900, label: 'MacBook Air 13" (M1)', category: 'Laptop', icon: Laptop },
  'macbook-air-13-m2': { width: 1440, height: 900, label: 'MacBook Air 13" (M2)', category: 'Laptop', icon: Laptop },
  'macbook-air-15-m2': { width: 1440, height: 900, label: 'MacBook Air 15" (M2)', category: 'Laptop', icon: Laptop },
  'macbook-pro-13-m1': { width: 1440, height: 900, label: 'MacBook Pro 13" (M1)', category: 'Laptop', icon: Laptop },
  'macbook-pro-13-m2': { width: 1440, height: 900, label: 'MacBook Pro 13" (M2)', category: 'Laptop', icon: Laptop },
  'macbook-pro-14-m1': {
    width: 1512,
    height: 982,
    label: 'MacBook Pro 14" (M1 Pro)',
    category: 'Laptop',
    icon: Laptop,
  },
  'macbook-pro-14-m2': {
    width: 1512,
    height: 982,
    label: 'MacBook Pro 14" (M2 Pro)',
    category: 'Laptop',
    icon: Laptop,
  },
  'macbook-pro-16-m1': {
    width: 1728,
    height: 1117,
    label: 'MacBook Pro 16" (M1 Pro)',
    category: 'Laptop',
    icon: Laptop,
  },
  'macbook-pro-16-m2': {
    width: 1728,
    height: 1117,
    label: 'MacBook Pro 16" (M2 Pro)',
    category: 'Laptop',
    icon: Laptop,
  },

  // Laptops - Windows
  'surface-laptop-4-13': {
    width: 1536,
    height: 1024,
    label: 'Surface Laptop 4 (13.5")',
    category: 'Laptop',
    icon: Laptop,
  },
  'surface-laptop-4-15': {
    width: 1536,
    height: 1024,
    label: 'Surface Laptop 4 (15")',
    category: 'Laptop',
    icon: Laptop,
  },
  'surface-laptop-5-13': {
    width: 1536,
    height: 1024,
    label: 'Surface Laptop 5 (13.5")',
    category: 'Laptop',
    icon: Laptop,
  },
  'surface-laptop-5-15': {
    width: 1536,
    height: 1024,
    label: 'Surface Laptop 5 (15")',
    category: 'Laptop',
    icon: Laptop,
  },
  'dell-xps-13-9310': { width: 1920, height: 1200, label: 'Dell XPS 13 (9310)', category: 'Laptop', icon: Laptop },
  'dell-xps-13-9320': { width: 1920, height: 1200, label: 'Dell XPS 13 (9320)', category: 'Laptop', icon: Laptop },
  'dell-xps-15-9510': { width: 1920, height: 1200, label: 'Dell XPS 15 (9510)', category: 'Laptop', icon: Laptop },
  'dell-xps-15-9520': { width: 1920, height: 1200, label: 'Dell XPS 15 (9520)', category: 'Laptop', icon: Laptop },
  'dell-xps-17': { width: 2560, height: 1600, label: 'Dell XPS 17', category: 'Laptop', icon: Laptop },
  'thinkpad-x1-carbon': { width: 1920, height: 1080, label: 'ThinkPad X1 Carbon', category: 'Laptop', icon: Laptop },
  'thinkpad-x1-extreme': { width: 1920, height: 1080, label: 'ThinkPad X1 Extreme', category: 'Laptop', icon: Laptop },
  'thinkpad-t14': { width: 1920, height: 1080, label: 'ThinkPad T14', category: 'Laptop', icon: Laptop },
  'thinkpad-t16': { width: 1920, height: 1200, label: 'ThinkPad T16', category: 'Laptop', icon: Laptop },
  'hp-spectre-x360-13': { width: 1920, height: 1080, label: 'HP Spectre x360 13"', category: 'Laptop', icon: Laptop },
  'hp-spectre-x360-16': { width: 1920, height: 1080, label: 'HP Spectre x360 16"', category: 'Laptop', icon: Laptop },
  'hp-elitebook-840': { width: 1920, height: 1080, label: 'HP EliteBook 840', category: 'Laptop', icon: Laptop },
  'asus-zenbook-14': { width: 1920, height: 1080, label: 'ASUS ZenBook 14', category: 'Laptop', icon: Laptop },
  'asus-vivobook-15': { width: 1920, height: 1080, label: 'ASUS VivoBook 15', category: 'Laptop', icon: Laptop },
  'lenovo-yoga-9i': { width: 1920, height: 1080, label: 'Lenovo Yoga 9i', category: 'Laptop', icon: Laptop },
  'razer-blade-15': { width: 1920, height: 1080, label: 'Razer Blade 15', category: 'Laptop', icon: Laptop },

  // Desktop Monitors - Standard Resolutions
  'monitor-fhd-21': { width: 1920, height: 1080, label: '21.5" FHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-fhd-24': { width: 1920, height: 1080, label: '24" FHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-fhd-27': { width: 1920, height: 1080, label: '27" FHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-qhd-24': { width: 2560, height: 1440, label: '24" QHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-qhd-27': { width: 2560, height: 1440, label: '27" QHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-qhd-32': { width: 2560, height: 1440, label: '32" QHD Monitor', category: 'Desktop', icon: Monitor },
  'monitor-4k-24': { width: 3840, height: 2160, label: '24" 4K Monitor', category: 'Desktop', icon: Monitor },
  'monitor-4k-27': { width: 3840, height: 2160, label: '27" 4K Monitor', category: 'Desktop', icon: Monitor },
  'monitor-4k-32': { width: 3840, height: 2160, label: '32" 4K Monitor', category: 'Desktop', icon: Monitor },
  'monitor-5k-27': { width: 5120, height: 2880, label: '27" 5K Monitor', category: 'Desktop', icon: Monitor },

  // Desktop Monitors - Apple
  'imac-21': { width: 1920, height: 1080, label: 'iMac 21.5"', category: 'Desktop', icon: Monitor },
  'imac-24-m1': { width: 2240, height: 1260, label: 'iMac 24" (M1)', category: 'Desktop', icon: Monitor },
  'imac-27-intel': { width: 2560, height: 1440, label: 'iMac 27" (Intel)', category: 'Desktop', icon: Monitor },
  'studio-display-27': {
    width: 2560,
    height: 1440,
    label: 'Apple Studio Display 27"',
    category: 'Desktop',
    icon: Monitor,
  },
  'pro-display-xdr': { width: 3008, height: 1692, label: 'Apple Pro Display XDR', category: 'Desktop', icon: Monitor },

  // Desktop Monitors - Dell
  'dell-s2721ds': { width: 2560, height: 1440, label: 'Dell S2721DS 27"', category: 'Desktop', icon: Monitor },
  'dell-u2720q': { width: 3840, height: 2160, label: 'Dell U2720Q 27" 4K', category: 'Desktop', icon: Monitor },
  'dell-u3223qe': { width: 3840, height: 2160, label: 'Dell U3223QE 32" 4K', category: 'Desktop', icon: Monitor },
  'dell-u4023qw': { width: 5120, height: 2160, label: 'Dell U4023QW 40"', category: 'Desktop', icon: Monitor },

  // Desktop Monitors - LG
  'lg-27gl850': { width: 2560, height: 1440, label: 'LG 27GL850 27"', category: 'Desktop', icon: Monitor },
  'lg-27gn950': { width: 3840, height: 2160, label: 'LG 27GN950 27" 4K', category: 'Desktop', icon: Monitor },
  'lg-34wk95u': { width: 5120, height: 2160, label: 'LG 34WK95U UltraWide', category: 'Desktop', icon: Monitor },
  'lg-38wn95c': { width: 3840, height: 1600, label: 'LG 38WN95C UltraWide', category: 'Desktop', icon: Monitor },
  'lg-49wl95c': { width: 5120, height: 1440, label: 'LG 49WL95C Super UltraWide', category: 'Desktop', icon: Monitor },

  // Desktop Monitors - Samsung
  'samsung-cf791': { width: 3440, height: 1440, label: 'Samsung CF791 34"', category: 'Desktop', icon: Monitor },
  'samsung-crg9': { width: 5120, height: 1440, label: 'Samsung CRG9 49"', category: 'Desktop', icon: Monitor },
  'samsung-g9': { width: 5120, height: 1440, label: 'Samsung Odyssey G9', category: 'Desktop', icon: Monitor },
  'samsung-m7': { width: 3840, height: 2160, label: 'Samsung M7 32" 4K', category: 'Desktop', icon: Monitor },

  // Desktop Monitors - ASUS
  'asus-vg279q': { width: 1920, height: 1080, label: 'ASUS VG279Q 27"', category: 'Desktop', icon: Monitor },
  'asus-vg27aq': { width: 2560, height: 1440, label: 'ASUS VG27AQ 27"', category: 'Desktop', icon: Monitor },
  'asus-pa329c': { width: 3840, height: 2160, label: 'ASUS PA329C 32" 4K', category: 'Desktop', icon: Monitor },
  'asus-rog-swift-pg35vq': {
    width: 3440,
    height: 1440,
    label: 'ASUS ROG Swift PG35VQ',
    category: 'Desktop',
    icon: Monitor,
  },

  // Desktop Monitors - BenQ
  'benq-pd2700u': { width: 3840, height: 2160, label: 'BenQ PD2700U 27" 4K', category: 'Desktop', icon: Monitor },
  'benq-sw321c': { width: 3840, height: 2160, label: 'BenQ SW321C 32" 4K', category: 'Desktop', icon: Monitor },

  // Common Generic Resolutions
  'generic-720p': { width: 1280, height: 720, label: 'Generic 720p', category: 'Generic', icon: Monitor },
  'generic-1080p': { width: 1920, height: 1080, label: 'Generic 1080p', category: 'Generic', icon: Monitor },
  'generic-1440p': { width: 2560, height: 1440, label: 'Generic 1440p', category: 'Generic', icon: Monitor },
  'generic-4k': { width: 3840, height: 2160, label: 'Generic 4K', category: 'Generic', icon: Monitor },
  'generic-8k': { width: 7680, height: 4320, label: 'Generic 8K', category: 'Generic', icon: Monitor },
};
