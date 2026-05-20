import { AudioSampleCard } from '../cards/AudioSampleCard';
import { audioBriefingIntro, audioSamples, premiumAudiobookPath } from '../../data/audioSamples';

export function AudioBriefingSection() {
  return (
    <section className="section accent-section" id={audioBriefingIntro.sectionId} aria-labelledby="audio-title">
      <div className="section-heading">
        <p className="eyebrow">{audioBriefingIntro.eyebrow}</p>
        <h2 id="audio-title">{audioBriefingIntro.title}</h2>
        <p>{audioBriefingIntro.description}</p>
        <a className="audiobook-archive-link" href={premiumAudiobookPath}>
          {audioBriefingIntro.cta} →
        </a>
      </div>
      <div className="card-grid">
        {audioSamples.map((sample) => (
          <AudioSampleCard key={sample.id} sample={sample} />
        ))}
      </div>
    </section>
  );
}
