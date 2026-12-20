import type { Metadata } from 'next';
import AboutCards from '@/components/AboutCards';
import I18n from '@/components/I18n';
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
        <h1 className="about-head-title">
          <I18n zh="关于" en="About" />
        </h1>
        <p className="about-head-sub">
          <I18n zh="一点个人档案，几件关于本站的小事。" en="A little profile, and a few notes about this site." />
        </p>
      </header>

      <AboutCards stats={stats} />
    </div>
  );
}
