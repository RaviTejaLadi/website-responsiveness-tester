import type { IDeviceCategories } from '@/types/IDeviceCategories';
import { screenSizes } from './screenSizes';

export const categories: IDeviceCategories = {
  Mobile: {
    color: 'bg-zinc-900',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Mobile'),
  },
  Tablet: {
    color: 'bg-zinc-800',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Tablet'),
  },
  Laptop: {
    color: 'bg-zinc-700',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Laptop'),
  },
  Desktop: {
    color: 'bg-zinc-600',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Desktop'),
  },
  Generic: {
    color: 'bg-zinc-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Generic'),
  },
};
