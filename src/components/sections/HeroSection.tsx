import { siteInfo } from '../../data/site';

export function HeroSection() {
  const [firstLine, secondLine] = siteInfo.hero.title.split(', ');

  return (
    <section className="hero section hero-minimal hero-vision" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-city-glow" />
        <div className="hero-data-field" />
        <div className="hero-representative">
          <div className="hero-representative__head" />
          <div className="hero-representative__hair" />
          <div className="hero-representative__body" />
          <div className="hero-representative__arm" />
          <div className="hero-representative__hand" />
        </div>
        <div className="hero-light-path" />
        <div className="hero-ebook hero-ebook--one">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-ebook hero-ebook--two">
          <span />
          <span />
        </div>
        <div className="hero-patent hero-patent--one">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-patent hero-patent--two">
          <span />
          <span />
          <span />
        </div>
        <div className="hero-ip-node hero-ip-node--one" />
        <div className="hero-ip-node hero-ip-node--two" />
        <div className="hero-ip-node hero-ip-node--three" />
        <div className="hero-value-ring" />
      </div>

      <div className="hero-title-card">
        <h1 id="hero-title">
          <span>{firstLine},</span>
          <span>{secondLine}</span>
        </h1>
      </div>
    </section>
  );
}
