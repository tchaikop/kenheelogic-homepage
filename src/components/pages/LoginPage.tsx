import { useState, type FormEvent } from 'react';
import { getAuthErrorMessage, useAuth } from '../../auth/AuthProvider';

export function LoginPage() {
  const { user, loading, signInWithEmail, signInWithGoogle, sendPasswordRecovery } = useAuth();
  const [emailOpen, setEmailOpen] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      if (recoveryMode) {
        await sendPasswordRecovery(email);
        setMessage('비밀번호 재설정 안내를 이메일로 보냈습니다.');
      } else {
        await signInWithEmail(email, password);
        window.location.assign('/');
      }
    } catch (error) {
      setMessage(getAuthErrorMessage(error, '처리 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-compact-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">KENHEELOGIC</a>
      <section className="auth-compact-card" aria-labelledby="login-title">
        <h1 id="login-title">캔히로직 로그인</h1>
        <p>로그인하여 회원 전용 서비스를 이용하세요.</p>

        {!loading && user ? (
          <div className="auth-success-box">
            <strong>{user.name || user.email} 님으로 로그인되어 있습니다.</strong>
            <a className="auth-link-button" href="/">홈으로 이동</a>
          </div>
        ) : (
          <>
            <div className="auth-social-stack">
              <button className="auth-social-button google" type="button" onClick={signInWithGoogle} disabled={busy}>
                <span className="auth-provider-icon google-icon">G</span><span>Google 계정으로 로그인</span>
              </button>
              <button className="auth-social-button kakao pending" type="button" onClick={() => setMessage('카카오 로그인은 개발자 앱 연결 후 활성화됩니다.')}>
                <span className="auth-provider-icon kakao-icon" aria-hidden="true">●</span><span>카카오 로그인</span><small>연결 준비 중</small>
              </button>
              <button className="auth-social-button naver pending" type="button" onClick={() => setMessage('네이버 로그인은 개발자 앱 연결 후 활성화됩니다.')}>
                <span className="auth-provider-icon naver-icon">N</span><span>네이버 로그인</span><small>연결 준비 중</small>
              </button>
              <button className="auth-social-button email" type="button" onClick={() => { setEmailOpen(!emailOpen); setRecoveryMode(false); setMessage(''); }}>
                <span className="auth-provider-icon email-icon">@</span><span>이메일로 로그인</span>
              </button>
            </div>

            {emailOpen && (
              <form className="auth-inline-form" onSubmit={handleSubmit}>
                <label>이메일<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                {!recoveryMode && <label>비밀번호<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>}
                <button className="auth-submit-button" type="submit" disabled={busy}>{busy ? '처리 중…' : recoveryMode ? '재설정 이메일 보내기' : '로그인'}</button>
                <button className="auth-text-button" type="button" onClick={() => { setRecoveryMode(!recoveryMode); setMessage(''); }}>
                  {recoveryMode ? '로그인으로 돌아가기' : '비밀번호 찾기'}
                </button>
              </form>
            )}
            {message && <p className="auth-status" role="status">{message}</p>}
            <div className="auth-card-footer">아직 회원이 아니신가요? <a href="/signup">회원가입</a></div>
          </>
        )}
      </section>
    </main>
  );
}