import type { ReactNode } from 'react';
import { canAccessRole } from '../../data/access';
import { protectedAreas, type ProtectedAreaKey } from '../../data/protectedAreas';
import { getMemberSession } from '../../lib/memberSession';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function AccessGate({ area, children }: { area: ProtectedAreaKey; children: ReactNode }) {
  const session = getMemberSession();
  const policy = protectedAreas[area];

  if (canAccessRole(session.role, policy.requiredRole)) {
    return <>{children}</>;
  }

  return (
    <div className="page-shell premium-ip-page access-lock-page" id="top">
      <Header />
      <main>
        <section className="section access-lock-section">
          <div className="access-lock-panel">
            <p className="eyebrow">{policy.eyebrow}</p>
            <h1>{policy.title}</h1>
            <p>{policy.description}</p>
            <div className="access-lock-meta">
              <span>현재 상태: {session.label}</span>
              <span>필요 권한: {policy.allowedSummary}</span>
            </div>
            <div className="access-lock-actions">
              <a className="auth-action-link" href="/login">로그인</a>
              <a className="auth-action-link secondary" href="/membership/checkout">멤버십</a>
              <a className="auth-action-link secondary" href="/">홈</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
