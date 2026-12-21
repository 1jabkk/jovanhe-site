export const SITE_START = '2026-12-21';

/** 网站已运行天数（含建站当天，按北京时间计算）。 */
export function getRunningDays(now: number = Date.now()): number {
  const start = new Date(`${SITE_START}T00:00:00+08:00`).getTime();
  return Math.max(1, Math.floor((now - start) / 86_400_000) + 1);
}
