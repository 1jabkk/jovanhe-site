import FooterInner from '@/components/FooterInner';
import Typewriter from '@/components/Typewriter';

export default function LandingPage() {
  return (
    <>
      <section className="landing-hero">
        <p className="landing-eyebrow">WELCOME TO MY LITTLE WORLD</p>
        <h1 className="hero-name">Jovan He</h1>
        <p className="hero-tagline">
          <Typewriter />
        </p>

        <div className="landing-cta-row">
          <a className="landing-cta landing-cta-primary" href="/posts">
            查看博客 <span aria-hidden="true">→</span>
          </a>
          <a className="landing-cta landing-cta-ghost" href="/about">
            关于我
          </a>
        </div>

        <a className="hero-scroll" href="#landing-footer" aria-label="向下滚动" />
      </section>

      <section className="landing-reveal" id="landing-footer">
        <footer className="site-footer landing-footer">
          <FooterInner />
        </footer>
      </section>
    </>
  );
}
