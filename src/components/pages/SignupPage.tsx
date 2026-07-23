import { useState, type FormEvent } from 'react';
import { getAuthErrorMessage, useAuth } from '../../auth/AuthProvider';

export function SignupPage() {
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const [emailOpen, setEmailOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmation: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.password !== form.confirmation) {
      setMessage('비밀번호가 서로 일치하지 않습니다.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      await signUpWithEmail(form.name, form.email, form.password);
      setMessage('가입 확인 이메일을 보냈습니다. 이메일의 링크를 눌러 가입을 완료해 주세요.');
    } catch (error) {
      setMessage(getAuthErrorMessage(error, '회원가입 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'));
    } finally {
      setBusy(false);
    }
  }

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <main className="auth-compact-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">KENHEELOGIC</a>
      <section className="auth-compact-card" aria-labelledby="signup-title">
        <h1 id="signup-title">캔히로직 회원가입</h1>
        <p>원하는 가입 방법을 선택하세요.</p>

        <div className="auth-social-stack">
          <button className="auth-social-button google" type="button" onClick={signInWithGoogle} disabled={busy}>
            <span className="auth-provider-icon google-icon">G</span><span>Google 계정으로 가입</span>
          </button>
          <button className="auth-social-button kakao pending" type="button" onClick={() => setMessage('카카오 가입은 개발자 앱 연결 후 활성화됩니다.')}>
            <span className="auth-provider-icon kakao-icon" aria-hidden="true">●</span><span>카카오로 가입</span><small>연결 준비 중</small>
          </button>
          <button className="auth-social-button naver pending" type="button" onClick={() => setMessage('네이버 가입은 개발자 앱 연결 후 활성화됩니다.')}>
            <span className="auth-provider-icon naver-icon">N</span><span>네이버로 가입</span><small>연결 준비 중</small>
          </button>
          <button className="auth-social-button email" type="button" onClick={() => { setEmailOpen(!emailOpen); setMessage(''); }}>
            <span className="auth-provider-icon email-icon">@</span><span>이메일로 가입</span>
          </button>
        </div>

        {emailOpen && (
          <form className="auth-inline-form" onSubmit={handleSubmit}>
            <label>이름<input value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required /></label>
            <label>이메일<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" required /></label>
            <label>비밀번호<input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} autoComplete="new-password" minLength={8} required /></label>
            <label>비밀번호 확인<input type="password" value={form.confirmation} onChange={(e) => update('confirmation', e.target.value)} autoComplete="new-password" minLength={8} required /></label>
            <label className="auth-consent"><input type="checkbox" required /><span>회원가입과 개인정보 처리 안내를 확인했습니다.</span></label>
            <button className="auth-submit-button" type="submit" disabled={busy}>{busy ? '처리 중…' : '회원가입'}</button>
          </form>
        )}
        {message && <p className="auth-status" role="status">{message}</p>}
        <div className="auth-card-footer">이미 회원이신가요? <a href="/login">로그인</a></div>
      </section>
    </main>
  );
}