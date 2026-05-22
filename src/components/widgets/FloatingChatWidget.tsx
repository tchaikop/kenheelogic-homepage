import { FormEvent, useState } from 'react';
import { chatWidget } from '../../data/chatWidget';

function BabyRobotIcon() {
  return (
    <svg className="baby-robot-icon" viewBox="0 0 72 72" role="img" aria-label="문의 로봇">
      <defs>
        <linearGradient id="robotBodyGlow" x1="18" x2="56" y1="12" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="0.58" stopColor="#dfe8f2" />
          <stop offset="1" stopColor="#aeb9c8" />
        </linearGradient>
        <radialGradient id="robotCoreGlow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#9cf3ff" />
          <stop offset="1" stopColor="#42d7ff" stopOpacity="0.08" />
        </radialGradient>
      </defs>
      <path className="baby-robot-antenna" d="M36 9v5" />
      <circle className="baby-robot-antenna-dot" cx="36" cy="7" r="3" />
      <rect className="baby-robot-head" x="18" y="14" width="36" height="28" rx="16" />
      <circle className="baby-robot-eye" cx="30" cy="29" r="4.8" />
      <circle className="baby-robot-eye" cx="43" cy="29" r="4.8" />
      <path className="baby-robot-mouth" d="M33 36c2 1.2 4.8 1.2 6.8 0" />
      <path className="baby-robot-ear" d="M17 27h-3m44 0h-3" />
      <path className="baby-robot-arm" d="M19 47c-5 1-8 4-9 8" />
      <path className="baby-robot-arm" d="M53 47c5 1 8 4 9 8" />
      <rect className="baby-robot-body" x="23" y="43" width="27" height="19" rx="10" />
      <circle className="baby-robot-core" cx="36.5" cy="52.5" r="6.5" />
      <path className="baby-robot-leg" d="M29 62v4m15-4v4" />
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
