import { boardIntro, boardPolicy, boardPosts } from '../../data/board';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function BoardPage() {
  return (
    <div className="page-shell premium-ip-page board-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero board-hero">
          <BackToPreviousLink fallbackHref="/#board" className="premium-ip-back-link" />
          <p className="eyebrow">{boardIntro.eyebrow}</p>
          <h1>{boardIntro.title}</h1>
          <p className="premium-ip-lead">{boardIntro.description}</p>
          <div className="board-action-row">
            <a className="board-write-button" href="/login">
              로그인 후 글쓰기
            </a>
            <span>공지 · 회원 제안 · 관리자 개별 답변</span>
          </div>
        </section>

        <section className="section" aria-labelledby="board-policy-title">
          <div className="section-heading">
            <p className="eyebrow">Board Policy</p>
            <h2 id="board-policy-title">게시판 운영 방식</h2>
          </div>
          <div className="board-policy-grid">
            {boardPolicy.map((policy, index) => (
              <article className="board-policy-card" key={policy}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{policy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="board-list-title">
          <div className="section-heading">
            <p className="eyebrow">Notice</p>
            <h2 id="board-list-title">관리자 공지</h2>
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
                <div className="board-post-meta">
                  <small>{post.author}</small>
                  <small>{post.date}</small>
                  <small>{post.visibility}</small>
                  <small>{post.replyVisibility}</small>
                </div>
              </article>
            ))}
          </div>

          <BackToPreviousLink fallbackHref="/#board" className="premium-ip-bottom-link">
            이전 화면으로 돌아가기 →
          </BackToPreviousLink>
        </section>
      </main>
      <Footer />
    </div>
  );
}
