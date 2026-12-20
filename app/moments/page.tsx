const demoMoments = [
  { id: '1', content: '今天把域名 jovanhe.com 绑定好了，开心 ✨', date: '2026-12-19 20:30' },
  { id: '2', content: '在纠结网站的配色，粉色还是蓝色？最后还是都想要。', date: '2026-12-19 18:00' },
  { id: '3', content: 'Notion 真是个好东西，写作体验一流。', date: '2026-12-18 22:15' },
  { id: '4', content: '立个 flag：每周至少写一篇技术文章。', date: '2026-12-17 09:00' },
];

export default function MomentsPage() {
  return (
    <div className="page-shell" style={{ maxWidth: '760px' }}>
      <div className="section-bar">
        <h2>我的小窝</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {demoMoments.map((m) => (
          <div key={m.id} className="panel" style={{ padding: '16px 20px' }}>
            <div className="message-head">
              <span className="message-name">Jovan</span>
              <span className="message-time">{m.date}</span>
            </div>
            <div className="message-text" style={{ marginTop: '8px' }}>
              {m.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
