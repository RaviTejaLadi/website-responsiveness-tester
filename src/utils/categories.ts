import type { IDeviceCategories } from "@/types/IDeviceCategories";
import { screenSizes } from "./screenSizes";

export const categories: IDeviceCategories = {
    Mobile: {
      color: 'bg-green-500',
      devices: Object.entries(screenSizes).filter(([_, device]) => device.category === 'Mobile'),
    },
    Tablet: {
      color: 'bg-blue-500',
      devices: Object.entries(screenSizes).filter(([_, device]) => device.category === 'Tablet'),
    },
    Laptop: {
      color: 'bg-purple-500',
      devices: Object.entries(screenSizes).filter(([_, device]) => device.category === 'Laptop'),
    },
    Desktop: {
      color: 'bg-orange-500',
      devices: Object.entries(screenSizes).filter(([_, device]) => device.category === 'Desktop'),
    },
    Generic: {
      color: 'bg-gray-500', // Added gray color for Generic category
      devices: Object.entries(screenSizes).filter(([_, device]) => device.category === 'Generic'),
    },
  };