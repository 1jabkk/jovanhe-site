import type { Metadata } from 'next';
import RunningDays from '@/components/RunningDays';

export const metadata: Metadata = {
  title: '文章',
  description: 'Jovan He 的文章列表：技术、生活与思考。',
};

const demoPosts = [
  {
    id: '1',
    title: '我的第一篇博客：为什么用 Notion 建站',
    summary: '为什么选择 Notion 当内容源，以及这套站是怎么跑起来的。',
    date: '2026-12-19',
    tags: ['技术', '思考'],
    emoji: '📝',
  },
  {
    id: '2',
    title: '生活随笔：周末的咖啡馆',
    summary: '周末在咖啡馆发呆，随手记下的一点生活片段。',
    date: '2026-12-18',
    tags: ['生活'],
    emoji: '☕',
  },
  {
    id: '3',
    title: '前端性能优化小记',
    summary: '从图片懒加载到字体优化，几个立竿见影的小技巧。',
    date: '2026-12-17',
    tags: ['技术'],
    emoji: '⚡',
  },
];

const demoMessages = [
  { id: 1, name: '访客甲', content: '网站很好看！期待更多文章。', time: '12-19' },
  { id: 2, name: '路人乙', content: '二次元风格太棒了 🎉', time: '12-19' },
];

export default function PostsPage() {
  return (
    <div className="content" id="content">
      {/* —— 左侧主栏 —— */}
      <div className="content_left">
        <section className="awesome_article panel">
          <a className="latest_article_image" href="/posts">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(181,140,255,0.4), transparent 60%), linear-gradient(135deg, #232047, #1a1a30)',
              }}
            >
              📝
            </div>
          </a>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px' }}>
            <div className="side-card-title">置顶文章</div>
            {demoPosts.map((p) => (
              <a key={p.id} href={`/posts/${p.id}`} style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
                <div style={{ color: '#fff', fontSize: '15px', fontWeight: 600 }}>{p.title}</div>
                <div className="muted" style={{ fontSize: '13px' }}>
                  {p.date}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section>
          <div className="article-list">
            {demoPosts.map((p) => (
              <a key={p.id} href={`/posts/${p.id}`} className="article_item">
                <div className="article_cover">{p.emoji}</div>
                <div className="article_body">
                  <div className="article_title">{p.title}</div>
                  <div className="article_summary">{p.summary}</div>
                  <div className="article_meta">
                    <span>{p.date}</span>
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
          {demoMessages.map((m) => (
            <div key={m.id} className="message-item">
              <div className="message-head">
                <span className="message-name">{m.name}</span>
                <span className="message-time">{m.time}</span>
              </div>
              <div className="message-text">{m.content}</div>
            </div>
          ))}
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
