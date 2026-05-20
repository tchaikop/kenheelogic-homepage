export function HeroSection() {
  return (
    <section className="hero section hero-minimal hero-final-video" aria-label="캔히로직 Hero 영상">
      <div className="hero-video-frame">
        <video autoPlay muted loop playsInline preload="auto">
          <source src="/videos/hero-final.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
