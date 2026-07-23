import { useState, type FormEvent } from 'react';
import { getAuthErrorMessage, useAuth } from '../../auth/AuthProvider';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function LoginPage() {
  const { user, loading, signInWithEmail, signInWithGoogle, sendPasswordRecovery } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);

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
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-single-layout" aria-labelledby="login-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/">← 홈으로 돌아가기</a>
            <p className="eyebrow">MEMBER ACCESS</p>
            <h1 id="login-title">회원 로그인</h1>
            <p className="premium-ip-lead">회원 계정으로 캔히로직의 서비스를 이용하세요.</p>

            {!loading && user ? (
              <div className="auth-success-box">
                <strong>{user.name || user.email} 님으로 로그인되어 있습니다.</strong>
                <a className="auth-action-link primary" href="/">홈으로 이동 →</a>
              </div>
            ) : (
              <>
                <button className="auth-action-button google" type="button" onClick={signInWithGoogle} disabled={busy}>
                  Google로 계속하기
                </button>
                <div className="auth-divider"><span>또는 이메일</span></div>
                <form className="auth-form" onSubmit={handleSubmit}>
                  <label>이메일<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                  {!recoveryMode && <label>비밀번호<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>}
                  <button className="auth-action-button primary" type="submit" disabled={busy}>
                    {busy ? '처리 중…' : recoveryMode ? '재설정 이메일 보내기' : '이메일로 로그인'}
                  </button>
                </form>
                {message && <p className="auth-status" role="status">{message}</p>}
                <button className="auth-text-button" type="button" onClick={() => { setRecoveryMode(!recoveryMode); setMessage(''); }}>
                  {recoveryMode ? '로그인으로 돌아가기' : '비밀번호를 잊으셨나요?'}
                </button>
                <a className="auth-action-link secondary" href="/signup">아직 회원이 아니신가요? 회원가입 →</a>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}