import { featuredAudioArchiveItem, upcomingAudioArchiveItems } from '../../data/audioArchive';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const coverFiles = [
  '01.jpg',
  '02.jpg',
  '03.jpg',
  '04.jpg',
  '05.png',
  '06.jpg',
  '07.jpg',
  '08.jpg',
  '09.jpg',
  '10.jpg',
  '12.jpg',
  '13.jpg',
  '14.jpg',
  '15.jpg',
  '16.jpg',
  '17.jpg',
  '18.jpg',
  '19.jpg',
  '20.jpg',
  '21.jpg',
  '22.jpg',
  '23.jpg',
  '24.jpg',
  '25.png',
  '26.jpg',
  '27.jpg',
  '27.png',
  '28.jpg',
  '29.jpg',
  '30.jpg',
  '31.jpg',
  '32.jpg',
  '33.jpg',
  '34.jpg',
  '35.jpg',
  '36.jpg',
  '37.jpg',
  '38.jpg',
  '39.jpg',
  '40.jpg',
];

function getCoverPath(index: number) {
  return `/images/audiobooks/${coverFiles[index]}`;
}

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
              <img src={featuredAudioArchiveItem.coverSrc} alt="대표 공개 낭독 콘텐츠 표지" />
            </div>
            <div className="audio-feature-copy">
              <p className="eyebrow">Featured Public Reading</p>
              <h2 id="audiobook-feature-title">대표 공개 낭독 콘텐츠</h2>
              <h3>{featuredAudioArchiveItem.title}</h3>
              <p>
                캔히로직 출간 도서를 기반으로 제작한 장시간 부분 낭독 영상입니다. 유튜브에서 바로 재생됩니다.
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
            <h2>출간 도서 오디오 예정 목록</h2>
            <p>
              아래 도서들은 순차적으로 요약 낭독·부분 낭독·오디오 브리핑으로 제작해 유튜브와 연결할 예정입니다. 완성된 콘텐츠는 상태를 ‘재생’으로 바꾸고 유튜브 링크를 연결하면 됩니다.
            </p>
          </div>

          <div className="audio-archive-grid" aria-label="출간 도서 오디오 아카이브 목록">
            {upcomingAudioArchiveItems.map((item, index) => (
              <article className={`audio-archive-card audio-archive-card-${item.status}`} key={item.id}>
                <div className="audio-archive-cover">
                  <img src={getCoverPath(index)} alt={`${item.title} 표지`} />
                </div>
                <div className="audio-archive-card-copy">
                  <h3>{item.title}</h3>
                  <span className="audio-archive-disabled-button">준비중</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
