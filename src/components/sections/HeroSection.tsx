import { siteInfo } from '../../data/site';

export function HeroSection() {
  return (
    <section className="hero section hero-minimal" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title">{siteInfo.hero.title}</h1>
      </div>
    </section>
  );
}
