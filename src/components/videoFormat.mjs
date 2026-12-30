// YouTube treats a vertical video as a Short only up to 3 minutes (since
// 2024-10-15). Longer vertical uploads are ordinary videos, so they still play
// in a 9:16 frame but must not carry the "Short" label.
export const SHORTS_MAX_SECONDS = 180;

// duration is in seconds; when it is not known yet, trust the orientation.
export const isShort = (orientation, duration) =>
  orientation === 'portrait' && !(duration > SHORTS_MAX_SECONDS);
