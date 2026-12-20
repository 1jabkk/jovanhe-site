const demoProjects = [
  {
    id: '1',
    name: 'Jovan He 博客',
    desc: '这个网站本身：Notion 数据源 + Cloudflare Pages 托管，二次元蓝紫主题。',
    stack: ['Next.js', 'Notion', 'Cloudflare'],
    emoji: '🚀',
  },
  {
    id: '2',
    name: '示例项目 A',
    desc: '一个用于演示排版效果的占位项目，之后替换成你的真实作品。',
    stack: ['TypeScript', 'React'],
    emoji: '💻',
  },
  {
    id: '3',
    name: '示例项目 B',
    desc: '另一个占位项目描述，展示卡片与标签的排列方式。',
    stack: ['Python', 'FastAPI'],
    emoji: '🐍',
  },
];

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="section-bar">
        <h2>作品集</h2>
      </div>
      <div className="article-grid">
        {demoProjects.map((p) => (
          <a key={p.id} href="#" className="article_item">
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
                    'radial-gradient(circle at 30% 30%, rgba(181,140,255,0.35), transparent 60%), linear-gradient(135deg, #232047, #1a1a30)',
                }}
              >
                {p.emoji}
              </div>
            </div>
            <div className="article_title">{p.name}</div>
            <div className="article_meta">{p.desc}</div>
            <div className="article_category">
              {p.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
