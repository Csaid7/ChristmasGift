import { Colors } from '@/constants/theme';

describe('theme colors', () => {
  it('defines the same color names in light and dark mode', () => {
    expect(Object.keys(Colors.dark).sort()).toEqual(Object.keys(Colors.light).sort());
  });
});
