import { AudioSampleCard } from '../cards/AudioSampleCard';
import { audioSamples } from '../../data/audioSamples';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

export function PremiumAudiobookPage() {
  return (
    <div className="page-shell premium-ip-page premium-audiobook-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero premium-audiobook-hero">
          <BackToPreviousLink fallbackHref="/#audio" className="premium-ip-back-link" />
          <p className="eyebrow">Premium Audio Archive</p>
          <h1>프리미엄 오디오 아카이브</h1>
          <p className="premium-ip-lead">
            캔히로직 출간 도서를 귀로 듣는 프리미엄 오디오 콘텐츠로 확장하는 공간입니다. 전체 재생, 장별 청취, 다운로드 기능은 프리미엄 회원 전용으로 운영됩니다.
          </p>
          <div className="premium-ip-metrics" aria-label="오디오 아카이브 요약">
            <span><strong>01</strong> 무료 미리듣기</span>
            <span><strong>Premium</strong> 전체 재생</span>
            <span><strong>Archive</strong> 장별 다운로드 준비</span>
          </div>
        </section>

        <section className="section" aria-labelledby="audiobook-samples-title">
          <PremiumPreviewFrame previewKey="audioArchive" fallbackHref="/#audio">
            <div className="premium-audiobook-feature" aria-labelledby="audiobook-feature-title">
              <div className="premium-audiobook-cover-wrap">
                <img src="/images/books/cho-fate-attitude.jpg" alt="결정된 운명, 결정되지 않은 태도 표지" />
              </div>
              <div className="section-heading">
                <p className="eyebrow">Premium Listening Room</p>
                <h2 id="audiobook-feature-title">전체 오디오북·도서 오디오 브리핑</h2>
                <p>
                  현재는 한 권의 샘플에서 시작하지만, 캔히로직은 앞으로 출간 도서별 오디오북, 도서 해설 음성, 다양한 낭독 스타일을 프리미엄 회원 전용 콘텐츠로 확장할 계획입니다.
                </p>
                <p>
                  전체 오디오북, 장별 낭독, 도서별 음성 아카이브는 회원가입·결제·권한 관리 구조가 완성되면 프리미엄 회원에게 단계적으로 공개됩니다.
                </p>
              </div>
            </div>

            <div className="section-heading">
              <p className="eyebrow">Audio Archive Preview</p>
              <h2 id="audiobook-samples-title">오디오 콘텐츠 미리보기</h2>
              <p>목록 구조는 확인할 수 있지만, 전체 재생과 다운로드는 프리미엄 회원 전용 기능입니다.</p>
            </div>

            <div className="premium-audiobook-sample-grid premium-audio-disabled-grid">
              {audioSamples.map((sample) => (
                <AudioSampleCard sample={sample} key={sample.id} />
              ))}
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
