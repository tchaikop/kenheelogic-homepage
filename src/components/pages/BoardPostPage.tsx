import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { boardApi, boardDate, type BoardPost } from '../../board/api';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function BoardPostPage() {
  const { user, isAdmin } = useAuth();
  const postId = window.location.pathname.split('/').filter(Boolean)[1] ?? '';
  const [post, setPost] = useState<BoardPost | null>(null);
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    void boardApi.get(postId)
      .then(({ post: result }) => { setPost(result); setReply(result.reply?.content ?? ''); })
      .catch((reason) => setError(reason instanceof Error ? reason.message : '게시글을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [postId]);

  async function removePost() {
    if (!post || !window.confirm('이 게시글을 삭제하시겠습니까?')) return;
    setBusy(true);
    try { await boardApi.remove(post.id); window.location.assign('/board'); }
    catch (reason) { setError(reason instanceof Error ? reason.message : '삭제하지 못했습니다.'); setBusy(false); }
  }

  async function submitReply(event: FormEvent) {
    event.preventDefault();
    if (!post) return;
    setBusy(true);
    setError('');
    try {
      const result = await boardApi.reply(post.id, reply);
      setPost(result.post);
      setReply(result.post.reply?.content ?? '');
    } catch (reason) { setError(reason instanceof Error ? reason.message : '답변을 저장하지 못했습니다.'); }
    finally { setBusy(false); }
  }

  async function removeReply() {
    if (!post || !window.confirm('관리자 답변을 삭제하시겠습니까?')) return;
    setBusy(true);
    try { const result = await boardApi.removeReply(post.id); setPost(result.post); setReply(''); }
    catch (reason) { setError(reason instanceof Error ? reason.message : '답변을 삭제하지 못했습니다.'); }
    finally { setBusy(false); }
  }

  return (
    <div className="page-shell premium-ip-page board-page board-post-page" id="top">
      <Header />
      <main>
        <section className="section board-detail-section">
          <BackToPreviousLink fallbackHref="/board" className="premium-ip-back-link" />
          {loading && <div className="board-state">게시글을 불러오는 중입니다.</div>}
          {error && !post && <div className="board-state board-error" role="alert">{error}</div>}
          {post && (
            <>
              <article className="board-detail-card">
                <div className="board-detail-topline"><span>{post.category}</span><em>{post.answered ? '답변 완료' : '접수'}</em></div>
                <h1>{post.title}</h1>
                <div className="board-detail-meta">
                  <span>작성자 {post.authorName}</span><span>작성일 {boardDate(post.createdAt)}</span><span>조회 {post.views}</span>
                </div>
                <div className="board-detail-body">
                  {(post.content ?? '').split('\n').map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph || '\u00a0'}</p>)}
                </div>
                {post.canManage && (
                  <div className="board-admin-actions">
                    <a className="board-secondary-button" href={`/board/${post.id}/edit`}>글 수정</a>
                    <button className="board-danger-button" type="button" onClick={removePost} disabled={busy}>글 삭제</button>
                  </div>
                )}
              </article>

              {post.reply ? (
                <section className="board-reply-card">
                  <div><p className="eyebrow">Administrator Reply</p><h2>관리자 답변</h2></div>
                  <div className="board-detail-meta"><span>{post.reply.authorName}</span><span>{boardDate(post.reply.updatedAt)}</span></div>
                  <div className="board-detail-body">
                    {post.reply.content.split('\n').map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph || '\u00a0'}</p>)}
                  </div>
                </section>
              ) : post.answered ? (
                <div className="board-detail-reply-note"><strong>답변이 등록되었습니다.</strong><p>관리자 개별 답변은 작성자 회원과 관리자만 확인할 수 있습니다.</p></div>
              ) : (
                <div className="board-detail-reply-note"><strong>관리자 답변 대기 중</strong><p>답변이 등록되면 작성자 회원과 관리자에게만 내용이 표시됩니다.</p></div>
              )}

              {isAdmin && (
                <form className="board-reply-editor" onSubmit={submitReply}>
                  <label>관리자 답변<textarea value={reply} onChange={(event) => setReply(event.target.value)} required maxLength={10000} disabled={busy} /></label>
                  {error && <p className="board-error" role="alert">{error}</p>}
                  <div className="board-form-actions">
                    {post.reply && <button className="board-danger-button" type="button" onClick={removeReply} disabled={busy}>답변 삭제</button>}
                    <button className="board-write-button" type="submit" disabled={busy}>{busy ? '저장 중…' : post.reply ? '답변 수정' : '답변 등록'}</button>
                  </div>
                </form>
              )}

              <div className="board-bottom-actions">
                <a className="board-write-button" href="/board">목록으로</a>
                <a className="board-write-button" href={user ? '/board/new' : '/login?next=%2Fboard%2Fnew'}>{user ? '새 글 작성' : '로그인 후 글쓰기'}</a>
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
