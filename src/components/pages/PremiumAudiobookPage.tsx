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
          <p className="eyebrow">Audio Archive</p>
          <h1>도서 오디오 아카이브</h1>
          <p className="premium-ip-lead">
            캔히로직 출간 도서를 낭독·요약·브리핑 영상으로 확장하는 공개 오디오 콘텐츠 공간입니다. 완성된 콘텐츠는 유튜브 재생으로 연결하고, 준비 중인 도서는 순차적으로 오디오 서비스를 추가합니다.
          </p>
          <div className="premium-ip-metrics" aria-label="오디오 아카이브 요약">
            <span><strong>01</strong> 공개 낭독 영상</span>
            <span><strong>YouTube</strong> 재생 연결</span>
            <span><strong>Archive</strong> 도서별 순차 공개</span>
          </div>
        </section>

        <section className="section" aria-labelledby="audiobook-feature-title">
          <PremiumPreviewFrame previewKey="audioArchive" fallbackHref="/#audio" clearPreview>
            <div className="premium-audiobook-feature" aria-labelledby="audiobook-feature-title">
              <div className="premium-audiobook-cover-wrap">
                <img src="/images/books/cho-fate-attitude.jpg" alt="결정된 운명, 결정되지 않은 태도 표지" />
              </div>
              <div className="section-heading">
                <p className="eyebrow">Public Audio Archive</p>
                <h2 id="audiobook-feature-title">유튜브 낭독·오디오 브리핑 아카이브</h2>
                <p>
                  이 상세페이지는 무료 미리듣기 샘플 목록이 아니라, 캔히로직 출간 도서를 유튜브 낭독 영상과 오디오 브리핑으로 연결하는 공개형 아카이브로 개편합니다.
                </p>
                <p>
                  먼저 완성된 장시간 부분 낭독 콘텐츠를 대표 콘텐츠로 배치하고, 이후 책표지 기반 카드 목록에서 완성본은 재생, 미완성본은 준비중 상태로 표시합니다.
                </p>
              </div>
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
