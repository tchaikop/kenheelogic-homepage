import type { MemberRole } from '../data/access';

export type MemberSession = {
  role: MemberRole;
  label: string;
};

const SESSION_KEY = 'kenheelogic-member-session';

const defaultSession: MemberSession = {
  role: 'guest',
  label: '비회원',
};

export function getMemberSession(): MemberSession {
  if (typeof window === 'undefined') {
    return defaultSession;
  }

  const rawSession = window.localStorage.getItem(SESSION_KEY);

  if (!rawSession) {
    return defaultSession;
  }

  try {
    const parsedSession = JSON.parse(rawSession) as Partial<MemberSession>;

    if (parsedSession.role === 'free' || parsedSession.role === 'premium' || parsedSession.role === 'admin') {
      return {
        role: parsedSession.role,
        label: parsedSession.label || '회원',
      };
    }

    return defaultSession;
  } catch {
    return defaultSession;
  }
}

export function setMemberSession(role: Exclude<MemberRole, 'guest'>) {
  if (typeof window === 'undefined') {
    return;
  }

  const labels: Record<Exclude<MemberRole, 'guest'>, string> = {
    free: '무료회원',
    premium: '프리미엄 회원',
    admin: '관리자',
  };

  window.localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      role,
      label: labels[role],
    }),
  );

  window.location.href = '/';
}

export function clearMemberSession() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
  window.location.href = '/';
}
