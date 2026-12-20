const demoPost = {
  title: '我的第一篇博客：为什么用 Notion 建站',
  date: '2026-12-19',
  tags: ['技术', '思考'],
  html: `
    <p>这是一篇示例文章，用来展示<strong>正文排版</strong>效果。等排版确认后，这里会替换成你在 Notion 里写的真实内容。</p>
    <h2>为什么要用 Notion</h2>
    <p>因为写作体验好，且内容与网站解耦——在 Notion 里写完，网站自动更新。</p>
    <h2>代码块效果</h2>
    <pre><code>const hello = () =&gt; console.log('Hello, Jovan!');</code></pre>
    <blockquote>引用块的效果：设计不仅仅是它看起来怎样，还在于它如何工作。</blockquote>
    <h3>列表效果</h3>
    <ul>
      <li>第一点</li>
      <li>第二点</li>
      <li>第三点</li>
    </ul>
  `,
};

export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }];
}

export default function PostPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="container">
      <article className="prose">
        <h1>{demoPost.title}</h1>
        <div style={{ color: 'var(--text-faint)', fontSize: '0.88rem', marginBottom: '14px' }}>
          {demoPost.date}
        </div>
        <div>
          {demoPost.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div dangerouslySetInnerHTML={{ __html: demoPost.html }} />
      </article>
    </div>
  );
}
