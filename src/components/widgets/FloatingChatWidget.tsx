import { FormEvent, useState } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { chatWidget } from '../../data/chatWidget';

function BabyRobotIcon() {
  return (
    <svg className="baby-robot-icon" viewBox="0 0 80 80" role="img" aria-label="문의 로봇">
      <path className="baby-robot-antenna" d="M40 8v8" />
      <circle className="baby-robot-antenna-dot" cx="40" cy="6" r="4" />
      <rect className="baby-robot-ear left" x="8" y="31" width="8" height="16" rx="4" />
      <rect className="baby-robot-ear right" x="64" y="31" width="8" height="16" rx="4" />
      <rect className="baby-robot-head" x="14" y="16" width="52" height="46" rx="20" />
      <circle className="baby-robot-eye" cx="31" cy="38" r="6" />
      <circle className="baby-robot-eye" cx="49" cy="38" r="6" />
      <circle className="baby-robot-eye-shine" cx="29" cy="36" r="1.6" />
      <circle className="baby-robot-eye-shine" cx="47" cy="36" r="1.6" />
      <path className="baby-robot-mouth" d="M34 50c3.2 2.4 8.8 2.4 12 0" />
      <rect className="baby-robot-body" x="27" y="59" width="26" height="12" rx="6" />
      <circle className="baby-robot-core" cx="40" cy="65" r="4" />
    </svg>
  );
}

export function FloatingChatWidget() {
  const { user, isAdmin, isPremium } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      setNotice(chatWidget.authRequiredMessage);
      return;
    }

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setNotice('문의 내용을 입력해 주세요.');
      return;
    }

    const memberRole = isAdmin ? '관리자' : isPremium ? '프리미엄회원' : '일반회원';
    const memberEmail = user.email ?? '이메일 미제공 회원';

    setIsSending(true);
    setNotice('');

    try {
      const body = new URLSearchParams({
        'form-name': 'member-contact',
        subject: '[캔히로직 상담 문의] 로봇 문의 접수',
        member: memberEmail,
        role: memberRole,
        message: trimmedMessage,
        page: window.location.href,
      });

      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) throw new Error('Form submission failed');

      setMessage('');
      setNotice(chatWidget.successMessage);
    } catch {
      setNotice(chatWidget.errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <aside className="floating-chat" aria-label={chatWidget.title}>
      {isOpen ? (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <strong>{chatWidget.title}</strong>
              <p>{user ? chatWidget.description : chatWidget.authRequiredMessage}</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="문의 위젯 닫기">
              ×
            </button>
          </div>
          <form
            name="member-contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="member-contact" />
            <input type="hidden" name="subject" value="[캔히로직 상담 문의] 로봇 문의 접수" />
            <input type="hidden" name="member" value={user?.email ?? ''} />
            <input type="hidden" name="role" value={isAdmin ? '관리자' : isPremium ? '프리미엄회원' : '일반회원'} />
            <input type="hidden" name="page" value={typeof window === 'undefined' ? '' : window.location.href} />
            <p hidden>
              <label>
                입력하지 마세요.
                <input name="bot-field" />
              </label>
            </p>
            <textarea
              name="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={3}
              placeholder={chatWidget.inputHint}
              disabled={!user || isSending}
              required
            />
            <button className="button primary" type="submit" disabled={!user || isSending}>
              {isSending ? chatWidget.sendingLabel : chatWidget.submitLabel}
            </button>
          </form>
          {notice ? <p className="chat-notice" role="status">{notice}</p> : null}
        </div>
      ) : null}
      <button
        className="chat-toggle robot-chat-toggle"
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="상담 문의 열기"
      >
        <BabyRobotIcon />
      </button>
    </aside>
  );
}
