import type { ReactNode } from 'react';

import { premiumPreviewCopy, type PremiumPreviewKey } from '../../data/premiumPreview';

function isDeployPreviewReviewMode() {
  if (typeof window === 'undefined') {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  const isDeployPreview = window.location.hostname.includes('deploy-preview');

  return isDeployPreview && params.get('review') === 'clear';
}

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
  const reviewMode = isDeployPreviewReviewMode();

  return (
    <div className={`premium-preview-frame${clearPreview ? ' clear-preview' : ''}${reviewMode ? ' review-clear' : ''}`}>
      {!reviewMode && (
        <div className='premium-preview-floating-notice' role='note' aria-label={copy.status}>
          <h2>프리미엄 회원 전용 공간</h2>
          <a href='/' className='premium-preview-home-link'>
            홈으로 돌아가기
          </a>
        </div>
      )}
      <div className='premium-preview-content' aria-hidden={!reviewMode}>
        {children}
      </div>
    </div>
  );
}
