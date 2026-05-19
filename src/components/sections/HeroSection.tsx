import { siteInfo } from '../../data/site';

export function HeroSection() {
  const [firstLine, secondLine] = siteInfo.hero.title.split(', ');

  return (
    <section className="hero section hero-minimal hero-image-hero" aria-labelledby="hero-title">
      <div className="hero-image-layer" aria-hidden="true" />
      <div className="hero-image-glow hero-image-glow--one" aria-hidden="true" />
      <div className="hero-image-glow hero-image-glow--two" aria-hidden="true" />
      <div className="hero-image-particles" aria-hidden="true" />
      <div className="hero-title-card">
        <h1 id="hero-title">
          <span>{firstLine},</span>
          <span>{secondLine}</span>
        </h1>
      </div>
    </section>
  );
}
