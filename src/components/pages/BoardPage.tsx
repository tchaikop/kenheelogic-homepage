import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthProvider";
import {
  boardApi,
  boardDate,
  type BoardCategory,
  type BoardPostSummary,
} from "../../board/api";
import { PageShell } from "../layout/PageShell";

export function BoardPage() {
  const { user, isAdmin } = useAuth();
  const initialCategory =
    new URLSearchParams(window.location.search)
      .get("category")
      ?.toUpperCase() === "NOTICE"
      ? "NOTICE"
      : "FREE";

  const [category, setCategory] = useState<BoardCategory>(initialCategory);
  const [page, setPage] = useState(0);
  const [posts, setPosts] = useState<BoardPostSummary[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    boardApi
      .list(category, page, 10)
      .then((res) => {
        if (!active) return;
        setPosts(res.content ?? []);
        setTotalPages(res.totalPages ?? 0);
        setTotalElements(res.totalElements ?? 0);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "게시글 목록을 불러오지 못했습니다.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, page]);

  function handleSelectCategory(nextCategory: BoardCategory) {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    setPage(0);
    const url = new URL(window.location.href);
    url.searchParams.set("category", nextCategory);
    window.history.replaceState({}, "", url.toString());
  }

  const canWrite = category === "NOTICE" ? isAdmin : Boolean(user);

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
            maxWidth: "1080px",
            margin: "0 auto",
            display: "grid",
            gap: "20px",
          }}
        >
          {/* 스위스 스타일 상단 벤또 헤더 카드 */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              border: "1px solid #e2e8f0",
              padding: "28px 32px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "20px",
              boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: "#2563eb",
                  marginBottom: "8px",
                }}
              >
                KENHEELOGIC · BOARD SYSTEM
              </span>
              <h1
                style={{
                  margin: 0,
                  fontSize: "2rem",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#0f172a",
                }}
              >
                {category === "NOTICE" ? "공지사항" : "자유게시판"}
              </h1>
              <p
                style={{
                  margin: "8px 0 0",
                  color: "#475569",
                  fontSize: "0.95rem",
                }}
              >
                {category === "NOTICE"
                  ? "캔히로직 공식 업데이트 및 주요 안내 사항입니다."
                  : "기술, 특허, 프로젝트 경험을 자유롭게 나누는 커뮤니티입니다."}
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {canWrite ? (
                <a
                  href={`/board/new?category=${category}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "12px 22px",
                    borderRadius: "12px",
                    background: "#0f172a",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    textDecoration: "none",
                  }}
                >
                  {category === "NOTICE" ? "+ 공지 등록" : "+ 새 글 작성"}
                </a>
              ) : !user ? (
                <a
                  href="/login"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "11px 20px",
                    borderRadius: "12px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#0f172a",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                  }}
                >
                  로그인 후 글쓰기
                </a>
              ) : null}
            </div>
          </div>

          {/* 카테고리 전환 바 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div
              role="tablist"
              aria-label="게시판 분류"
              style={{
                display: "inline-flex",
                padding: "5px",
                borderRadius: "14px",
                background: "#e2e8f0",
                gap: "4px",
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={category === "NOTICE"}
                onClick={() => handleSelectCategory("NOTICE")}
                style={{
                  padding: "9px 20px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  background: category === "NOTICE" ? "#ffffff" : "transparent",
                  color: category === "NOTICE" ? "#0f172a" : "#475569",
                  boxShadow:
                    category === "NOTICE"
                      ? "0 2px 6px rgba(15, 23, 42, 0.08)"
                      : "none",
                }}
              >
                공지사항
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={category === "FREE"}
                onClick={() => handleSelectCategory("FREE")}
                style={{
                  padding: "9px 20px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  background: category === "FREE" ? "#ffffff" : "transparent",
                  color: category === "FREE" ? "#0f172a" : "#475569",
                  boxShadow:
                    category === "FREE"
                      ? "0 2px 6px rgba(15, 23, 42, 0.08)"
                      : "none",
                }}
              >
                자유게시판
              </button>
            </div>

            <span
              style={{
                padding: "6px 14px",
                borderRadius: "999px",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                fontSize: "0.85rem",
                color: "#334155",
                fontWeight: 700,
              }}
            >
              전체 {totalElements}건
            </span>
          </div>

          {/* 게시글 테이블 카드 */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
              overflow: "hidden",
            }}
          >
            {loading ? (
              <div
                style={{
                  padding: "64px 24px",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                게시글 목록을 불러오는 중입니다...
              </div>
            ) : error ? (
              <div
                style={{
                  padding: "48px 24px",
                  textAlign: "center",
                  color: "#dc2626",
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            ) : posts.length === 0 ? (
              <div
                style={{
                  padding: "72px 24px",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                등록된 게시글이 없습니다. 첫 번째 글을 작성해 보세요!
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    textAlign: "left",
                    fontSize: "0.94rem",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: "1px solid #e2e8f0",
                        background: "#f8fafc",
                        color: "#475569",
                        fontSize: "0.82rem",
                        letterSpacing: "0.02em",
                      }}
                    >
                      <th
                        style={{
                          padding: "14px 20px",
                          width: "80px",
                          textAlign: "center",
                        }}
                      >
                        번호
                      </th>
                      <th style={{ padding: "14px 20px" }}>제목</th>
                      <th style={{ padding: "14px 20px", width: "140px" }}>
                        작성자
                      </th>
                      <th
                        style={{
                          padding: "14px 20px",
                          width: "120px",
                          textAlign: "center",
                        }}
                      >
                        작성일
                      </th>
                      <th
                        style={{
                          padding: "14px 20px",
                          width: "80px",
                          textAlign: "center",
                        }}
                      >
                        조회
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((post, idx) => {
                      const rowNumber = Math.max(
                        1,
                        totalElements - page * 10 - idx,
                      );
                      return (
                        <tr
                          key={post.id}
                          style={{
                            borderBottom: "1px solid #f1f5f9",
                          }}
                        >
                          <td
                            style={{
                              padding: "16px 20px",
                              textAlign: "center",
                              color: "#64748b",
                              fontWeight: 600,
                            }}
                          >
                            {post.category === "NOTICE" ? (
                              <span
                                style={{
                                  display: "inline-block",
                                  padding: "3px 9px",
                                  borderRadius: "6px",
                                  background: "#eff6ff",
                                  color: "#2563eb",
                                  fontSize: "0.76rem",
                                  fontWeight: 800,
                                }}
                              >
                                공지
                              </span>
                            ) : (
                              rowNumber
                            )}
                          </td>
                          <td style={{ padding: "16px 20px" }}>
                            <a
                              href={`/board/${post.id}`}
                              style={{
                                color: "#0f172a",
                                fontWeight: 600,
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <span>{post.title}</span>
                              {post.commentCount > 0 && (
                                <span
                                  style={{
                                    padding: "2px 8px",
                                    borderRadius: "999px",
                                    background: "#eff6ff",
                                    color: "#2563eb",
                                    fontSize: "0.78rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  {post.commentCount}
                                </span>
                              )}
                            </a>
                          </td>
                          <td
                            style={{
                              padding: "16px 20px",
                              color: "#334155",
                              fontWeight: 500,
                            }}
                          >
                            {post.authorNickname || post.authorUsername}
                          </td>
                          <td
                            style={{
                              padding: "16px 20px",
                              textAlign: "center",
                              color: "#64748b",
                              fontSize: "0.86rem",
                            }}
                          >
                            {boardDate(post.createdAt)}
                          </td>
                          <td
                            style={{
                              padding: "16px 20px",
                              textAlign: "center",
                              color: "#64748b",
                              fontSize: "0.86rem",
                            }}
                          >
                            {post.viewCount}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="게시판 페이지 이동"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "6px",
                marginTop: "4px",
              }}
            >
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                style={{
                  padding: "8px 14px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: page === 0 ? "#94a3b8" : "#0f172a",
                  cursor: page === 0 ? "default" : "pointer",
                  fontWeight: 600,
                }}
              >
                이전
              </button>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index)}
                  style={{
                    minWidth: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    border: index === page ? "none" : "1px solid #cbd5e1",
                    background: index === page ? "#0f172a" : "#ffffff",
                    color: index === page ? "#ffffff" : "#334155",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                style={{
                  padding: "8px 14px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: page >= totalPages - 1 ? "#94a3b8" : "#0f172a",
                  cursor: page >= totalPages - 1 ? "default" : "pointer",
                  fontWeight: 600,
                }}
              >
                다음
              </button>
            </nav>
          )}
        </div>
      </section>
    </PageShell>
  );
}
