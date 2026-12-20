import RunningDays from '@/components/RunningDays';

export default function FooterInner() {
  return (
    <div className="footer-inner">
      <p className="footer-status">
        <span className="footer-status-dot" aria-hidden="true" />
        网站状态：运行中 · 已经运行了 <RunningDays /> 天
      </p>
      <div>最后，欢迎你来访问我的网站，我会持续在网站上分享我的生活和学习经验。</div>
      <div>
        联系我：
        <a href="mailto:399104054@qq.com">399104054@qq.com</a> · GitHub{' '}
        <a href="https://github.com/1jabkk">@1jabkk</a>
      </div>
      <div style={{ marginTop: '8px', fontSize: '12px', opacity: 0.85 }}>
        © 2026 Jovan He · 用 Notion 书写，Cloudflare Pages 托管 · 图片素材均已注明来源
      </div>
    </div>
  );
}
