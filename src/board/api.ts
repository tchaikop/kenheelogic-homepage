export type BoardCategory = "NOTICE" | "FREE";

export type BoardCommentItem = {
  id: number;
  content: string;
  authorUsername: string;
  authorNickname: string;
  createdAt: string;
  children: BoardCommentItem[];
};

export type BoardPostSummary = {
  id: number;
  category: BoardCategory;
  title: string;
  authorUsername: string;
  authorNickname: string;
  viewCount: number;
  commentCount: number;
  createdAt: string;
};

export type BoardPostDetail = {
  id: number;
  category: BoardCategory;
  title: string;
  content: string;
  authorUsername: string;
  authorNickname: string;
  viewCount: number;
  createdAt: string;
  updatedAt?: string;
  comments: BoardCommentItem[];
};

export type BoardPageResponse = {
  content: BoardPostSummary[];
  currentPage: number;
  totalPages: number;
  totalElements: number;
  size: number;
};

function getStoredUsername(): string {
  try {
    const raw = localStorage.getItem("kenheelogic_auth_user");
    if (!raw) return "";
    const parsed = JSON.parse(raw) as { username?: string };
    return parsed.username ?? "";
  } catch {
    return "";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const storedUsername = getStoredUsername();
  const response = await fetch(path, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(storedUsername ? { "X-Auth-Username": storedUsername } : {}),
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  const result = (await response.json().catch(() => ({}))) as T & {
    message?: string;
  };
  if (!response.ok) {
    throw new Error(result.message || "요청을 처리하지 못했습니다.");
  }
  return result;
}

export const boardApi = {
  list: (category: BoardCategory = "FREE", page = 0, size = 10) =>
    request<BoardPageResponse>(
      `/api/board?category=${encodeURIComponent(category)}&page=${page}&size=${size}`,
    ),
  get: (id: string | number) =>
    request<BoardPostDetail>(`/api/board/${encodeURIComponent(String(id))}`),
  create: (payload: {
    category: BoardCategory;
    title: string;
    content: string;
  }) =>
    request<{ message: string; id: number; category: BoardCategory }>(
      "/api/board",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    ),
  update: (id: string | number, payload: { title: string; content: string }) =>
    request<{ message: string }>(
      `/api/board/${encodeURIComponent(String(id))}`,
      {
        method: "PUT",
        body: JSON.stringify(payload),
      },
    ),
  remove: (id: string | number) =>
    request<{ message: string }>(
      `/api/board/${encodeURIComponent(String(id))}`,
      {
        method: "DELETE",
      },
    ),
  addComment: (
    postId: string | number,
    content: string,
    parentId?: number | null,
  ) =>
    request<{ message: string }>(
      `/api/board/${encodeURIComponent(String(postId))}/comments`,
      {
        method: "POST",
        body: JSON.stringify({ content, parentId: parentId ?? null }),
      },
    ),
  removeComment: (commentId: number) =>
    request<{ message: string }>(`/api/board/comments/${commentId}`, {
      method: "DELETE",
    }),
};

export function boardDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
