import type { ReactNode } from 'react';

import { useAuth } from '../../auth/AuthProvider';
import { premiumPreviewCopy, type PremiumPreviewKey } from '../../data/premiumPreview';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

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
  fallbackHref = '/',
}: {
  previewKey: PremiumPreviewKey;
  children: ReactNode;
  clearPreview?: boolean;
  fallbackHref?: string;
}) {
  const { canAccessPremium } = useAuth();
  const copy = premiumPreviewCopy[previewKey];
  const reviewMode = isDeployPreviewReviewMode();
  const unrestricted = canAccessPremium || reviewMode;

  return (
    <div className={`premium-preview-frame${clearPreview ? ' clear-preview' : ''}${unrestricted ? ' review-clear' : ''}`}>
      {!unrestricted && (
        <div className='premium-preview-floating-notice' role='note' aria-label={copy.status}>
          <h2>프리미엄 회원 전용 공간</h2>
          <BackToPreviousLink fallbackHref={fallbackHref} className='premium-preview-home-link' />
        </div>
      )}
      <div className='premium-preview-content' aria-hidden={!unrestricted}>
        {children}
      </div>
    </div>
  );
}
