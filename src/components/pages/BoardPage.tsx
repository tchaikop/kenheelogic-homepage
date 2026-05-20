import { boardIntro, boardPosts } from '../../data/board';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function BoardPage() {
  return (
    <div className="page-shell premium-ip-page board-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero board-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">{boardIntro.eyebrow}</p>
          <h1>{boardIntro.title}</h1>
          <p className="premium-ip-lead">{boardIntro.description}</p>
          <div className="board-action-row">
            <button className="board-write-button" type="button" disabled>
              로그인 후 글쓰기
            </button>
            <span>회원 제안 · 협업 문의 · 관리자 답변</span>
          </div>
        </section>

        <section className="section" aria-labelledby="board-list-title">
          <div className="section-heading">
            <p className="eyebrow">Board Preview</p>
            <h2 id="board-list-title">게시판 운영 예시</h2>
            <p>현재는 시연용 구조입니다. 정식 운영 시 회원 계정, 비공개 글, 관리자 답변, 공개 답변 전환 기능을 연결합니다.</p>
          </div>

          <div className="board-list">
            {boardPosts.map((post) => (
              <article className="board-post-card" key={post.id}>
                <div className="board-post-topline">
                  <span>{post.category}</span>
                  <strong>{post.status}</strong>
                </div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <small>{post.date}</small>
              </article>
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
