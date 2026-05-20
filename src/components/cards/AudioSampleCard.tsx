import { useRef, useState } from 'react';
import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    document.querySelectorAll<HTMLAudioElement>('audio[data-audiobook-player]').forEach((player) => {
      if (player !== audio) {
        player.pause();
        player.currentTime = 0;
      }
    });

    void audio.play();
    setIsPlaying(true);
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <article className="audiobook-card">
      <button className={`audiobook-thumb-button${isPlaying ? ' is-playing' : ''}`} type="button" onClick={handleTogglePlay} aria-label={`${sample.title} ${isPlaying ? '정지' : '재생'}`}>
        <img className="audiobook-image" src={sample.imageSrc} alt={`${sample.title} 이미지`} />
        <span className="audiobook-play-chip">{isPlaying ? '재생 중' : '듣기'}</span>
      </button>
      <audio ref={audioRef} data-audiobook-player src={sample.audioSrc} preload="none" onEnded={handleEnded} onPause={() => setIsPlaying(false)} />
      <div className="audiobook-caption">
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
      </div>
    </article>
  );
}
