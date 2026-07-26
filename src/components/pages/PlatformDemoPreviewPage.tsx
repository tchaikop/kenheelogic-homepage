import { useEffect, useMemo } from 'react';

const PRODUCTION_PLATFORM_URL = 'https://kenheelogic-ip-platform.netlify.app/';
const PREVIEW_PLATFORM_URL = 'https://deploy-preview-1--kenheelogic-ip-platform.netlify.app/';

/**
 * The IP strategy platform is an independent application and must never be
 * rendered inside the KenheeLogic homepage. During a Netlify deploy preview we
 * open the platform's approved preview; production uses its own production URL.
 */
export function PlatformDemoPreviewPage() {
  const destination = useMemo(
    () => window.location.hostname.includes('deploy-preview')
      ? PREVIEW_PLATFORM_URL
      : PRODUCTION_PLATFORM_URL,
    [],
  );

  useEffect(() => {
    window.location.replace(destination);
  }, [destination]);

  return (
    <main className="page-shell" aria-live="polite">
      <p>캔히로직 IP 전략 플랫폼으로 이동하고 있습니다.</p>
      <a href={destination}>자동으로 이동하지 않으면 여기를 눌러주세요.</a>
    </main>
  );
}
