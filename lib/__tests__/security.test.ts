import { describe, expect, it } from 'vitest';
import { safeHref } from '../notion';
import { canSubmit, markSubmit, SUBMIT_COOLDOWN_MS } from '../submitCooldown';

function fakeStorage(): Storage {
  const map = new Map<string, string>();
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => void map.set(k, v),
    removeItem: (k) => void map.delete(k),
    clear: () => map.clear(),
    key: (i) => Array.from(map.keys())[i] ?? null,
    get length() {
      return map.size;
    },
  } as Storage;
}

describe('safeHref 外链协议白名单', () => {
  it('放行 http/https/mailto', () => {
    expect(safeHref('https://example.com')).toBe('https://example.com');
    expect(safeHref('http://example.com')).toBe('http://example.com');
    expect(safeHref('mailto:a@b.com')).toBe('mailto:a@b.com');
  });

  it('拦截危险协议', () => {
    expect(safeHref('javascript:alert(1)')).toBeNull();
    expect(safeHref('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(safeHref('vbscript:x')).toBeNull();
  });

  it('拦截相对路径与空串', () => {
    expect(safeHref('/posts/1')).toBeNull();
    expect(safeHref('')).toBeNull();
    expect(safeHref('   ')).toBeNull();
  });
});

describe('submitCooldown 提交冷却', () => {
  it('无记录时可提交', () => {
    expect(canSubmit(1_000_000, fakeStorage())).toBe(true);
  });

  it('冷却期内拒绝', () => {
    const s = fakeStorage();
    const t = 1_000_000;
    markSubmit(t, s);
    expect(canSubmit(t + SUBMIT_COOLDOWN_MS - 1, s)).toBe(false);
  });

  it('冷却期后可提交', () => {
    const s = fakeStorage();
    const t = 1_000_000;
    markSubmit(t, s);
    expect(canSubmit(t + SUBMIT_COOLDOWN_MS, s)).toBe(true);
  });

  it('无 localStorage 时放行且不抛错', () => {
    expect(canSubmit(1_000_000)).toBe(true);
    expect(() => markSubmit(1_000_000)).not.toThrow();
  });
});
