import { describe, it, expect } from 'vitest';
import { computeVars } from '../theme';

describe('computeVars（主题色单一来源）', () => {
  it('深色主题：默认色相 232 饱和度 100', () => {
    const v = computeVars(232, 100, 'dark');
    expect(v['--accent']).toBe('hsl(232 100% 78%)');
    expect(v['--accent-2']).toBe('hsl(272 100% 84%)');
    expect(v['--pink']).toBe('hsl(262 100% 80%)');
  });

  it('浅色主题明度更低', () => {
    const v = computeVars(232, 100, 'light');
    expect(v['--accent']).toBe('hsl(232 100% 62%)');
    expect(v['--accent-2']).toBe('hsl(272 100% 50%)');
  });

  it('色相归一化：-128 → 232，360 → 0', () => {
    expect(computeVars(-128, 100, 'dark')['--accent']).toBe('hsl(232 100% 78%)');
    expect(computeVars(360, 100, 'dark')['--accent']).toBe('hsl(0 100% 78%)');
  });

  it('饱和度 clamp：150 → 100，-20 → 0', () => {
    expect(computeVars(232, 150, 'dark')['--accent']).toBe('hsl(232 100% 78%)');
    expect(computeVars(232, -20, 'dark')['--accent']).toBe('hsl(232 0% 78%)');
  });
});
