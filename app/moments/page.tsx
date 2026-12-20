import type { Metadata } from 'next';
import { getMoments } from '@/lib/notion';
import RelativeTime from '@/components/RelativeTime';
import MomentComments from '@/components/MomentComments';

export const metadata: Metadata = {
  title: '动态',
  description: 'Jovan He 的动态：生活片段、随想与照片。',
};

export default async function MomentsPage() {
  const moments = await getMoments();

  return (
    <div className="page-shell moments-shell">
      <div className="section-bar">
        <h2>动态</h2>
      </div>

      <div className="moments-tip">📷 在 Notion 里写一条动态，网站会自动更新。</div>

      {moments.length === 0 ? (
        <div className="panel moments-empty">还没有动态，去 Notion 写一条吧。</div>
      ) : (
        <div className="moments-feed">
          {moments.map((moment) => (
            <article key={moment.id} className="panel moment-item">
              <div className="moment-head">
                <img
                  className="moment-avatar"
                  src="/images/avatar.jpg"
                  alt="Jovan He"
                />
                <div className="moment-meta">
                  <span className="moment-name">Jovan He</span>
                  {moment.date ? (
                    <span className="moment-time">
                      <RelativeTime iso={moment.date} />
                    </span>
                  ) : null}
                </div>
              </div>

              {moment.content ? <p className="moment-text">{moment.content}</p> : null}

              <MomentComments momentId={moment.id} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
