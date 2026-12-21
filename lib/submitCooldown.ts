// 前端提交冷却：挡手动连点/脚本刷屏（蜜罐挡机器人，冷却挡连点）。轻量，对正常用户无感。
const KEY = 'last-submit-ts';
export const SUBMIT_COOLDOWN_MS = 10_000;

function getStorage(storage?: Storage): Storage | null {
  if (storage) return storage;
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function canSubmit(now: number = Date.now(), storage?: Storage): boolean {
  const s = getStorage(storage);
  if (!s) return true;
  try {
    const last = Number(s.getItem(KEY) || 0) || 0;
    return now - last >= SUBMIT_COOLDOWN_MS;
  } catch {
    return true;
  }
}

export function markSubmit(now: number = Date.now(), storage?: Storage): void {
  const s = getStorage(storage);
  if (!s) return;
  try {
    s.setItem(KEY, String(now));
  } catch {
    // 忽略（隐私模式等 localStorage 不可写场景）
  }
}
