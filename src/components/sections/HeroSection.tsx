import { siteInfo } from '../../data/site';

export function HeroSection() {
  return (
    <section className="hero section hero-minimal hero-vision" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title">{siteInfo.hero.title}</h1>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-orbit hero-orbit--outer" />
        <div className="hero-orbit hero-orbit--inner" />
        <div className="hero-core">
          <span className="hero-core__mark">KL</span>
        </div>
        <div className="hero-doc hero-doc--one">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-doc hero-doc--two">
          <span />
          <span />
        </div>
        <div className="hero-node hero-node--one" />
        <div className="hero-node hero-node--two" />
        <div className="hero-node hero-node--three" />
        <div className="hero-asset-ring" />
        <div className="hero-scan-line" />
      </div>
    </section>
  );
}
