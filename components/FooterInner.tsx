import RunningDays from '@/components/RunningDays';
import I18n from '@/components/I18n';

export default function FooterInner() {
  return (
    <div className="footer-inner">
      <p className="footer-status">
        <span className="footer-status-dot" aria-hidden="true" />
        <I18n zh="网站状态：运行中 · 已经运行了 " en="Status: Running · " />
        <RunningDays />
        <I18n zh=" 天" en=" days" />
      </p>
      <div>
        <I18n
          zh="最后，欢迎你来访问我的网站，我会持续在网站上分享我的生活和学习经验。"
          en="Finally, welcome to my site — I'll keep sharing my life and learning here."
        />
      </div>
      <div>
        <I18n zh="联系我：" en="Contact me: " />
        <a href="mailto:399104054@qq.com">399104054@qq.com</a> · GitHub{' '}
        <a href="https://github.com/1jabkk">@1jabkk</a> ·{' '}
        <a href="/guestbook">
          <I18n zh="留言板" en="Guestbook" />
        </a>
      </div>
      <div style={{ marginTop: '8px', fontSize: '12px', opacity: 0.85 }}>
        <I18n
          zh="© 2026 Jovan He · 用 Notion 书写，Cloudflare Pages 托管 · 图片素材均已注明来源"
          en="© 2026 Jovan He · Written in Notion, hosted on Cloudflare Pages · Image credits noted"
        />
      </div>
    </div>
  );
}
