import { featuredAudioArchiveItem, upcomingAudioArchiveItems } from '../../data/audioArchive';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const coveredAudioItems = upcomingAudioArchiveItems.filter((item) => item.coverSrc);
const pendingAudioItems = upcomingAudioArchiveItems.filter((item) => !item.coverSrc);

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
            <span><strong>{upcomingAudioArchiveItems.length}</strong> 도서 오디오 예정</span>
          </div>
        </section>

        <section className="section audiobook-public-section" aria-labelledby="audiobook-feature-title">
          <div className="audio-feature-card" aria-labelledby="audiobook-feature-title">
            <div className="audio-feature-cover">
              <img src={featuredAudioArchiveItem.coverSrc} alt={`${featuredAudioArchiveItem.title} 표지`} />
              <span>{featuredAudioArchiveItem.statusLabel}</span>
            </div>
            <div className="audio-feature-copy">
              <p className="eyebrow">Featured Public Reading</p>
              <h2 id="audiobook-feature-title">대표 공개 낭독 콘텐츠</h2>
              <h3>{featuredAudioArchiveItem.title}</h3>
              <p>
                캔히로직 출간 도서를 기반으로 제작한 장시간 부분 낭독 영상입니다. 책 전체가 아닌 일부 분량을 낭독한 공개 콘텐츠이며, 유튜브에서 바로 재생됩니다.
              </p>
              <strong>{featuredAudioArchiveItem.description}</strong>
              <a className="audio-feature-play-link" href={featuredAudioArchiveItem.youtubeUrl} target="_blank" rel="noreferrer">
                재생하기
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="section-heading audio-library-heading">
            <p className="eyebrow">Audio Library Roadmap</p>
            <h2>표지가 연결된 오디오 예정 도서</h2>
            <p>
              현재 홈페이지 자산에 표지가 연결된 도서만 카드로 노출합니다. 나머지 도서는 아래 ‘준비중 도서 목록’에 모아두고, 표지 파일이 연결되는 즉시 카드 영역으로 올라옵니다.
            </p>
          </div>

          <div className="audio-archive-grid" aria-label="표지가 연결된 출간 도서 오디오 아카이브 목록">
            {coveredAudioItems.map((item) => (
              <article className={`audio-archive-card audio-archive-card-${item.status}`} key={item.id}>
                <div className="audio-archive-cover">
                  <img src={item.coverSrc} alt={`${item.title} 표지`} />
                  <span className="audio-archive-status">{item.statusLabel}</span>
                </div>
                <div className="audio-archive-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.status === 'ready' && item.youtubeUrl ? (
                    <a href={item.youtubeUrl} target="_blank" rel="noreferrer">
                      재생하기 <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <span className="audio-archive-disabled-button">준비중</span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="audio-pending-panel" aria-label="오디오 제작 예정 도서 목록">
            <div>
              <p className="eyebrow">Coming Soon</p>
              <h2>오디오 제작 예정 도서 {pendingAudioItems.length}권</h2>
              <p>표지 파일 연결 전까지는 카드로 도배하지 않고, 제작 예정 목록으로 정리합니다.</p>
            </div>
            <div className="audio-pending-chip-grid">
              {pendingAudioItems.map((item) => (
                <span key={item.id}>{item.title}</span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
