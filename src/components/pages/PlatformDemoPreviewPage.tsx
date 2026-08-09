import { useEffect } from 'react';

import { embeddedPlatforms, embeddedPlatformSandbox } from '../../config/embeddedPlatforms';

export function PlatformDemoPreviewPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const previousOverflow = document.body.style.overflow;
    document.title = '캔히로직 IP 전략 플랫폼';
    document.body.style.overflow = 'hidden';

    return () => {
      document.title = previousTitle;
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <main className="platform-subplatform-shell">
      <header className="platform-subplatform-bar">
        <a href="/" aria-label="캔히로직 홈페이지로 돌아가기">← 캔히로직</a>
        <strong>KENHEELOGIC IP STRATEGY PLATFORM</strong>
        <span>하위 플랫폼</span>
      </header>
      <iframe
        src={embeddedPlatforms.ipStrategy}
        title="캔히로직 IP 전략 플랫폼"
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox={embeddedPlatformSandbox}
      />
    </main>
  );
}
