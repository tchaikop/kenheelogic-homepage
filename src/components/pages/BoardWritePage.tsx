import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { boardApi } from '../../board/api';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const categories = ['문의', '협업', '자유', '공지'];

export function BoardWritePage() {
  const { user, loading, isAdmin } = useAuth();
  const segments = window.location.pathname.split('/').filter(Boolean);
  const editingId = segments[2] === 'edit' ? segments[1] : '';
  const [category, setCategory] = useState('문의');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(Boolean(editingId));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editingId) return;
    void boardApi.get(editingId)
      .then(({ post }) => {
        if (!post.canManage) throw new Error('수정 권한이 없습니다.');
        setCategory(post.category);
        setTitle(post.title);
        setContent(post.content ?? '');
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : '글을 불러오지 못했습니다.'))
      .finally(() => setBusy(false));
  }, [editingId]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = { category, title, content };
      const result = editingId ? await boardApi.update(editingId, payload) : await boardApi.create(payload);
      window.location.assign(`/board/${result.post.id}`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '저장하지 못했습니다.');
      setBusy(false);
    }
  }

  if (!loading && !user) {
    return (
      <div className="page-shell premium-ip-page board-page" id="top">
        <Header />
        <main><section className="section board-detail-section">
          <div className="board-detail-reply-note">
            <strong>로그인이 필요합니다.</strong>
            <p>게시글은 Google, 카카오 또는 네이버 계정으로 로그인한 회원이 작성할 수 있습니다.</p>
            <a className="board-write-button" href={`/login?next=${encodeURIComponent(window.location.pathname)}`}>로그인하기</a>
          </div>
        </section></main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-shell premium-ip-page board-page" id="top">
      <Header />
      <main>
        <section className="section board-detail-section">
          <BackToPreviousLink fallbackHref="/board" className="premium-ip-back-link" />
          <div className="board-detail-card board-form-card">
            <p className="eyebrow">Member Board</p>
            <h1>{editingId ? '게시글 수정' : '게시글 작성'}</h1>
            <p className="board-form-guide">작성한 글은 공개되며, 관리자의 개별 답변은 작성자와 관리자만 확인할 수 있습니다.</p>
            <form className="board-form" onSubmit={submit}>
              <label>
                구분
                <select value={category} onChange={(event) => setCategory(event.target.value)} disabled={busy}>
                  {categories.filter((item) => item !== '공지' || isAdmin).map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>
                제목
                <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required disabled={busy} />
              </label>
              <label>
                내용
                <textarea value={content} onChange={(event) => setContent(event.target.value)} maxLength={10000} required disabled={busy} />
              </label>
              {error && <p className="board-error" role="alert">{error}</p>}
              <div className="board-form-actions">
                <a className="board-secondary-button" href={editingId ? `/board/${editingId}` : '/board'}>취소</a>
                <button className="board-write-button" type="submit" disabled={busy}>{busy ? '저장 중…' : '저장하기'}</button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
