import { useState, type FormEvent } from 'react';
import { getAuthErrorMessage, useAuth } from '../../auth/AuthProvider';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function SignupPage() {
  const { signUpWithEmail, signInWithGoogle } = useAuth();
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
      setMessage('가입 확인 이메일을 보냈습니다. 이메일의 확인 링크를 눌러 가입을 완료해 주세요.');
    } catch (error) {
      setMessage(getAuthErrorMessage(error, '회원가입 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'));
    } finally {
      setBusy(false);
    }
  }

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-single-layout" aria-labelledby="signup-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/">← 홈으로 돌아가기</a>
            <p className="eyebrow">KENHEELOGIC MEMBERSHIP</p>
            <h1 id="signup-title">회원가입</h1>
            <p className="premium-ip-lead">일반회원으로 가입한 뒤 관리자의 확인을 거쳐 프리미엄 회원으로 전환됩니다.</p>

            <button className="auth-action-button google" type="button" onClick={signInWithGoogle} disabled={busy}>Google로 가입하기</button>
            <div className="auth-provider-grid" aria-label="추가 소셜 로그인">
              <button className="auth-action-button provider-coming" type="button" disabled>네이버 <small>연결 준비 중</small></button>
              <button className="auth-action-button provider-coming" type="button" disabled>카카오 <small>연결 준비 중</small></button>
            </div>
            <div className="auth-divider"><span>또는 이메일</span></div>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label>이름<input value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required /></label>
              <label>이메일<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" required /></label>
              <label>비밀번호<input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} autoComplete="new-password" minLength={8} required /></label>
              <label>비밀번호 확인<input type="password" value={form.confirmation} onChange={(e) => update('confirmation', e.target.value)} autoComplete="new-password" minLength={8} required /></label>
              <label className="auth-consent"><input type="checkbox" required /> <span>회원가입과 개인정보 처리 안내를 확인했습니다.</span></label>
              <button className="auth-action-button primary" type="submit" disabled={busy}>{busy ? '처리 중…' : '이메일로 회원가입'}</button>
            </form>
            {message && <p className="auth-status" role="status">{message}</p>}
            <a className="auth-action-link secondary" href="/login">이미 회원이신가요? 로그인 →</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}