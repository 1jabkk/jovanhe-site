import { describe, it, expect } from 'vitest';
import { getRunningDays, SITE_START } from '../site';

describe('getRunningDays（运行天数）', () => {
  const start = new Date(`${SITE_START}T00:00:00+08:00`).getTime();

  it('建站当天 = 1 天', () => {
    expect(getRunningDays(start)).toBe(1);
  });

  it('建站次日 = 2 天', () => {
    expect(getRunningDays(start + 86_400_000)).toBe(2);
  });

  it('早于建站时间也保底 1 天', () => {
    expect(getRunningDays(start - 86_400_000)).toBe(1);
  });
});
