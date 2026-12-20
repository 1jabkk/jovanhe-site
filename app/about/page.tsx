import type { Metadata } from 'next';
import AboutCards from '@/components/AboutCards';
import { getSiteStats } from '@/lib/notion';

export const metadata: Metadata = {
  title: '关于',
  description: '关于 Jovan He 和他的个人网站：个人档案、运行统计、关于本站与关于我。',
};

export default async function AboutPage() {
  const stats = await getSiteStats();

  return (
    <div className="page-shell about-page">
      <header className="about-head">
        <p className="about-head-eyebrow">About</p>
        <h1 className="about-head-title">关于</h1>
        <p className="about-head-sub">一点个人档案，几件关于本站的小事。</p>
      </header>

      <AboutCards stats={stats} />
    </div>
  );
}
