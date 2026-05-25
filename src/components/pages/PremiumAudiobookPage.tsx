import { featuredAudioArchiveItem } from '../../data/audioArchive';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const audiobookItems = [
  {
    fileName: 'patent-before-registration-sale.jpg',
    title: '특허, 등록 전에 팔아라',
    youtubeUrl: 'https://www.youtube.com/watch?v=NuiIdcDkapk',
  },
  {
    fileName: '01.jpg',
    title: '노화의 종말 AI 리부트',
    youtubeUrl: 'https://www.youtube.com/watch?v=gWMVgMEgsWk',
  },
  { fileName: '02.jpg' },
  { fileName: '03.jpg' },
  { fileName: '04.jpg' },
  { fileName: '05.png' },
  { fileName: '06.jpg' },
  { fileName: '07.jpg' },
  { fileName: '08.jpg' },
  { fileName: '09.jpg' },
  { fileName: '10.jpg' },
  { fileName: '12.jpg' },
  { fileName: '13.jpg' },
  { fileName: '14.jpg' },
  { fileName: '15.jpg' },
  { fileName: '16.jpg' },
  { fileName: '17.jpg' },
  { fileName: '18.jpg' },
  { fileName: '19.jpg' },
  { fileName: '20.jpg' },
  { fileName: '21.jpg' },
  { fileName: '22.jpg' },
  { fileName: '23.jpg' },
  { fileName: '24.jpg' },
  { fileName: '25.png' },
  { fileName: '26.jpg' },
  { fileName: '27.jpg' },
  { fileName: '27.png' },
  { fileName: '28.jpg' },
  { fileName: '29.jpg' },
  { fileName: '30.jpg' },
  { fileName: '31.jpg' },
  { fileName: '32.jpg' },
  { fileName: '33.jpg' },
  { fileName: '34.jpg' },
  { fileName: '35.jpg' },
  { fileName: '36.jpg' },
  { fileName: '37.jpg' },
  { fileName: '38.jpg' },
  { fileName: '39.jpg' },
  { fileName: '40.jpg' },
];

function getCoverPath(fileName: string) {
  return `/images/audiobooks/${fileName}`;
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
              출간된 도서를 기반으로 요약 낭독·부분 낭독·오디오 브리핑을 지속적으로 제작해 유튜브와 연결할 예정입니다.
            </p>
          </div>

          <div className="audio-archive-grid" aria-label="출간 도서 오디오 아카이브 목록">
            {audiobookItems.map((item) => {
              const isPlayable = Boolean(item.youtubeUrl);
              return (
                <article className={isPlayable ? 'audio-archive-card audio-archive-card-ready' : 'audio-archive-card audio-archive-card-preparing'} key={item.fileName}>
                  <div className="audio-archive-cover">
                    <img src={getCoverPath(item.fileName)} alt={item.title ? `${item.title} 오디오북 표지` : '오디오 예정 도서 표지'} />
                  </div>
                  <div className="audio-archive-card-copy compact">
                    {isPlayable ? (
                      <a className="audio-archive-play-button" href={item.youtubeUrl} target="_blank" rel="noreferrer">
                        재생하기
                      </a>
                    ) : (
                      <span className="audio-archive-disabled-button">준비중</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
