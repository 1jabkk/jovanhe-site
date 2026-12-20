import type { Metadata } from 'next';
import { getMoments } from '@/lib/notion';
import MomentThread from '@/components/MomentThread';
import I18n from '@/components/I18n';

export const metadata: Metadata = {
  title: '动态',
  description: 'Jovan He 的动态：随想、碎片与近况。',
};

export default async function MomentsPage() {
  const moments = await getMoments();

  return (
    <div className="page-shell moments-shell">
      <div className="section-bar">
        <h2>
          <I18n zh="动态" en="Moments" />
        </h2>
      </div>

      <div className="moments-tip">
        <I18n zh="在 Notion 里写一条动态，网站会自动更新。" en="Write a moment in Notion and it updates here automatically." />
      </div>

      <div className="panel moments-panel">
        {moments.length === 0 ? (
          <div className="moments-empty">
            <I18n zh="还没有动态，去 Notion 写一条吧。" en="No moments yet — write one in Notion." />
          </div>
        ) : (
          <div className="moments-feed">
            {moments.map((moment) => (
              <MomentThread key={moment.id} moment={moment} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
