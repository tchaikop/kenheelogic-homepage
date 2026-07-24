import type { Config, Context } from '@netlify/functions';

const SESSION_COOKIE = 'kenheelogic_social_session';
const STATE_COOKIE = 'kenheelogic_naver_state';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function env(name: string) {
  const value = Netlify.env.get(name);
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

function socialError(home: string, reason: string) {
  const target = new URL('/login', home);
  target.searchParams.set('social', 'error');
  target.searchParams.set('provider', 'naver');
  target.searchParams.set('reason', reason);
  return Response.redirect(target, 302);
}

function encodeBase64Url(value: string | Uint8Array) {
  const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value;
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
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
  return `${new URL(req.url).origin}/api/auth/callback/naver`;
}

async function startNaver(req: Request) {
  // Confirm the shared signing key before redirecting the visitor to Naver.
  env('AUTH_SESSION_SECRET');
  const state = crypto.randomUUID();
  const target = new URL('https://nid.naver.com/oauth2.0/authorize');
  target.searchParams.set('response_type', 'code');
  target.searchParams.set('client_id', env('AUTH_NAVER_ID'));
  target.searchParams.set('redirect_uri', callbackUrl(req));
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

async function finishNaver(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const savedState = readCookie(req, STATE_COOKIE);
  const home = url.origin;

  if (!code || !state || state !== savedState) {
    return socialError(home, 'state');
  }

  const tokenUrl = new URL('https://nid.naver.com/oauth2.0/token');
  tokenUrl.searchParams.set('grant_type', 'authorization_code');
  tokenUrl.searchParams.set('client_id', env('AUTH_NAVER_ID'));
  tokenUrl.searchParams.set('client_secret', env('AUTH_NAVER_SECRET'));
  tokenUrl.searchParams.set('code', code);
  tokenUrl.searchParams.set('state', state);

  const tokenResponse = await fetch(tokenUrl, { method: 'POST' });
  const token = await tokenResponse.json() as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };
  if (!tokenResponse.ok || !token.access_token || token.error) {
    console.error('Naver token exchange failed', {
      status: tokenResponse.status,
      error: token.error,
      description: token.error_description,
    });
    return socialError(home, 'token');
  }

  const profileResponse = await fetch('https://openapi.naver.com/v1/nid/me', {
    headers: { Authorization: `Bearer ${token.access_token}` },
  });
  if (!profileResponse.ok) {
    console.error('Naver profile request failed', { status: profileResponse.status });
    return socialError(home, 'profile');
  }

  const profile = await profileResponse.json() as {
    resultcode: string;
    response?: { id?: string; name?: string; email?: string; nickname?: string };
  };
  const member = profile.response;
  if (profile.resultcode !== '00' || !member?.id) {
    return socialError(home, 'profile-data');
  }

  const now = Math.floor(Date.now() / 1000);
  const session = await createSession({
    id: `naver:${member.id}`,
    name: member.name ?? member.nickname ?? '네이버 회원',
    email: member.email ?? '',
    provider: 'naver',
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

export default async (req: Request, _context: Context) => {
  try {
    const path = new URL(req.url).pathname;
    if (path === '/api/auth/naver/start') return await startNaver(req);
    if (path === '/api/auth/callback/naver') return await finishNaver(req);
    return new Response('Not found', { status: 404 });
  } catch (error) {
    console.error('Naver auth error', error);
    const home = new URL(req.url).origin;
    const message = error instanceof Error ? error.message : '';
    let reason = 'unexpected';
    if (message.includes('AUTH_NAVER_ID')) reason = 'config-naver-id';
    if (message.includes('AUTH_NAVER_SECRET')) reason = 'config-naver-secret';
    if (message.includes('AUTH_SESSION_SECRET')) reason = 'config-session-secret';
    return socialError(home, reason);
  }
};

export const config: Config = {
  path: [
    '/api/auth/naver/start',
    '/api/auth/callback/naver',
  ],
};
