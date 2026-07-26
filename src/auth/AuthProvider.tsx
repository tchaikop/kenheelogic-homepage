import {
  AuthError,
  getUser,
  handleAuthCallback,
  login,
  logout,
  oauthLogin,
  onAuthChange,
  requestPasswordRecovery,
  signup,
  updateUser,
  type User,
} from '@netlify/identity';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type SocialUser = {
  id: string;
  name: string;
  email?: string;
  roles: string[];
  provider: 'kakao' | 'naver';
};

type AppUser = User | SocialUser;

type AuthContextValue = {
  user: AppUser | null;
  loading: boolean;
  isAdmin: boolean;
  isPremium: boolean;
  canAccessPremium: boolean;
  signInWithEmail: (email: string, password: string) => Promise<User>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<User>;
  signInWithGoogle: () => never;
  signOut: () => Promise<void>;
  sendPasswordRecovery: (email: string) => Promise<void>;
  setNewPassword: (password: string) => Promise<User>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const ADMIN_GOOGLE_EMAILS = new Set([
  'tchaikovsky9440@gmail.com',
  '0037rose7471@gmail.com',
]);

function cleanAuthHash() {
  if (!window.location.hash) return;
  window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`);
}

function isSocialUser(user: AppUser | null): user is SocialUser {
  return Boolean(user && 'provider' in user && (user.provider === 'kakao' || user.provider === 'naver'));
}

function isAdministratorIdentity(user: User) {
  const email = user.email?.trim().toLowerCase() ?? '';
  return ADMIN_GOOGLE_EMAILS.has(email);
}

function withAdministratorRole(user: User, roles: string[] = user.roles ?? []): User {
  const verifiedRoles = roles.filter((role) => role !== 'admin');
  if (isAdministratorIdentity(user)) verifiedRoles.push('admin');
  return { ...user, roles: [...new Set(verifiedRoles)] };
}

async function withVerifiedIdentityRoles(user: User): Promise<User> {
  try {
    const response = await fetch('/api/auth/identity-role', {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return withAdministratorRole(user);

    const result = (await response.json()) as { roles?: string[] };
    return withAdministratorRole(user, Array.isArray(result.roles) ? result.roles : []);
  } catch {
    return withAdministratorRole(user);
  }
}

async function getSocialUser(): Promise<SocialUser | null> {
  try {
    const response = await fetch('/api/auth/session', {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { user?: SocialUser | null };
    return data.user ?? null;
  } catch {
    return null;
  }
}

export function getAuthErrorMessage(error: unknown, fallback: string) {
  if (!(error instanceof AuthError)) return fallback;
  if (error.status === 401) return '이메일 또는 비밀번호를 다시 확인해 주세요.';
  if (error.status === 403) return '현재 가입 또는 로그인이 허용되지 않습니다.';
  if (error.status === 422) return '입력한 회원정보를 확인해 주세요. 비밀번호는 8자 이상을 권장합니다.';
  return error.message || fallback;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const callback = await handleAuthCallback();
        if (callback?.type === 'recovery') {
          cleanAuthHash();
          if (window.location.pathname !== '/reset-password') {
            window.location.assign('/reset-password');
            return;
          }
        }

        if (callback) cleanAuthHash();
        const identityUser = callback?.user ?? (await getUser());
        const currentUser = identityUser
          ? await withVerifiedIdentityRoles(identityUser)
          : await getSocialUser();
        if (active) setUser(currentUser);
      } finally {
        if (active) setLoading(false);
      }
    })();

    const unsubscribe = onAuthChange((_event, currentUser) => {
      if (!active) return;
      if (!currentUser) {
        setUser(null);
        return;
      }
      void withVerifiedIdentityRoles(currentUser).then((verifiedUser) => {
        if (active) setUser(verifiedUser);
      });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const roles = user?.roles ?? [];
  const isAdmin = roles.includes('admin');
  const isPremium = roles.includes('premium');

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAdmin,
      isPremium,
      canAccessPremium: isAdmin || isPremium,
      signInWithEmail: async (email, password) => {
        const currentUser = await login(email.trim(), password);
        const verifiedUser = await withVerifiedIdentityRoles(currentUser);
        setUser(verifiedUser);
        return verifiedUser;
      },
      signUpWithEmail: async (name, email, password) => {
        const currentUser = await signup(email.trim(), password, { full_name: name.trim() });
        setUser(currentUser.confirmedAt ? await withVerifiedIdentityRoles(currentUser) : null);
        return currentUser;
      },
      signInWithGoogle: () => oauthLogin('google'),
      signOut: async () => {
        if (isSocialUser(user)) {
          window.location.assign('/api/auth/logout');
          return;
        }
        await logout();
        setUser(null);
      },
      sendPasswordRecovery: async (email) => {
        await requestPasswordRecovery(email.trim());
      },
      setNewPassword: async (password) => {
        const currentUser = await updateUser({ password });
        const verifiedUser = await withVerifiedIdentityRoles(currentUser);
        setUser(verifiedUser);
        return verifiedUser;
      },
    }),
    [isAdmin, isPremium, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
