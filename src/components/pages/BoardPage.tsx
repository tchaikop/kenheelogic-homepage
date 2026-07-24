import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { boardApi, boardDate, type BoardPost } from '../../board/api';
import { boardIntro, boardRules } from '../../data/board';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const tabs = ['전체', '공지', '문의', '협업', '자유'];

export function BoardPage() {
  const { user, loading: authLoading } = useAuth();
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [activeTab, setActiveTab] = useState('전체');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    void boardApi.list()
      .then(({ posts: result }) => setPosts(result))
      .catch((reason) => setError(reason instanceof Error ? reason.message : '게시글을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, []);

  const visiblePosts = useMemo(
    () => activeTab === '전체' ? posts : posts.filter((post) => post.category === activeTab),
    [activeTab, posts],
  );
  const writeHref = user ? '/board/new' : '/login?next=%2Fboard%2Fnew';

  return (
    <div className="page-shell premium-ip-page board-page" id="top">
      <Header />
      <main>
        <section className="section board-page-compact-hero">
          <BackToPreviousLink fallbackHref="/#board" className="premium-ip-back-link" />
          <p className="eyebrow">{boardIntro.eyebrow}</p>
          <h1>{boardIntro.title}</h1>
          <p>{boardIntro.description}</p>
        </section>

        <section className="section board-table-section" aria-labelledby="board-list-title">
          <div className="board-panel">
            <div className="board-table-top">
              <div><p className="eyebrow">Board</p><h2 id="board-list-title">게시글 목록</h2></div>
              <a className="board-write-button" href={writeHref}>{authLoading ? '확인 중…' : user ? '글쓰기' : '로그인 후 글쓰기'}</a>
            </div>

            <div className="board-tab-row" aria-label="게시판 분류">
              {tabs.map((tab) => (
                <button className={activeTab === tab ? 'active' : ''} type="button" key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>

            {loading && <div className="board-state">게시글을 불러오는 중입니다.</div>}
            {error && <div className="board-state board-error" role="alert">{error}</div>}
            {!loading && !error && visiblePosts.length === 0 && (
              <div className="board-state">아직 등록된 게시글이 없습니다. 첫 글을 작성해 주세요.</div>
            )}

            {!loading && !error && visiblePosts.length > 0 && (
              <div className="board-table-wrap">
                <table className="board-table">
                  <thead><tr><th>번호</th><th>구분</th><th>제목</th><th>작성자</th><th>작성일</th><th>조회</th><th>상태</th><th>열람</th></tr></thead>
                  <tbody>
                    {visiblePosts.map((post, index) => (
                      <tr key={post.id}>
                        <td className="board-no">{visiblePosts.length - index}</td>
                        <td>{post.category}</td>
                        <td className="board-title-cell"><a href={`/board/${post.id}`}>{post.title}</a><span>{post.summary}</span></td>
                        <td>{post.authorName}</td>
                        <td>{boardDate(post.createdAt)}</td>
                        <td>{post.views}</td>
                        <td><em>{post.answered ? '답변 완료' : '접수'}</em></td>
                        <td><a className="board-read-link" href={`/board/${post.id}`}>열람</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="board-rule-strip" aria-label="게시판 운영 원칙">
              <span>{boardRules.publicRead}</span><span>{boardRules.memberWrite}</span><span>{boardRules.privateReply}</span>
            </div>
            <div className="board-bottom-actions">
              <a className="board-write-button" href={writeHref}>{user ? '새 글 작성' : '로그인 후 글쓰기'}</a>
              <BackToPreviousLink fallbackHref="/#board" className="premium-ip-bottom-link">이전 화면으로 돌아가기 →</BackToPreviousLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
