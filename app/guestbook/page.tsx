import type { Metadata } from 'next';
import Guestbook from '@/components/Guestbook';
import I18n from '@/components/I18n';

export const metadata: Metadata = {
  title: '留言板',
  description: '给 Jovan He 留言。',
};

export default function GuestbookPage() {
  return (
    <div className="page-shell" style={{ maxWidth: '720px' }}>
      <div className="section-bar">
        <h2>
          <I18n zh="留言板" en="Guestbook" />
        </h2>
      </div>
      <div className="panel guestbook-panel">
        <Guestbook />
      </div>
    </div>
  );
}
