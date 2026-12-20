import FooterInner from '@/components/FooterInner';
import Typewriter from '@/components/Typewriter';
import I18n from '@/components/I18n';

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
            <I18n
              zh="这里记录我的文章、生活片段，以及正在学习和创造的东西。"
              en="Here I record my writing, bits of life, and the things I'm learning and creating."
            />
          </p>

          <div className="landing-cta-row">
            <a className="landing-cta landing-cta-ghost" href="/posts">
              <I18n zh="进入我的空间" en="Enter my space" /> <span aria-hidden="true">→</span>
            </a>
            <a className="landing-cta landing-cta-ghost" href="/about">
              <I18n zh="关于我" en="About me" />
            </a>
          </div>
        </div>

        <div className="landing-foot">
          <span className="landing-motto">
            <I18n zh="保持创造 · 无限进步" en="Keep creating · endless progress" />
          </span>
        </div>
      </section>

      <footer className="site-footer landing-footer">
        <FooterInner />
      </footer>
    </>
  );
}
