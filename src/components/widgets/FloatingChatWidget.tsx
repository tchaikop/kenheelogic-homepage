import { FormEvent, useState } from 'react';
import { chatWidget } from '../../data/chatWidget';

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
              placeholder={chatWidget.placeholder}
              rows={3}
            />
            <button className="button primary" type="submit">
              {chatWidget.submitLabel}
            </button>
          </form>
          {notice ? <p className="chat-notice" role="status">{notice}</p> : null}
        </div>
      ) : null}
      <button className="chat-toggle" type="button" onClick={() => setIsOpen((current) => !current)}>
        {chatWidget.closedLabel}
      </button>
    </aside>
  );
}
