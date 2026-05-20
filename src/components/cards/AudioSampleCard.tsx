import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  return (
    <article className="audiobook-card">
      <a className="audiobook-thumb-link" href={sample.audioSrc} target="_blank" rel="noreferrer" aria-label={`${sample.title} 듣기`}>
        <img className="audiobook-image" src={sample.imageSrc} alt={`${sample.title} 이미지`} />
        <span className="audiobook-play-chip">듣기 ↗</span>
      </a>
      <div className="audiobook-caption">
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
      </div>
    </article>
  );
}
