import { useEffect } from 'react';

const targetPath = '/premium/ip-strategy-platform';

function normalizePlatformLinks() {
  document.querySelectorAll<HTMLAnchorElement>('a[href="/premium/platform-demo"]').forEach((link) => {
    link.setAttribute('href', targetPath);

    const cta = link.querySelector('strong');
    if (cta?.textContent?.includes('플랫폼 시연 보기')) {
      cta.textContent = 'IP 전략 플랫폼 보기 →';
      return;
    }

    if (link.textContent?.trim() === '플랫폼 시연 보기 →') {
      link.textContent = 'IP 전략 플랫폼 보기 →';
    }
  });
}

function addBottomReturnBox() {
  if (window.location.pathname !== '/premium/alley-patent-strategy') return;
  if (document.querySelector('.alley-bottom-return-box')) return;

  const main = document.querySelector('main');
  if (!main) return;

  const box = document.createElement('section');
  box.className = 'alley-bottom-return-box';
  box.innerHTML = `
    <div>
      <p>7단계 골목특허 수익화 안내를 모두 확인했습니다.</p>
      <strong>이전 화면으로 돌아가 다른 캔히로직 안내를 이어서 볼 수 있습니다.</strong>
    </div>
    <button type="button">← 이전 화면으로 돌아가기</button>
  `;

  const button = box.querySelector('button');
  button?.addEventListener('click', () => {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
      window.history.back();
      return;
    }

    window.location.href = '/#ip-engine-core';
  });

  main.appendChild(box);
}

export function InternalPlatformLinkNormalizer() {
  useEffect(() => {
    const normalize = () => {
      normalizePlatformLinks();
      addBottomReturnBox();
    };

    normalize();

    const observer = new MutationObserver(normalize);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
