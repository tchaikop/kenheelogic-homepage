import { useState, type FormEvent } from 'react';
import { getAuthErrorMessage, useAuth } from '../../auth/AuthProvider';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function ResetPasswordPage() {
  const { setNewPassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) {
      setStatus('새 비밀번호는 8자 이상 입력해 주세요.');
      return;
    }
    if (password !== confirmation) {
      setStatus('새 비밀번호가 서로 일치하지 않습니다.');
      return;
    }

    setSubmitting(true);
    setStatus('');
    try {
      await setNewPassword(password);
      setStatus('비밀번호가 변경되었습니다. 로그인 화면으로 이동합니다.');
      window.setTimeout(() => window.location.assign('/login'), 900);
    } catch (error) {
      setStatus(getAuthErrorMessage(error, '비밀번호를 변경하지 못했습니다.'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-single-layout" aria-labelledby="reset-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/login">← 로그인으로 돌아가기</a>
            <p className="eyebrow">Password Reset</p>
            <h1 id="reset-title">새 비밀번호 설정</h1>
            <p className="premium-ip-lead">이메일로 받은 복구 링크를 통해 새로운 비밀번호를 설정합니다.</p>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label>
                새 비밀번호
                <input type="password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required />
              </label>
              <label>
                새 비밀번호 확인
                <input type="password" minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required />
              </label>
              <button className="auth-action-button primary" type="submit" disabled={submitting}>
                {submitting ? '변경 중…' : '비밀번호 변경'}
              </button>
            </form>
            {status && <p className="auth-status" role="status">{status}</p>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
