import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "../../auth/AuthProvider";
import {
  boardApi,
  boardDate,
  type BoardCommentItem,
  type BoardPostDetail,
} from "../../board/api";
import { PageShell } from "../layout/PageShell";

export function BoardPostPage() {
  const { user, isAdmin } = useAuth();
  const path = window.location.pathname;
  const match = path.match(/^\/board\/([^/]+)\/?$/);
  const postId = match ? decodeURIComponent(match[1]) : "";

  const [post, setPost] = useState<BoardPostDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentText, setCommentText] = useState("");
  const [replyTargetId, setReplyTargetId] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  async function loadPost() {
    if (!postId) return;
    setLoading(true);
    setError("");
    try {
      const data = await boardApi.get(postId);
      setPost(data);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "게시글을 불러오지 못했습니다.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadPost();
  }, [postId]);

  async function handleDeletePost() {
    if (!post || !window.confirm("이 게시글을 삭제하시겠습니까?")) return;
    try {
      await boardApi.remove(post.id);
      window.location.href = `/board?category=${post.category}`;
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "삭제에 실패했습니다.");
    }
  }

  async function handleAddComment(
    e: FormEvent,
    parentId: number | null = null,
  ) {
    e.preventDefault();
    if (!post) return;
    const text = parentId === null ? commentText.trim() : replyText.trim();
    if (!text) return;

    setSubmittingComment(true);
    try {
      await boardApi.addComment(post.id, text, parentId);
      if (parentId === null) {
        setCommentText("");
      } else {
        setReplyText("");
        setReplyTargetId(null);
      }
      await loadPost();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "댓글 등록에 실패했습니다.");
    } finally {
      setSubmittingComment(false);
    }
  }

  async function handleDeleteComment(commentId: number) {
    if (!window.confirm("이 댓글을 삭제하시겠습니까?")) return;
    try {
      await boardApi.removeComment(commentId);
      await loadPost();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "댓글 삭제에 실패했습니다.");
    }
  }

  function renderCommentNode(comment: BoardCommentItem, depth = 0) {
    const canDeleteComment =
      Boolean(user) && (isAdmin || user?.username === comment.authorUsername);
    const isReplyingHere = replyTargetId === comment.id;

    return (
      <div
        key={comment.id}
        style={{
          marginLeft: depth > 0 ? `${Math.min(depth, 4) * 24}px` : "0",
          padding: "16px 18px",
          borderRadius: "14px",
          background: depth > 0 ? "#f8fafc" : "#ffffff",
          border: "1px solid #e2e8f0",
          display: "grid",
          gap: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {depth > 0 && (
              <span
                style={{
                  color: "#2563eb",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                }}
              >
                ↳
              </span>
            )}
            <strong style={{ fontSize: "0.9rem", color: "#0f172a" }}>
              {comment.authorNickname || comment.authorUsername}
            </strong>
            <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
              {boardDate(comment.createdAt)}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {user && (
              <button
                type="button"
                onClick={() => {
                  setReplyTargetId(isReplyingHere ? null : comment.id);
                  setReplyText("");
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#2563eb",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {isReplyingHere ? "취소" : "답글"}
              </button>
            )}
            {canDeleteComment && (
              <button
                type="button"
                onClick={() => void handleDeleteComment(comment.id)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#dc2626",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                삭제
              </button>
            )}
          </div>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: "0.93rem",
            lineHeight: 1.6,
            color: "#1e293b",
            whiteSpace: "pre-wrap",
          }}
        >
          {comment.content}
        </p>

        {isReplyingHere && (
          <form
            onSubmit={(e) => void handleAddComment(e, comment.id)}
            style={{ display: "flex", gap: "8px", marginTop: "4px" }}
          >
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="답글을 입력하세요"
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "0.9rem",
                background: "#ffffff",
                color: "#0f172a",
              }}
            />
            <button
              type="submit"
              disabled={submittingComment}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                border: "none",
                background: "#0f172a",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.86rem",
                cursor: "pointer",
              }}
            >
              등록
            </button>
          </form>
        )}

        {comment.children && comment.children.length > 0 && (
          <div style={{ display: "grid", gap: "10px", marginTop: "4px" }}>
            {comment.children.map((child) =>
              renderCommentNode(child, depth + 1),
            )}
          </div>
        )}
      </div>
    );
  }

  const canManagePost =
    Boolean(post && user) &&
    (isAdmin || user?.username === post?.authorUsername);

  return (
    <PageShell>
      <section
        style={{
          minHeight: "100vh",
          background: "#f8fafc",
          color: "#0f172a",
          paddingTop: "116px",
          paddingBottom: "96px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <div
          style={{
            maxWidth: "920px",
            margin: "0 auto",
            display: "grid",
            gap: "20px",
          }}
        >
          {loading ? (
            <div
              style={{
                background: "#ffffff",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                padding: "64px 24px",
                textAlign: "center",
                color: "#64748b",
              }}
            >
              게시글을 불러오는 중입니다...
            </div>
          ) : error || !post ? (
            <div
              style={{
                background: "#ffffff",
                borderRadius: "20px",
                border: "1px solid #e2e8f0",
                padding: "56px 24px",
                textAlign: "center",
                display: "grid",
                gap: "16px",
              }}
            >
              <p style={{ margin: 0, color: "#dc2626", fontWeight: 600 }}>
                {error || "게시글을 찾을 수 없습니다."}
              </p>
              <div>
                <a
                  href="/board"
                  style={{
                    display: "inline-block",
                    padding: "10px 20px",
                    borderRadius: "10px",
                    background: "#0f172a",
                    color: "#ffffff",
                    textDecoration: "none",
                    fontWeight: 700,
                  }}
                >
                  목록으로 돌아가기
                </a>
              </div>
            </div>
          ) : (
            <>
              <article
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  border: "1px solid #e2e8f0",
                  padding: "32px",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                  display: "grid",
                  gap: "22px",
                }}
              >
                <div
                  style={{
                    borderBottom: "1px solid #e2e8f0",
                    paddingBottom: "20px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      background:
                        post.category === "NOTICE" ? "#eff6ff" : "#f1f5f9",
                      color: post.category === "NOTICE" ? "#2563eb" : "#334155",
                      fontSize: "0.78rem",
                      fontWeight: 800,
                      marginBottom: "12px",
                    }}
                  >
                    {post.category === "NOTICE" ? "공지사항" : "자유게시판"}
                  </span>
                  <h1
                    style={{
                      margin: 0,
                      fontSize: "1.75rem",
                      fontWeight: 800,
                      letterSpacing: "-0.02em",
                      color: "#0f172a",
                    }}
                  >
                    {post.title}
                  </h1>
                  <div
                    style={{
                      marginTop: "12px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "14px",
                      fontSize: "0.86rem",
                      color: "#64748b",
                    }}
                  >
                    <span>
                      작성자{" "}
                      <strong style={{ color: "#334155" }}>
                        {post.authorNickname || post.authorUsername}
                      </strong>
                    </span>
                    <span>작성일 {boardDate(post.createdAt)}</span>
                    <span>조회 {post.viewCount}</span>
                  </div>
                </div>

                <div
                  style={{
                    minHeight: "180px",
                    fontSize: "1rem",
                    lineHeight: 1.75,
                    color: "#1e293b",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {post.content}
                </div>

                <div
                  style={{
                    borderTop: "1px solid #e2e8f0",
                    paddingTop: "18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <a
                    href={`/board?category=${post.category}`}
                    style={{
                      padding: "10px 18px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      background: "#ffffff",
                      color: "#0f172a",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                    }}
                  >
                    목록으로
                  </a>

                  {canManagePost && (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <a
                        href={`/board/${post.id}/edit`}
                        style={{
                          padding: "10px 18px",
                          borderRadius: "10px",
                          border: "1px solid #cbd5e1",
                          background: "#ffffff",
                          color: "#0f172a",
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          textDecoration: "none",
                        }}
                      >
                        수정
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleDeletePost()}
                        style={{
                          padding: "10px 18px",
                          borderRadius: "10px",
                          border: "none",
                          background: "#dc2626",
                          color: "#ffffff",
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          cursor: "pointer",
                        }}
                      >
                        삭제
                      </button>
                    </div>
                  )}
                </div>
              </article>

              <section
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  border: "1px solid #e2e8f0",
                  padding: "28px 32px",
                  boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
                  display: "grid",
                  gap: "18px",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "#0f172a",
                  }}
                >
                  댓글 및 대댓글
                </h2>

                {user ? (
                  <form
                    onSubmit={(e) => void handleAddComment(e, null)}
                    style={{ display: "grid", gap: "10px" }}
                  >
                    <textarea
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="댓글을 입력하세요"
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "12px 14px",
                        borderRadius: "12px",
                        border: "1px solid #cbd5e1",
                        fontSize: "0.94rem",
                        color: "#0f172a",
                        background: "#f8fafc",
                        resize: "vertical",
                      }}
                    />
                    <div
                      style={{ display: "flex", justifyContent: "flex-end" }}
                    >
                      <button
                        type="submit"
                        disabled={submittingComment}
                        style={{
                          padding: "10px 20px",
                          borderRadius: "10px",
                          border: "none",
                          background: "#0f172a",
                          color: "#ffffff",
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          cursor: "pointer",
                        }}
                      >
                        {submittingComment ? "등록 중..." : "댓글 등록"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div
                    style={{
                      padding: "16px",
                      borderRadius: "12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      fontSize: "0.9rem",
                      color: "#475569",
                    }}
                  >
                    댓글을 작성하려면{" "}
                    <a
                      href="/login"
                      style={{ color: "#2563eb", fontWeight: 700 }}
                    >
                      로그인
                    </a>
                    해 주세요.
                  </div>
                )}

                {post.comments.length === 0 ? (
                  <p
                    style={{
                      margin: "8px 0 0",
                      color: "#64748b",
                      fontSize: "0.92rem",
                    }}
                  >
                    아직 등록된 댓글이 없습니다.
                  </p>
                ) : (
                  <div style={{ display: "grid", gap: "12px" }}>
                    {post.comments.map((comment) =>
                      renderCommentNode(comment, 0),
                    )}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
