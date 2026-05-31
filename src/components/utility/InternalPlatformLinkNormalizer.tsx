import { useEffect } from 'react';

const targetPath = '/premium/ip-strategy-platform';

export function InternalPlatformLinkNormalizer() {
  useEffect(() => {
    const normalizeLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href="/premium/platform-demo"]').forEach((link) => {
        link.setAttribute('href', targetPath);

        if (link.textContent?.includes('플랫폼 시연 보기')) {
          link.textContent = link.textContent.replace('플랫폼 시연 보기', 'IP 전략 플랫폼 보기');
        }
      });
    };

    normalizeLinks();

    const observer = new MutationObserver(normalizeLinks);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
