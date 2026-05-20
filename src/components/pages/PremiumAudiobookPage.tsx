import { audioSamples } from '../../data/audioSamples';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function PremiumAudiobookPage() {
  return (
    <div className="page-shell premium-ip-page premium-audiobook-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero premium-audiobook-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">Premium Audiobook Archive</p>
          <h1>프리미엄 오디오북 아카이브</h1>
          <p className="premium-ip-lead">
            캔히로직은 전자책을 눈으로 읽는 콘텐츠에서 귀로 듣는 콘텐츠로 확장합니다. 현재는 『결정된 운명, 결정되지 않은 태도』의 저자 목소리 샘플을 먼저 공개하고, 향후 다양한 도서와 다양한 목소리의 오디오북을 프리미엄 회원 전용으로 순차 제공할 예정입니다.
          </p>
          <div className="premium-ip-metrics" aria-label="오디오북 아카이브 요약">
            <span><strong>01</strong> 저자 목소리 샘플</span>
            <span><strong>03</strong> 공개 미리듣기</span>
            <span><strong>Premium</strong> 전체 아카이브 준비 중</span>
          </div>
        </section>

        <section className="section premium-audiobook-feature" aria-labelledby="audiobook-feature-title">
          <div className="premium-audiobook-cover-wrap">
            <img src="/images/books/cho-fate-attitude.jpg" alt="결정된 운명, 결정되지 않은 태도 표지" />
          </div>
          <div className="section-heading">
            <p className="eyebrow">Author Voice Corner</p>
            <h2 id="audiobook-feature-title">저자 직접 목소리 코너</h2>
            <p>
              현재 공개된 샘플은 『결정된 운명, 결정되지 않은 태도』의 오디오북 미리듣기입니다. 지금은 한 권의 책과 한 명의 목소리로 시작하지만, 캔히로직은 앞으로 출간 도서별 오디오북, 도서 해설 음성, 다양한 낭독 스타일을 프리미엄 회원 전용 콘텐츠로 확장할 계획입니다.
            </p>
            <p>
              전체 오디오북, 장별 낭독, 도서별 음성 아카이브는 향후 회원가입·결제·권한 관리 구조가 완성되면 프리미엄 회원에게 단계적으로 공개됩니다.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="audiobook-samples-title">
          <div className="section-heading">
            <p className="eyebrow">Preview Samples</p>
            <h2 id="audiobook-samples-title">공개 미리듣기</h2>
            <p>아래 샘플은 누구나 들을 수 있습니다. 썸네일을 선택하면 음성 파일이 바로 열립니다.</p>
          </div>

          <div className="premium-audiobook-sample-grid">
            {audioSamples.map((sample) => (
              <a className="premium-audiobook-sample" href={sample.audioSrc} target="_blank" rel="noreferrer" key={sample.id}>
                <img src={sample.imageSrc} alt={`${sample.title} 이미지`} />
                <span>{sample.title}</span>
              </a>
            ))}
          </div>

          <a className="premium-ip-bottom-link" href="/">
            홈으로 돌아가기 →
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
