import { boardRows } from '../../data/board';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function BoardPostPage() {
  const postId = window.location.pathname.split('/').pop();
  const post = boardRows.find((item) => item.id === postId) ?? boardRows[0];

  return (
    <div className="page-shell premium-ip-page board-page board-post-page" id="top">
      <Header />
      <main>
        <section className="section board-detail-section">
          <BackToPreviousLink fallbackHref="/board" className="premium-ip-back-link" />

          <article className="board-detail-card">
            <div className="board-detail-topline">
              <span>{post.type}</span>
              <em>{post.status}</em>
            </div>
            <h1>{post.title}</h1>
            <div className="board-detail-meta">
              <span>작성자 {post.author}</span>
              <span>작성일 {post.date}</span>
              <span>조회 {post.views}</span>
            </div>
            <div className="board-detail-body">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <div className="board-detail-reply-note">
            <strong>관리자 개별 답변 안내</strong>
            <p>회원이 작성한 글에 대한 관리자 개별 답변은 작성자 회원과 관리자만 확인할 수 있습니다.</p>
          </div>

          <div className="board-bottom-actions">
            <a className="board-write-button" href="/board">
              목록으로
            </a>
            <a className="board-write-button" href="/login">
              로그인 후 글쓰기
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
