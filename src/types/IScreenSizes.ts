import { type LucideIcon } from 'lucide-react';

// Define possible categories as union type
export type DeviceCategory = 'Mobile' | 'Tablet' | 'Desktop' | 'Laptop' | 'Generic';

export interface ScreenSize {
  width: number;
  height: number;
  label: string;
  category: DeviceCategory;
  icon: LucideIcon;
  dpr?: number;
  brand?: string;
}

export interface IScreenSizes {
  [key: string]: ScreenSize;
}
