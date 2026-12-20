import FooterInner from '@/components/FooterInner';
import Typewriter from '@/components/Typewriter';

export default function LandingPage() {
  return (
    <>
      <section className="landing-hero">
        <div className="landing-inner">
          <p className="landing-eyebrow">WELCOME TO MY LITTLE WORLD</p>
          <h1 className="hero-name">Jovan He</h1>
          <p className="hero-tagline">
            <Typewriter />
          </p>
          <p className="landing-sub">
            这里记录我的文章、生活片段，以及正在学习和创造的东西。
          </p>

          <div className="landing-cta-row">
            <a className="landing-cta landing-cta-primary" href="/posts">
              查看博客 <span aria-hidden="true">→</span>
            </a>
            <a className="landing-cta landing-cta-ghost" href="/about">
              关于我
            </a>
          </div>
        </div>

        <div className="landing-foot">
          <span className="landing-motto">保持创造 · 无限进步</span>
        </div>
      </section>

      <footer className="site-footer landing-footer">
        <FooterInner />
      </footer>
    </>
  );
}
