const demoMessages = [
  { id: 1, name: '访客甲', content: '网站很好看！期待更多文章。', time: '2026-12-19 21:00' },
  { id: 2, name: '路人乙', content: '二次元风格太棒了 🎉', time: '2026-12-19 21:30' },
];

export default function GuestbookPage() {
  return (
    <div className="page-shell" style={{ maxWidth: '720px' }}>
      <div className="section-bar">
        <h2>留言板</h2>
      </div>
      <div className="msg-form">
        <input placeholder="你的昵称（可选）" />
        <textarea placeholder="写下你的留言…（纯文本，暂不支持链接）" />
        <button className="msg-submit" type="button">
          发送留言
        </button>
      </div>

      {demoMessages.map((m) => (
        <div key={m.id} className="message-item">
          <div className="message-head">
            <span className="message-name">{m.name}</span>
            <span className="message-time">{m.time}</span>
          </div>
          <div className="message-text">{m.content}</div>
        </div>
      ))}
    </div>
  );
}
