import { FormEvent, useState } from 'react';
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
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(chatWidget.authRequiredMessage);
  };

  return (
    <aside className="floating-chat" aria-label={chatWidget.title}>
      {isOpen ? (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <strong>{chatWidget.title}</strong>
              <p>{chatWidget.description}</p>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="문의 위젯 닫기">
              ×
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={3}
              placeholder={chatWidget.inputHint}
            />
            <button className="button primary" type="submit">
              {chatWidget.submitLabel}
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
