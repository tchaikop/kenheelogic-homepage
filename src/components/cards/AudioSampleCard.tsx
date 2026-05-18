import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  return (
    <article className="card audio-card">
      <div className="audio-icon" aria-hidden="true">♪</div>
      <div className="card-meta">
        <span>{sample.isFree ? '무료회원 공개' : '무료회원 이상 공개'}</span>
        <span>{sample.duration}</span>
      </div>
      <h3>{sample.title}</h3>
      <p>{sample.description}</p>
      {sample.isPlaceholder ? (
        <div className="placeholder-control">회원 공개 샘플</div>
      ) : (
        <audio controls src={sample.audioSrc}>
          <a href={sample.audioSrc}>오디오 다운로드</a>
        </audio>
      )}
    </article>
  );
}
