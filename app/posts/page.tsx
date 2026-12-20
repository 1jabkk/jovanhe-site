import type { Metadata } from 'next';
import RunningDays from '@/components/RunningDays';
import RecentMessages from '@/components/RecentMessages';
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
              <div className="side-card-title">置顶随笔</div>
              <a href={`/posts/${featured.id}`} style={{ color: '#fff', fontSize: '19px', fontWeight: 600 }}>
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
              <div>还没有随笔。在 Notion 的「随笔」库里写一篇、把状态设为「已发布」，这里就会自动出现。</div>
            </div>
          ) : (
            <div className="article-list">
              {posts.map((p) => (
                <a key={p.id} href={`/posts/${p.id}`} className="article_item">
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
          <div className="about_quote">保持创造，无限进步</div>
          <div className="about_line" />
          <div className="about_contact">
            <div className="about_contact_title">联系我</div>
            <div className="about_contact_box">
              <a className="about_contact_item" href="mailto:399104054@qq.com">
                📧 邮箱
              </a>
              <a className="about_contact_item" href="https://github.com/1jabkk">
                🐙 GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="side-card panel">
          <div className="side-card-title">最近留言</div>
          <RecentMessages />
          <div style={{ textAlign: 'center' }}>
            <a className="btn btn-ghost btn-sm" href="/guestbook">
              去留言板 →
            </a>
          </div>
        </section>

        <section className="side-card panel">
          <div className="side-card-title">网站状态</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span className="muted">状态</span>
            <span style={{ color: '#8fe3b0' }}>● 运行中</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span className="muted">网站已经运行了</span>
            <span style={{ color: '#fff' }}>
              <RunningDays /> 天
            </span>
          </div>
        </section>
      </aside>
    </div>
  );
}
