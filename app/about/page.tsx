import type { Metadata } from 'next';
import AboutCards from '@/components/AboutCards';
import I18n from '@/components/I18n';
import { getSiteStats, getMoments } from '@/lib/notion';

export const metadata: Metadata = {
  title: '关于',
  description: '关于 Jovan He 和他的个人网站：个人档案、运行统计与本站信息。',
};

export default async function AboutPage() {
  const [stats, moments] = await Promise.all([getSiteStats(), getMoments()]);

  return (
    <div className="page-shell about-page">
      <header className="about-head">
        <p className="about-head-eyebrow">About</p>
        <h1 className="about-head-title">
          <I18n zh="关于" en="About" />
        </h1>
      </header>

      <AboutCards stats={stats} momentCount={moments.length} />
    </div>
  );
}
