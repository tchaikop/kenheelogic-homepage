import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  return (
    <article className="audiobook-card">
      <div className="audiobook-image-wrap">
        <img className="audiobook-image" src={sample.imageSrc} alt={`${sample.title} 이미지`} />
        <span className="audiobook-badge">{sample.badge}</span>
      </div>
      <div className="audiobook-body">
        <div className="card-meta audiobook-meta">
          <span>{sample.isFree ? '공개 샘플' : '유료회원 전용'}</span>
          <span>{sample.duration}</span>
        </div>
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
        {sample.isLocked ? (
          <div className="gated-control">유료회원 전용 콘텐츠</div>
        ) : (
          <a className="audiobook-play-link" href={sample.audioSrc} target="_blank" rel="noreferrer">
            오디오북 듣기 ↗
          </a>
        )}
      </div>
    </article>
  );
}
