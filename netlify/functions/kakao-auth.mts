import type { Config, Context } from '@netlify/functions';

const SESSION_COOKIE = 'kenheelogic_social_session';
const STATE_COOKIE = 'kenheelogic_kakao_state';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function env(name: string) {
  const value = Netlify.env.get(name);
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

function encodeBase64Url(value: string | Uint8Array) {
  const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value;
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function decodeBase64Url(value: string) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '='));
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

async function sign(value: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(env('AUTH_SESSION_SECRET')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return encodeBase64Url(new Uint8Array(signature));
}

async function createSession(payload: Record<string, unknown>) {
  const body = encodeBase64Url(JSON.stringify(payload));
  return `${body}.${await sign(body)}`;
}

async function readSession(token?: string) {
  if (!token) return null;
  const [body, signature] = token.split('.');
  if (!body || !signature || (await sign(body)) !== signature) return null;
  const payload = JSON.parse(decodeBase64Url(body));
  if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
  return payload;
}

function readCookie(req: Request, name: string) {
  const cookies = req.headers.get('cookie') ?? '';
  for (const part of cookies.split(';')) {
    const [key, ...value] = part.trim().split('=');
    if (key === name) return decodeURIComponent(value.join('='));
  }
  return undefined;
}

function secureCookie(name: string, value: string, maxAge: number) {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

function callbackUrl(req: Request) {
  return `${new URL(req.url).origin}/api/auth/callback/kakao`;
}

async function startKakao(req: Request) {
  const state = crypto.randomUUID();
  const target = new URL('https://kauth.kakao.com/oauth/authorize');
  target.searchParams.set('client_id', env('AUTH_KAKAO_ID'));
  target.searchParams.set('redirect_uri', callbackUrl(req));
  target.searchParams.set('response_type', 'code');
  target.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      'Set-Cookie': secureCookie(STATE_COOKIE, state, 600),
      'Cache-Control': 'no-store',
    },
  });
}

async function finishKakao(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const savedState = readCookie(req, STATE_COOKIE);
  const home = url.origin;

  if (!code || !state || state !== savedState) {
    return Response.redirect(`${home}/login?social=error`, 302);
  }

  const tokenResponse = await fetch('https://kauth.kakao.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: env('AUTH_KAKAO_ID'),
      client_secret: env('AUTH_KAKAO_SECRET'),
      redirect_uri: callbackUrl(req),
      code,
    }),
  });

  if (!tokenResponse.ok) return Response.redirect(`${home}/login?social=error`, 302);
  const token = await tokenResponse.json() as { access_token: string };
  const profileResponse = await fetch('https://kapi.kakao.com/v2/user/me', {
    headers: { Authorization: `Bearer ${token.access_token}` },
  });
  if (!profileResponse.ok) return Response.redirect(`${home}/login?social=error`, 302);

  const profile = await profileResponse.json() as {
    id: number;
    properties?: { nickname?: string };
    kakao_account?: { profile?: { nickname?: string } };
  };
  const name = profile.properties?.nickname ?? profile.kakao_account?.profile?.nickname ?? '카카오 회원';
  const now = Math.floor(Date.now() / 1000);
  const session = await createSession({
    id: `kakao:${profile.id}`,
    name,
    provider: 'kakao',
    roles: ['member'],
    iat: now,
    exp: now + SESSION_MAX_AGE,
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: `${home}/login?social=success`,
      'Set-Cookie': secureCookie(SESSION_COOKIE, session, SESSION_MAX_AGE),
      'Cache-Control': 'no-store',
    },
  });
}

async function getSession(req: Request) {
  const user = await readSession(readCookie(req, SESSION_COOKIE));
  return Response.json({ user }, { headers: { 'Cache-Control': 'no-store' } });
}

function logout(req: Request) {
  const home = new URL(req.url).origin;
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${home}/login`,
      'Set-Cookie': secureCookie(SESSION_COOKIE, '', 0),
      'Cache-Control': 'no-store',
    },
  });
}

export default async (req: Request, _context: Context) => {
  try {
    const path = new URL(req.url).pathname;
    if (path === '/api/auth/kakao/start') return startKakao(req);
    if (path === '/api/auth/callback/kakao') return finishKakao(req);
    if (path === '/api/auth/session') return getSession(req);
    if (path === '/api/auth/logout') return logout(req);
    return new Response('Not found', { status: 404 });
  } catch (error) {
    console.error('Kakao auth error', error);
    return new Response('Authentication service is not available', { status: 500 });
  }
};

export const config: Config = {
  path: [
    '/api/auth/kakao/start',
    '/api/auth/callback/kakao',
    '/api/auth/session',
    '/api/auth/logout',
  ],
};
