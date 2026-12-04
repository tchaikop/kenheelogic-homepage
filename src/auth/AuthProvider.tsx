import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AppUser = {
  id: string;
  username: string;
  name: string;
  email: string;
  roles: string[];
  user_metadata?: {
    full_name?: string;
  };
};

type AuthContextValue = {
  user: AppUser | null;
  loading: boolean;
  isAdmin: boolean;
  isPremium: boolean;
  canAccessPremium: boolean;
  signInWithEmail: (
    usernameOrEmail: string,
    password: string,
  ) => Promise<AppUser>;
  signUpWithEmail: (
    name: string,
    email: string,
    password: string,
    extra?: { username?: string; code?: string },
  ) => Promise<AppUser>;
  signInWithGoogle: () => void;
  signInWithKakao: () => void;
  signInWithNaver: () => void;
  signOut: () => Promise<void>;
  sendPasswordRecovery: (email: string) => Promise<void>;
  setNewPassword: (
    password: string,
    extra?: { email?: string; code?: string },
  ) => Promise<AppUser>;
};

const STORAGE_KEY = "kenheelogic_auth_user";
const AuthContext = createContext<AuthContextValue | null>(null);

export class BackendAuthError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function getAuthErrorMessage(error: unknown, fallback: string) {
  if (error instanceof BackendAuthError) {
    return error.message || fallback;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

function mapServerUser(data: Record<string, unknown>): AppUser {
  const username = String(data.username ?? "");
  const nickname = String(data.nickname ?? username);
  const email = String(data.email ?? "");
  const rawRole = String(data.role ?? "USER").toUpperCase();
  const roles = rawRole === "ADMIN" ? ["admin", "user"] : ["user"];

  return {
    id: String(data.id ?? username),
    username,
    name: nickname,
    email,
    roles,
    user_metadata: { full_name: nickname },
  };
}

function saveStoredUser(appUser: AppUser | null) {
  try {
    if (appUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function loadStoredUser(): AppUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AppUser;
  } catch {
    return null;
  }
}

async function fetchCurrentUser(): Promise<AppUser | null> {
  try {
    const response = await fetch("/api/auth/me", {
      credentials: "include",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as Record<string, unknown>;
    if (!data.authenticated) return null;
    return mapServerUser(data);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => loadStoredUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("oauthSuccess") === "true") {
          const oauthUser = mapServerUser({
            username: params.get("username") ?? "",
            nickname: params.get("nickname") ?? "회원",
            email: params.get("email") ?? "",
            role: params.get("role") ?? "USER",
          });
          saveStoredUser(oauthUser);
          if (active) setUser(oauthUser);

          params.delete("oauthSuccess");
          params.delete("username");
          params.delete("nickname");
          params.delete("email");
          params.delete("role");
          const cleanQuery = params.toString();
          const cleanUrl =
            window.location.pathname + (cleanQuery ? `?${cleanQuery}` : "");
          window.history.replaceState({}, "", cleanUrl);
          return;
        }

        const currentUser = await fetchCurrentUser();
        if (currentUser) {
          saveStoredUser(currentUser);
          if (active) setUser(currentUser);
        } else {
          const cached = loadStoredUser();
          if (active) setUser(cached);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const roles = user?.roles ?? [];
  const isAdmin = roles.includes("admin");
  const isPremium = roles.includes("premium");

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAdmin,
      isPremium,
      canAccessPremium: isAdmin || isPremium,
      signInWithEmail: async (usernameOrEmail, password) => {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ username: usernameOrEmail.trim(), password }),
        });
        const data = (await response.json().catch(() => ({}))) as Record<
          string,
          unknown
        >;
        if (!response.ok) {
          throw new BackendAuthError(
            response.status,
            String(
              data.message ?? "아이디 또는 비밀번호를 다시 확인해 주세요.",
            ),
          );
        }
        const me = (await fetchCurrentUser()) ?? mapServerUser(data);
        saveStoredUser(me);
        setUser(me);
        return me;
      },
      signUpWithEmail: async (name, email, password, extra) => {
        const response = await fetch("/api/auth/signup", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            username: (extra?.username ?? email.split("@")[0]).trim(),
            nickname: name.trim(),
            email: email.trim(),
            password,
            code: (extra?.code ?? "").trim(),
          }),
        });
        const data = (await response.json().catch(() => ({}))) as Record<
          string,
          unknown
        >;
        if (!response.ok) {
          throw new BackendAuthError(
            response.status,
            String(data.message ?? "회원가입 처리 중 오류가 발생했습니다."),
          );
        }
        return mapServerUser({
          username: extra?.username ?? email,
          nickname: name,
          email,
          role: "USER",
        });
      },
      signInWithGoogle: () => {
        window.location.assign("/oauth2/authorization/google");
      },
      signInWithKakao: () => {
        window.location.assign("/oauth2/authorization/kakao");
      },
      signInWithNaver: () => {
        window.location.assign("/oauth2/authorization/naver");
      },
      signOut: async () => {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        }).catch(() => undefined);
        saveStoredUser(null);
        setUser(null);
      },
      sendPasswordRecovery: async (email) => {
        const response = await fetch("/api/auth/send-code", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email: email.trim(), type: "RESET" }),
        });
        const data = (await response.json().catch(() => ({}))) as Record<
          string,
          unknown
        >;
        if (!response.ok) {
          throw new BackendAuthError(
            response.status,
            String(data.message ?? "인증번호 발송에 실패했습니다."),
          );
        }
      },
      setNewPassword: async (password, extra) => {
        const response = await fetch("/api/auth/reset-password", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: (extra?.email ?? "").trim(),
            code: (extra?.code ?? "").trim(),
            newPassword: password,
          }),
        });
        const data = (await response.json().catch(() => ({}))) as Record<
          string,
          unknown
        >;
        if (!response.ok) {
          throw new BackendAuthError(
            response.status,
            String(data.message ?? "비밀번호 변경에 실패했습니다."),
          );
        }
        return (
          user ?? {
            id: "",
            username: extra?.email ?? "",
            name: extra?.email ?? "",
            email: extra?.email ?? "",
            roles: ["user"],
          }
        );
      },
    }),
    [isAdmin, isPremium, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
