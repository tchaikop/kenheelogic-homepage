import { useEffect } from 'react';

const LAB_SOURCE = 'https://tchaikop-strategic-ip-lab.tchaikop.chatgpt.site';
const LAB_URL = 'https://kenheelogic.com/strategic-ip-lab';
const LAB_TITLE = '차이콥 전략 IP연구소 | 캔히로직 전략 IP 연구조직';
const LAB_DESCRIPTION = '차이콥 전략 IP연구소는 산업문제 발굴, 특허망 분석, 권리화 설계와 사업화 방향을 연구하는 캔히로직 산하 디지털 전략 IP 연구조직입니다.';
const LAB_IMAGE = `${LAB_SOURCE}/assets/lab-building.png`;

const labStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ResearchOrganization',
      '@id': `${LAB_URL}#organization`,
      name: '차이콥 전략 IP연구소',
      alternateName: 'Tchaikop Strategic IP Lab',
      url: LAB_URL,
      parentOrganization: { '@id': 'https://kenheelogic.com/#organization' },
      description: LAB_DESCRIPTION,
      knowsAbout: ['산업문제 발굴', '특허망 분석', '특허 공백 분석', '특허 명세서 자동화', '전략 IP 포트폴리오', 'IP 사업화'],
    },
    {
      '@type': 'WebPage',
      '@id': `${LAB_URL}#webpage`,
      url: LAB_URL,
      name: LAB_TITLE,
      description: LAB_DESCRIPTION,
      isPartOf: { '@id': 'https://kenheelogic.com/#website' },
      about: { '@id': `${LAB_URL}#organization` },
      primaryImageOfPage: { '@type': 'ImageObject', url: LAB_IMAGE },
      inLanguage: 'ko-KR',
    },
  ],
};

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!element) {
    element = selector.startsWith('link') ? document.createElement('link') : document.createElement('meta');
    if (selector.includes('canonical')) (element as HTMLLinkElement).rel = 'canonical';
    const name = selector.match(/name="([^"]+)"/)?.[1];
    const property = selector.match(/property="([^"]+)"/)?.[1];
    if (name) (element as HTMLMetaElement).name = name;
    if (property) (element as HTMLMetaElement).setAttribute('property', property);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function StrategicIpLabPage() {
  useEffect(() => {
    document.title = LAB_TITLE;
    setMeta('meta[name="description"]', 'content', LAB_DESCRIPTION);
    setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large');
    setMeta('link[rel="canonical"]', 'href', LAB_URL);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[property="og:title"]', 'content', LAB_TITLE);
    setMeta('meta[property="og:description"]', 'content', LAB_DESCRIPTION);
    setMeta('meta[property="og:url"]', 'content', LAB_URL);
    setMeta('meta[property="og:image"]', 'content', LAB_IMAGE);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', LAB_TITLE);
    setMeta('meta[name="twitter:description"]', 'content', LAB_DESCRIPTION);
    setMeta('meta[name="twitter:image"]', 'content', LAB_IMAGE);
  }, []);

  return (
    <main className='strategic-ip-lab-page'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(labStructuredData) }} />
      <header className='strategic-ip-lab-proxy-header'>
        <a href='/' aria-label='캔히로직 본사로 돌아가기'>← 캔히로직 본사로 돌아가기</a>
        <div>
          <b>차이콥 전략 IP연구소</b>
          <span>KENHEELOGIC · STRATEGIC IP INSTITUTE</span>
        </div>
        <span>kenheelogic.com/strategic-ip-lab</span>
      </header>
      <iframe
        src={LAB_SOURCE}
        title='차이콥 전략 IP연구소'
        loading='eager'
        allow='fullscreen; picture-in-picture'
      />
    </main>
  );
}
