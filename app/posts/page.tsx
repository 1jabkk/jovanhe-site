import type { Metadata } from 'next';
import RunningDays from '@/components/RunningDays';
import RecentMessages from '@/components/RecentMessages';
import PersonalizePanel from '@/components/PersonalizePanel';
import I18n from '@/components/I18n';
import { getPosts } from '@/lib/notion';

export const metadata: Metadata = {
  title: '随笔',
  description: 'Jovan He 的随笔：技术、生活与思考。',
};

export default async function PostsPage() {
  const posts = await getPosts();
  const featured = posts[0] ?? null;

  return (
    <div className="content" id="content">
      {/* —— 左侧主栏 —— */}
      <div className="content_left">
        {featured && (
          <section className="awesome_article panel">
            <a className="latest_article_image" href={`/posts/${featured.id}`}>
              {featured.cover ? (
                <img src={featured.cover} alt={featured.title} />
              ) : (
                <div className="latest_article_fallback">📝</div>
              )}
            </a>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
              <div className="side-card-title">
                <I18n zh="置顶随笔" en="Pinned post" />
              </div>
              <a href={`/posts/${featured.id}`} style={{ color: 'var(--text-hi)', fontSize: '19px', fontWeight: 600 }}>
                {featured.title}
              </a>
              {featured.summary ? (
                <div className="muted" style={{ fontSize: '14px', lineHeight: 1.7 }}>
                  {featured.summary}
                </div>
              ) : null}
              <div className="muted" style={{ fontSize: '13px' }}>
                {featured.date ?? ''}
              </div>
            </div>
          </section>
        )}

        <section>
          {posts.length === 0 ? (
            <div className="article-empty panel">
              <div className="article-empty-emoji">📝</div>
              <div>
                <I18n
                  zh="还没有随笔。在 Notion 的「随笔」库里写一篇、把状态设为「已发布」，这里就会自动出现。"
                  en="No posts yet. Write one in the Notion “随笔” database, set its status to “已发布”, and it will appear here automatically."
                />
              </div>
            </div>
          ) : (
            <div className="article-list">
              {posts.map((p) => (
                <a key={p.id} href={`/posts/${p.id}`} className="article_item" data-spotlight>
                  <div className="article_cover">
                    {p.cover ? <img src={p.cover} alt="" /> : <span className="article_cover-emoji">📝</span>}
                  </div>
                  <div className="article_body">
                    <div className="article_title">{p.title}</div>
                    {p.summary ? <div className="article_summary">{p.summary}</div> : null}
                    <div className="article_meta">
                      <span>{p.date ?? ''}</span>
                      {p.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* —— 右侧栏 —— */}
      <aside className="content_right">
        <section className="about panel">
          <div className="about_profile-picture_box">
            <img src="/images/avatar.jpg" alt="头像" />
          </div>
          <div className="about_name">Jovan He</div>
          <div className="about_quote">
            <I18n zh="保持创造，无限进步" en="Keep creating, endless progress" />
          </div>
          <div className="about_line" />
          <div className="about_contact">
            <div className="about_contact_title">
              <I18n zh="联系我" en="Contact me" />
            </div>
            <div className="about_contact_box">
              <a className="about_contact_item" href="mailto:399104054@qq.com">
                📧 <I18n zh="邮箱" en="Email" />
              </a>
              <a className="about_contact_item" href="https://github.com/1jabkk">
                🐙 GitHub
              </a>
            </div>
          </div>
        </section>

        <PersonalizePanel />

        <section className="side-card panel">
          <div className="side-card-title">
            <I18n zh="最近留言" en="Recent messages" />
          </div>
          <RecentMessages />
          <div style={{ textAlign: 'center' }}>
            <a className="btn btn-ghost btn-sm" href="/guestbook">
              <I18n zh="去留言板 →" en="Go to guestbook →" />
            </a>
          </div>
        </section>

        <section className="side-card panel">
          <div className="side-card-title">
            <I18n zh="网站状态" en="Site status" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span className="muted">
              <I18n zh="状态" en="Status" />
            </span>
            <span style={{ color: '#8fe3b0' }}>
              ● <I18n zh="运行中" en="Running" />
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span className="muted">
              <I18n zh="网站已经运行了" en="Site has been running for" />
            </span>
            <span style={{ color: 'var(--text-hi)' }}>
              <RunningDays /> <I18n zh="天" en="days" />
            </span>
          </div>
        </section>
      </aside>
    </div>
  );
}
