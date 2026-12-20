const demoPosts = [
  {
    id: '1',
    title: '我的第一篇博客：为什么用 Notion 建站',
    date: '2026-12-19',
    tags: ['技术', '思考'],
    emoji: '📝',
  },
  {
    id: '2',
    title: '生活随笔：周末的咖啡馆',
    date: '2026-12-18',
    tags: ['生活'],
    emoji: '☕',
  },
  {
    id: '3',
    title: '前端性能优化小记',
    date: '2026-12-17',
    tags: ['技术'],
    emoji: '⚡',
  },
];

export default function PostsPage() {
  return (
    <div className="page-shell">
      <div className="section-bar">
        <h2>文章</h2>
      </div>
      <div className="article-grid">
        {demoPosts.map((p) => (
          <a key={p.id} href={`/posts/${p.id}`} className="article_item">
            <div className="article_image">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  background:
                    'radial-gradient(circle at 30% 30%, rgba(143,157,255,0.35), transparent 60%), linear-gradient(135deg, #232047, #1a1a30)',
                }}
              >
                {p.emoji}
              </div>
            </div>
            <div className="article_title">{p.title}</div>
            <div className="article_meta">{p.date}</div>
            <div className="article_category">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
