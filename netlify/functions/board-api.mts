import { getDeployStore, getStore } from '@netlify/blobs';
import { getUser } from '@netlify/identity';
import type { Config } from '@netlify/functions';

const COOKIE_NAME = 'kenheelogic_social_session';
const CATEGORIES = new Set(['공지', '문의', '협업', '자유']);

type Actor = { id: string; name: string; email: string; roles: string[] };
type Reply = { content: string; authorName: string; createdAt: string; updatedAt: string };
type Post = {
  id: string;
  category: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
  views: number;
  reply?: Reply;
};

function store() {
  const production = Netlify.env.get('CONTEXT') === 'production';
  return production
    ? getStore({ name: 'kenheelogic-board', consistency: 'strong' })
    : getDeployStore({ name: 'kenheelogic-board' });
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function base64UrlToBytes(value: string) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function readCookie(req: Request, name: string) {
  const cookies = req.headers.get('cookie') ?? '';
  for (const part of cookies.split(';')) {
    const [key, ...value] = part.trim().split('=');
    if (key === name) return decodeURIComponent(value.join('='));
  }
  return '';
}

async function verifySocialSession(req: Request): Promise<Actor | null> {
  const secret = Netlify.env.get('AUTH_SESSION_SECRET');
  const token = readCookie(req, COOKIE_NAME);
  if (!secret || !token) return null;
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify'],
  );
  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    base64UrlToBytes(signature),
    new TextEncoder().encode(body),
  );
  if (!valid) return null;

  try {
    const payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(body))) as {
      id?: string; name?: string; email?: string; roles?: string[]; exp?: number;
    };
    if (!payload.id || !payload.exp || payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return {
      id: payload.id,
      name: payload.name?.trim() || '회원',
      email: payload.email?.trim().toLowerCase() || '',
      roles: Array.isArray(payload.roles) ? payload.roles : ['member'],
    };
  } catch {
    return null;
  }
}

function configuredAdminEmails() {
  const configured = Netlify.env.get('AUTH_ADMIN_GOOGLE_EMAILS') ?? '';
  return new Set(configured.split(/[\s,;]+/).map((email) => email.trim().toLowerCase()).filter(Boolean));
}

async function actor(req: Request): Promise<Actor | null> {
  const identity = await getUser();
  if (identity) {
    const email = identity.email?.trim().toLowerCase() ?? '';
    const roles = [...(identity.roles ?? [])].filter((role) => role !== 'admin');
    if (configuredAdminEmails().has(email)) roles.push('admin');
    return {
      id: identity.id,
      name: identity.userMetadata?.full_name?.trim() || identity.email || '회원',
      email,
      roles: [...new Set(roles)],
    };
  }
  return verifySocialSession(req);
}

function isAdmin(current: Actor | null) {
  return current?.roles.includes('admin') ?? false;
}

function canManage(post: Post, current: Actor | null) {
  return Boolean(current && (isAdmin(current) || post.authorId === current.id));
}

function clean(value: unknown, limit: number) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

function publicPost(post: Post, current: Actor | null, detail = false) {
  const manage = canManage(post, current);
  const showReply = manage;
  return {
    id: post.id,
    category: post.category,
    title: post.title,
    content: detail ? post.content : undefined,
    summary: post.content.replace(/\s+/g, ' ').slice(0, 90),
    authorName: post.authorName,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    views: post.views,
    answered: Boolean(post.reply),
    reply: showReply ? post.reply : undefined,
    canManage: manage,
  };
}

async function readPost(id: string) {
  return store().get(`posts/${id}`, { type: 'json' }) as Promise<Post | null>;
}

async function writePost(post: Post) {
  await store().setJSON(`posts/${post.id}`, post);
}

async function body(req: Request) {
  try {
    return await req.json() as Record<string, unknown>;
  } catch {
    return {};
  }
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const parts = url.pathname.split('/').filter(Boolean);
  const id = parts[2];
  const action = parts[3];
  const current = await actor(req);

  if (req.method === 'GET' && !id) {
    const { blobs } = await store().list({ prefix: 'posts/' });
    const posts = (await Promise.all(blobs.map(({ key }) => store().get(key, { type: 'json' })))) as Array<Post | null>;
    return json({
      posts: posts
        .filter((post): post is Post => Boolean(post))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((post) => publicPost(post, current)),
    });
  }

  if (req.method === 'POST' && !id) {
    if (!current) return json({ message: '로그인이 필요합니다.' }, 401);
    const input = await body(req);
    const category = clean(input.category, 20);
    const title = clean(input.title, 120);
    const content = clean(input.content, 10000);
    if (!CATEGORIES.has(category) || title.length < 2 || content.length < 2) {
      return json({ message: '구분, 제목, 내용을 확인해 주세요.' }, 400);
    }
    const now = new Date().toISOString();
    const post: Post = {
      id: `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`,
      category,
      title,
      content,
      authorId: current.id,
      authorName: current.name,
      authorEmail: current.email,
      createdAt: now,
      updatedAt: now,
      views: 0,
    };
    await writePost(post);
    return json({ post: publicPost(post, current, true) }, 201);
  }

  if (!id) return json({ message: '요청을 확인해 주세요.' }, 404);
  const post = await readPost(id);
  if (!post) return json({ message: '게시글을 찾을 수 없습니다.' }, 404);

  if (req.method === 'GET' && !action) {
    post.views += 1;
    await writePost(post);
    return json({ post: publicPost(post, current, true) });
  }

  if (req.method === 'PATCH' && !action) {
    if (!canManage(post, current)) return json({ message: '수정 권한이 없습니다.' }, 403);
    const input = await body(req);
    const category = clean(input.category, 20);
    const title = clean(input.title, 120);
    const content = clean(input.content, 10000);
    if (!CATEGORIES.has(category) || title.length < 2 || content.length < 2) {
      return json({ message: '구분, 제목, 내용을 확인해 주세요.' }, 400);
    }
    Object.assign(post, { category, title, content, updatedAt: new Date().toISOString() });
    await writePost(post);
    return json({ post: publicPost(post, current, true) });
  }

  if (req.method === 'DELETE' && !action) {
    if (!canManage(post, current)) return json({ message: '삭제 권한이 없습니다.' }, 403);
    await store().delete(`posts/${id}`);
    return json({ ok: true });
  }

  if (action === 'reply' && req.method === 'POST') {
    if (!isAdmin(current)) return json({ message: '관리자만 답변할 수 있습니다.' }, 403);
    const content = clean((await body(req)).content, 10000);
    if (content.length < 2) return json({ message: '답변 내용을 입력해 주세요.' }, 400);
    const now = new Date().toISOString();
    post.reply = {
      content,
      authorName: current?.name || '관리자',
      createdAt: post.reply?.createdAt ?? now,
      updatedAt: now,
    };
    await writePost(post);
    return json({ post: publicPost(post, current, true) });
  }

  if (action === 'reply' && req.method === 'DELETE') {
    if (!isAdmin(current)) return json({ message: '관리자만 답변을 삭제할 수 있습니다.' }, 403);
    delete post.reply;
    post.updatedAt = new Date().toISOString();
    await writePost(post);
    return json({ post: publicPost(post, current, true) });
  }

  return json({ message: '지원하지 않는 요청입니다.' }, 405);
};

export const config: Config = {
  path: ['/api/board', '/api/board/*'],
};
