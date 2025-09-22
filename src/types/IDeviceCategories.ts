import type { ScreenSize } from './IScreenSizes';

export interface IDeviceCategory {
  color: string;
  devices: [string, ScreenSize][];
}

export interface IDeviceCategories {
  Mobile: IDeviceCategory;
  Tablet: IDeviceCategory;
  Laptop: IDeviceCategory;
  Desktop: IDeviceCategory;
  Generic: IDeviceCategory;
}
