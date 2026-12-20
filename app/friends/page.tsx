import type { Metadata } from 'next';
import { friends } from '@/lib/friends';
import SiteInfoCard from '@/components/SiteInfoCard';
import I18n from '@/components/I18n';

export const metadata: Metadata = {
  title: '友链',
  description: 'Jovan He 的朋友们：我常逛、也喜欢的网站，欢迎交换友链。',
};

export default function FriendsPage() {
  return (
    <div className="page-shell friends-page">
      <header className="page-head">
        <p className="page-head-eyebrow">Friends</p>
        <h1 className="page-head-title">
          <I18n zh="友链" en="Friends" />
        </h1>
        <p className="page-head-sub">
          <I18n zh="这里放我常逛的、也喜欢的朋友们。欢迎来交换友链。" en="Sites I visit and like — let's exchange links." />
        </p>
      </header>

      <SiteInfoCard />

      {friends.length === 0 ? (
        <div className="panel friends-empty">
          <div className="friends-empty-icon" aria-hidden="true">
            🔗
          </div>
          <p className="friends-empty-title">
            <I18n zh="还没有友链" en="No friends yet" />
          </p>
          <p className="muted">
            <I18n zh="等交换到第一个朋友，就会出现在这里。下面可以申请。" en="Once I exchange the first link, it will show up here. You can apply below." />
          </p>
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
        <h2>
          <I18n zh="申请友链" en="Apply for a link" />
        </h2>
        <p className="friends-apply-desc">
          <I18n
            zh="先在你的网站加上本站（jovanhe.com），再通过下面任一方式告诉我这三样："
            en="First add this site (jovanhe.com) to your site, then tell me these three things via either channel below:"
          />
        </p>
        <ul className="friends-apply-list">
          <li>
            <I18n zh="网站名称与网址" en="Site name & URL" />
          </li>
          <li>
            <I18n zh="头像图片地址" en="Avatar image URL" />
          </li>
          <li>
            <I18n zh="一句话简介" en="A one-line description" />
          </li>
        </ul>
        <div className="friends-apply-actions">
          <a className="btn" href="mailto:399104054@qq.com">
            <I18n zh="发邮件申请" en="Email me" />
          </a>
          <a className="btn btn-ghost" href="/guestbook">
            <I18n zh="去留言板" en="Go to guestbook" />
          </a>
        </div>
      </section>
    </div>
  );
}
