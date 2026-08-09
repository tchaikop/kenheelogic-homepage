import { embeddedPlatforms, embeddedPlatformSandbox } from '../../config/embeddedPlatforms';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function GoldIpCommercializationPage() {
  return (
    <main className="gold-case-fullscreen-page" aria-label="캔히로직 첫 사업화 사례 플랫폼">
      <iframe
        src={embeddedPlatforms.gold}
        title="캔히로직 첫 사업화 사례 플랫폼"
        loading="eager"
        allow="fullscreen"
        sandbox={embeddedPlatformSandbox}
      />
      <BackToPreviousLink fallbackHref="/#company" className="gold-case-floating-back-link">
        KenheeLogic 홈으로 돌아가기
      </BackToPreviousLink>
    </main>
  );
}
