import type { DeviceCategory } from '@/types/IScreenSizes';
import type { FrameStyle, Orientation } from '@/types/studio';

export interface FrameChromeMetrics {
  padTop: number;
  padRight: number;
  padBottom: number;
  padLeft: number;
  extraBottom: number;
  headerHeight: number;
}

export const getFrameChromeMetrics = (
  frameStyle: FrameStyle,
  category: DeviceCategory,
  orientation: Orientation
): FrameChromeMetrics => {
  if (frameStyle === 'minimal') {
    return { padTop: 0, padRight: 0, padBottom: 0, padLeft: 0, extraBottom: 0, headerHeight: 0 };
  }
  if (frameStyle === 'browser') {
    return { padTop: 0, padRight: 0, padBottom: 0, padLeft: 0, extraBottom: 0, headerHeight: 40 };
  }

  // Hardware bezel style
  if (category === 'Mobile') {
    const isPortrait = orientation === 'portrait';
    return {
      padTop: isPortrait ? 12 : 12,
      padRight: isPortrait ? 12 : 16,
      padBottom: isPortrait ? 12 : 12,
      padLeft: isPortrait ? 12 : 16,
      // Realistic status bar + Dynamic Island sits ABOVE the iframe in portrait so content is never obscured.
      extraBottom: isPortrait ? 18 : 0,
      headerHeight: isPortrait ? 38 : 0,
    };
  }
  if (category === 'Tablet') {
    return { padTop: 18, padRight: 18, padBottom: 18, padLeft: 18, extraBottom: 0, headerHeight: 0 };
  }
  if (category === 'Laptop') {
    // Lid sits centered inside the base lip width so the silhouette never overflows container bounds.
    return { padTop: 22, padRight: 36, padBottom: 10, padLeft: 36, extraBottom: 18, headerHeight: 0 };
  }
  // Desktop / Generic monitor
  return { padTop: 14, padRight: 14, padBottom: 18, padLeft: 14, extraBottom: 44, headerHeight: 0 };
};

export const getTotalOuterSize = (
  viewportWidth: number,
  viewportHeight: number,
  frameStyle: FrameStyle,
  category: DeviceCategory,
  orientation: Orientation
) => {
  const m = getFrameChromeMetrics(frameStyle, category, orientation);
  return {
    width: viewportWidth + m.padLeft + m.padRight,
    height: viewportHeight + m.padTop + m.padBottom + m.headerHeight + m.extraBottom,
    metrics: m,
  };
};
