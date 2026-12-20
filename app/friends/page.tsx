import type { Metadata } from 'next';
import { friends } from '@/lib/friends';
import SiteInfoCard from '@/components/SiteInfoCard';

export const metadata: Metadata = {
  title: '友链',
  description: 'Jovan He 的朋友们：我常逛、也喜欢的网站，欢迎交换友链。',
};

export default function FriendsPage() {
  return (
    <div className="page-shell friends-page">
      <header className="page-head">
        <p className="page-head-eyebrow">Friends</p>
        <h1 className="page-head-title">友链</h1>
        <p className="page-head-sub">这里放我常逛的、也喜欢的朋友们。欢迎来交换友链。</p>
      </header>

      <SiteInfoCard />

      {friends.length === 0 ? (
        <div className="panel friends-empty">
          <div className="friends-empty-icon" aria-hidden="true">
            🔗
          </div>
          <p className="friends-empty-title">还没有友链</p>
          <p className="muted">等交换到第一个朋友，就会出现在这里。下面可以申请。</p>
        </div>
      ) : (
        <div className="friends-grid">
          {friends.map((f) => (
            <a
              key={f.url}
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="friend-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="friend-avatar" src={f.avatar} alt={f.name} loading="lazy" />
              <div className="friend-body">
                <div className="friend-name">{f.name}</div>
                <div className="friend-desc">{f.description}</div>
              </div>
            </a>
          ))}
        </div>
      )}

      <section className="panel friends-apply">
        <h2>申请友链</h2>
        <p className="friends-apply-desc">
          先在你的网站加上本站（jovanhe.com），再通过下面任一方式告诉我这三样：
        </p>
        <ul className="friends-apply-list">
          <li>网站名称与网址</li>
          <li>头像图片地址</li>
          <li>一句话简介</li>
        </ul>
        <div className="friends-apply-actions">
          <a className="btn" href="mailto:399104054@qq.com">
            发邮件申请
          </a>
          <a className="btn btn-ghost" href="/guestbook">
            去留言板
          </a>
        </div>
      </section>
    </div>
  );
}
