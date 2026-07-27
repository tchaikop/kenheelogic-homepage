import { useRef, useState } from 'react';
import { representativeGreeting } from '../../data/greeting';

const KIM_GEUNHEE_ARCHIVE_URL = 'https://kim-geunhee-archive.kenheekim.chatgpt.site/';

export function RepresentativeSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isSoundOn, setIsSoundOn] = useState(false);

  const handleListenClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isSoundOn) {
      video.muted = true;
      setIsSoundOn(false);
      return;
    }

    video.muted = false;
    video.volume = 1;
    video.currentTime = 0;
    void video.play();
    setIsSoundOn(true);
  };

  return (
    <section className="section representative-section" id={representativeGreeting.sectionId} aria-labelledby="representative-title">
      <div className="representative-video-wrap">
        <video
          ref={videoRef}
          aria-label={representativeGreeting.videoAlt}
          autoPlay
          loop
          muted
          playsInline
          src={representativeGreeting.video}
        />
        <button className="representative-listen-button" type="button" onClick={handleListenClick}>
          {isSoundOn ? '소리 끄기' : representativeGreeting.listenLabel}
        </button>
      </div>
      <div className="representative-copy">
        <p className="eyebrow">{representativeGreeting.eyebrow}</p>
        <h2 id="representative-title">{representativeGreeting.title}</h2>
        <p className="representative-name">
          {representativeGreeting.representativeName} {representativeGreeting.representativeTitle}
        </p>
        {representativeGreeting.message.map((paragraph) => (
          <p className="section-description" key={paragraph}>{paragraph}</p>
        ))}
        <a
          className="representative-archive-link"
          href={KIM_GEUNHEE_ARCHIVE_URL}
          target="_blank"
          rel="noreferrer"
        >
          <span>김근희 대표는 누구인가</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

