import type { Metadata } from 'next';
import Guestbook from '@/components/Guestbook';

export const metadata: Metadata = {
  title: '留言板',
  description: '给 Jovan He 留言。',
};

export default function GuestbookPage() {
  return (
    <div className="page-shell" style={{ maxWidth: '720px' }}>
      <div className="section-bar">
        <h2>留言板</h2>
      </div>
      <Guestbook />
    </div>
  );
}
