export type BoardReply = {
  content: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
};

export type BoardPost = {
  id: string;
  category: string;
  title: string;
  content?: string;
  summary: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
  views: number;
  answered: boolean;
  reply?: BoardReply;
  canManage: boolean;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  const result = await response.json().catch(() => ({})) as T & { message?: string };
  if (!response.ok) throw new Error(result.message || '요청을 처리하지 못했습니다.');
  return result;
}

export const boardApi = {
  list: () => request<{ posts: BoardPost[] }>('/api/board'),
  get: (id: string) => request<{ post: BoardPost }>(`/api/board/${encodeURIComponent(id)}`),
  create: (payload: { category: string; title: string; content: string }) =>
    request<{ post: BoardPost }>('/api/board', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, payload: { category: string; title: string; content: string }) =>
    request<{ post: BoardPost }>(`/api/board/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  remove: (id: string) =>
    request<{ ok: true }>(`/api/board/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  reply: (id: string, content: string) =>
    request<{ post: BoardPost }>(`/api/board/${encodeURIComponent(id)}/reply`, { method: 'POST', body: JSON.stringify({ content }) }),
  removeReply: (id: string) =>
    request<{ post: BoardPost }>(`/api/board/${encodeURIComponent(id)}/reply`, { method: 'DELETE' }),
};

export function boardDate(value: string) {
  return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(value));
}
