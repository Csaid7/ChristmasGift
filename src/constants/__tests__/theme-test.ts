import { Colors } from '../theme';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe('text colors', () => {
  it.each([
    ['charcoal', 'cream'],
    ['charcoal', 'pink'],
    ['forest', 'cream'],
    ['forest', 'paper'],
    ['forest', 'pistachio'],
    ['muted', 'cream'],
    ['muted', 'paper'],
    ['muted', 'pistachio'],
    ['cream', 'forest'],
  ] as const)('%s on %s meets the 4.5:1 minimum', (text, background) => {
    expect(contrast(Colors[text], Colors[background])).toBeGreaterThanOrEqual(4.5);
  });
});
