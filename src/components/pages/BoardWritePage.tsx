import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { boardApi, type BoardCategory } from '../../board/api';
import { PageShell } from '../layout/PageShell';

export function BoardWritePage() {
  const { user, isAdmin } = useAuth();
  const path = window.location.pathname;
  const editMatch = path.match(/^\/board\/([^/]+)\/edit\/?$/);
  const editId = editMatch ? decodeURIComponent(editMatch[1]) : null;
  const isEdit = Boolean(editId);

  const queryCategory =
    new URLSearchParams(window.location.search).get('category')?.toUpperCase() === 'NOTICE'
      ? 'NOTICE'
      : 'FREE';

  const [category, setCategory] = useState<BoardCategory>(queryCategory);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editId) return;
    let active = true;
    setLoading(true);
    boardApi
      .get(editId)
      .then((post) => {
        if (!active) return;
        setCategory(post.category);
        setTitle(post.title);
        setContent(post.content);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : '기존 게시글을 불러오지 못했습니다.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [editId]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('제목과 본문을 모두 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      if (isEdit && editId) {
        await boardApi.update(editId, { title: title.trim(), content: content.trim() });
        window.location.href = `/board/${encodeURIComponent(editId)}`;
      } else {
        const res = await boardApi.create({
          category,
          title: title.trim(),
          content: content.trim(),
        });
        window.location.href = `/board/${res.id}`;
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '저장에 실패했습니다.');
      setSubmitting(false);
    }
  }

  return (
    <PageShell>
      <section
        style={{
          minHeight: '100vh',
          background: '#f8fafc',
          color: '#0f172a',
          paddingTop: '116px',
          paddingBottom: '96px',
          paddingLeft: '20px',
          paddingRight: '20px',
        }}
      >
        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'grid', gap: '20px' }}>
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              padding: '28px 32px',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                color: '#2563eb',
                marginBottom: '8px',
              }}
            >
              KENHEELOGIC · {isEdit ? 'EDIT POST' : 'NEW POST'}
            </span>
            <h1 style={{ margin: 0, fontSize: '1.85rem', fontWeight: 800, color: '#0f172a' }}>
              {isEdit ? '게시글 수정' : '새 게시글 작성'}
            </h1>
          </div>

          {!user ? (
            <div
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '48px 24px',
                textAlign: 'center',
              }}
            >
              <p style={{ margin: '0 0 18px', color: '#475569' }}>
                게시글을 작성하려면 먼저 로그인해야 합니다.
              </p>
              <a
                href="/login"
                style={{
                  display: 'inline-block',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  background: '#0f172a',
                  color: '#ffffff',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                로그인 페이지로 이동
              </a>
            </div>
          ) : loading ? (
            <div
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '56px 24px',
                textAlign: 'center',
                color: '#64748b',
              }}
            >
              데이터를 불러오는 중입니다...
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                padding: '32px',
                boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
                display: 'grid',
                gap: '20px',
              }}
            >
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#334155',
                    marginBottom: '8px',
                  }}
                >
                  게시판 선택
                </label>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    disabled={isEdit}
                    onClick={() => setCategory('FREE')}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '10px',
                      border: category === 'FREE' ? '2px solid #0f172a' : '1px solid #cbd5e1',
                      background: category === 'FREE' ? '#0f172a' : '#ffffff',
                      color: category === 'FREE' ? '#ffffff' : '#334155',
                      fontWeight: 700,
                      cursor: isEdit ? 'default' : 'pointer',
                    }}
                  >
                    자유게시판
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      disabled={isEdit}
                      onClick={() => setCategory('NOTICE')}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '10px',
                        border: category === 'NOTICE' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                        background: category === 'NOTICE' ? '#2563eb' : '#ffffff',
                        color: category === 'NOTICE' ? '#ffffff' : '#334155',
                        fontWeight: 700,
                        cursor: isEdit ? 'default' : 'pointer',
                      }}
                    >
                      공지사항 (관리자 전용)
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="board-title"
                  style={{
                    display: 'block',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#334155',
                    marginBottom: '8px',
                  }}
                >
                  제목
                </label>
                <input
                  id="board-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="제목을 입력하세요"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '13px 16px',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.96rem',
                    color: '#0f172a',
                    background: '#f8fafc',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="board-content"
                  style={{
                    display: 'block',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#334155',
                    marginBottom: '8px',
                  }}
                >
                  내용
                </label>
                <textarea
                  id="board-content"
                  rows={12}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="내용을 입력하세요"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '14px 16px',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.96rem',
                    lineHeight: 1.65,
                    color: '#0f172a',
                    background: '#f8fafc',
                    resize: 'vertical',
                  }}
                />
              </div>

              {error && (
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#dc2626',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <a
                  href={isEdit && editId ? `/board/${encodeURIComponent(editId)}` : `/board?category=${category}`}
                  style={{
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#334155',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  취소
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '12px',
                    border: 'none',
                    background: '#0f172a',
                    color: '#ffffff',
                    fontWeight: 700,
                    cursor: submitting ? 'default' : 'pointer',
                  }}
                >
                  {submitting ? '저장 중...' : isEdit ? '수정 완료' : '등록하기'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageShell>
  );
}