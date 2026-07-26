import { useAuth } from '../../auth/AuthProvider';
import { siteInfo } from '../../data/site';

export function Header() {
  const { user, loading, isAdmin, isPremium, signOut } = useAuth();
  const roleLabel = isAdmin ? '관리자' : isPremium ? '프리미엄 회원' : '일반회원';
  const displayName = user?.name || user?.email || '회원';
  const initial = displayName.trim().charAt(0).toUpperCase();

  return (
    <header className="site-header">
      <a className="brand" href="/#top" aria-label="KenheeLogic home">
        <span className="brand-mark">KL</span>
        <span><strong>{siteInfo.brandNameKo}</strong><small>{siteInfo.brandNameEn}</small></span>
      </a>
      <div className="site-header-actions">
        <nav className="site-nav" aria-label="주요 메뉴">
          {siteInfo.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="auth-nav" aria-label="회원 메뉴">
          {loading ? (
            <span className="auth-nav-loading">회원 확인 중</span>
          ) : user ? (
            <>
              <span className={`auth-member-chip${isAdmin ? ' admin' : ''}`}>
                <span className="auth-member-avatar" aria-hidden="true">{initial}</span>
                <span className="auth-member-copy"><strong>{displayName}</strong><small>{roleLabel}</small></span>
              </span>
              <button className="auth-logout-button" type="button" onClick={() => void signOut()}>로그아웃</button>
            </>
          ) : (
            <>
              <a className="auth-login-link" href="/login">로그인</a>
              <a className="auth-nav-primary" href="/signup">회원가입</a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
