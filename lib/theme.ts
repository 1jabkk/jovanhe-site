// 主题主色的单一来源：明暗模式决定明度，用户只挑「色相」和「饱和度」。
//
// 重要约束：本函数必须自包含 —— 不引用任何外部常量 / 函数，也不使用
// 模板字符串（反引号），因为 `app/layout.tsx` 会用 `computeVars.toString()`
// 把它的源码内联进防闪烁脚本。toString() 只包含函数体本身，外部引用会丢，
// 反引号会和外层模板字符串冲突。所以这里刻意写成 var + 字符串拼接的保守写法，
// 保证编译前后源码形态稳定。
export function computeVars(hue: number, sat: number, mode: 'dark' | 'light') {
  var h = ((hue % 360) + 360) % 360;
  var h2 = (h + 40) % 360;
  var h3 = (h + 30) % 360;
  var s = Math.min(100, Math.max(0, sat));
  var pct = s + '%';
  // [accent, accent-2, grad 起点, grad 终点, pink] 的明度
  var L = mode === 'light'
    ? ['62%', '50%', '58%', '46%', '58%']
    : ['78%', '84%', '72%', '73%', '80%'];
  var o: Record<string, string> = {};
  o['--accent'] = 'hsl(' + h + ' ' + pct + ' ' + L[0] + ')';
  o['--accent-2'] = 'hsl(' + h2 + ' ' + pct + ' ' + L[1] + ')';
  o['--grad'] = 'linear-gradient(135deg, hsl(' + h + ' ' + pct + ' ' + L[2] + '), hsl(' + h2 + ' ' + pct + ' ' + L[3] + '))';
  o['--grad-soft'] = 'linear-gradient(135deg, hsl(' + h + ' ' + pct + ' ' + L[2] + ' / 0.9), hsl(' + h2 + ' ' + pct + ' ' + L[3] + ' / 0.9))';
  o['--pink'] = 'hsl(' + h3 + ' ' + pct + ' ' + L[4] + ')';
  return o;
}
