import type { AudioSample } from '../../types/audio';

export function AudioSampleCard({ sample }: { sample: AudioSample }) {
  return (
    <article className="card audio-card">
      <div className="audio-icon" aria-hidden="true">♪</div>
      <div className="card-meta">
        <span>{sample.isFree ? '무료 샘플' : '회원 전용'}</span>
        <span>{sample.duration}</span>
      </div>
      <h3>{sample.title}</h3>
      <p>{sample.description}</p>
      {sample.isPlaceholder ? (
        <div className="placeholder-control">오디오 파일 연결 예정</div>
      ) : (
        <audio controls src={sample.audioSrc}>
          <a href={sample.audioSrc}>오디오 다운로드</a>
        </audio>
      )}
    </article>
  );
}
