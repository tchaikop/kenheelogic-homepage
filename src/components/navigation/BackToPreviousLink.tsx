import type { ReactNode } from 'react';

function getSameOriginReferrer() {
  if (typeof window === 'undefined' || !document.referrer) {
    return false;
  }

  try {
    return new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}

export function goBackOrFallback(fallbackHref = '/') {
  if (typeof window === 'undefined') {
    return;
  }

  if (getSameOriginReferrer() && window.history.length > 1) {
    window.history.back();
    return;
  }

  window.location.href = fallbackHref;
}

export function BackToPreviousLink({
  fallbackHref = '/',
  className,
  children = '← 이전 화면으로 돌아가기',
}: {
  fallbackHref?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button className={className} type='button' onClick={() => goBackOrFallback(fallbackHref)}>
      {children}
    </button>
  );
}
