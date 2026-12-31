import type { IDeviceCategories } from '@/types/IDeviceCategories';
import { screenSizes } from './screenSizes';

export const categories: IDeviceCategories = {
  Mobile: {
    color: 'bg-violet-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Mobile'),
  },
  Tablet: {
    color: 'bg-sky-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Tablet'),
  },
  Laptop: {
    color: 'bg-emerald-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Laptop'),
  },
  Desktop: {
    color: 'bg-orange-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Desktop'),
  },
  Generic: {
    color: 'bg-rose-500',
    devices: Object.entries(screenSizes).filter(([, device]) => device.category === 'Generic'),
  },
};
