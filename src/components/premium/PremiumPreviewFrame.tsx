import type { ReactNode } from 'react';

import { premiumPreviewCopy, type PremiumPreviewKey } from '../../data/premiumPreview';

export function PremiumPreviewFrame({
  previewKey,
  children,
  clearPreview = false,
}: {
  previewKey: PremiumPreviewKey;
  children: ReactNode;
  clearPreview?: boolean;
}) {
  const copy = premiumPreviewCopy[previewKey];

  return (
    <div className={`premium-preview-frame${clearPreview ? ' clear-preview' : ''}`}>
      <div className="premium-preview-banner" role="note">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
          <span>{copy.status}</span>
        </div>
        <a href="/" className="premium-preview-home-link">
          홈으로 돌아가기
        </a>
      </div>
      <div className="premium-preview-content" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}