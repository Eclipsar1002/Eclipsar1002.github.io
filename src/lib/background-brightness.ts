export const MIN_BRIGHTNESS = 0.1;
export const MAX_BRIGHTNESS = 1;
export const LIGHT_THRESHOLD = 0.6;
export const DARK_PRESET = 0.3;

export function brightnessTheme(brightness: number) {
  return brightness >= LIGHT_THRESHOLD ? 'light' : 'dark';
}
