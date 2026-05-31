import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  return (
    <article className="audiobook-card">
      <a className="audiobook-thumb-button" href={sample.youtubeUrl} target="_blank" rel="noreferrer" aria-label={`${sample.description} 유튜브에서 듣기`}>
        <img className="audiobook-image" src={sample.imageSrc} alt={`${sample.description} TTS 이미지`} />
        <span className="audiobook-play-chip">듣기</span>
      </a>
      <div className="audiobook-caption">
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
      </div>
    </article>
  );
}
