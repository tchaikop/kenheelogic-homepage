import { siteInfo } from '../../data/site';

export function HeroSection() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">{siteInfo.hero.eyebrow}</p>
        <h1 id="hero-title">{siteInfo.hero.title}</h1>
        <p className="hero-description">{siteInfo.hero.description}</p>
        <div className="hero-actions">
          <a className="button primary" href="#books">
            {siteInfo.hero.primaryCta}
          </a>
          <a className="button secondary" href="#ip-roadmap">
            {siteInfo.hero.secondaryCta}
          </a>
        </div>
      </div>
      <div className="hero-panel" aria-label="KenheeLogic platform preview">
        <span>{siteInfo.brandNameEn}</span>
        <strong>{siteInfo.tagline}</strong>
        <div className="orbital-list">
          <span>AI R&D</span>
          <span>Patent Automation</span>
          <span>Patent Maps</span>
        </div>
      </div>
    </section>
  );
}
