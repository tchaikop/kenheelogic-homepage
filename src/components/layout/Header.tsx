import { useAuth } from '../../auth/AuthProvider';
import { siteInfo } from '../../data/site';

export function Header() {
  const { user, loading, isAdmin, isPremium, signOut } = useAuth();
  const roleLabel = isAdmin ? '관리자' : isPremium ? '프리미엄 회원' : '일반회원';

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
          {loading ? <span className="auth-nav-status">회원 확인 중</span> : user ? (
            <>
              <span className="auth-nav-status"><strong>{user.name || user.email}</strong><small>{roleLabel}</small></span>
              <button type="button" onClick={() => void signOut()}>로그아웃</button>
            </>
          ) : (
            <>
              <a href="/login">로그인</a>
              <a className="auth-nav-primary" href="/signup">회원가입</a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}