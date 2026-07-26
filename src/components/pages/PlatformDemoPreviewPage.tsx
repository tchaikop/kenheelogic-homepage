import { useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

const PLATFORM_URL = 'https://kenheelogic.com/premium/ip-strategy-platform';
const PLATFORM_TITLE = '캔히로직 IP 전략 플랫폼 | 특허 공백 분석·명세서 자동화·IP 수익화';
const PLATFORM_DESCRIPTION = '특허 공백 분석, 특허 포트폴리오, 명세서·청구항 자동화, 등록가능성 검증, 기술이전·특허 매각·라이선싱 자료 준비를 연결하는 캔히로직의 프리미엄 IP 전략 플랫폼입니다.';
const PLATFORM_IMAGE = 'https://kenheelogic.com/og-image.png';

const platformFaq = [
  {
    question: '캔히로직 IP 전략 플랫폼은 무엇인가요?',
    answer: '산업문제와 아이디어를 특허 데이터로 분석해 특허 공백을 찾고, 출원 후보 평가, 특허 명세서와 청구항 자동화, 등록가능성 검증, 기술이전·특허 매각·라이선싱 자료 준비까지 연결하는 캔히로직 하위 플랫폼입니다.',
  },
  {
    question: '특허 공백 분석은 어떻게 활용되나요?',
    answer: '정책자료, 공공발주, 기업출원과 국내외 특허문헌을 비교해 기존 권리가 충분히 채우지 못한 기술영역과 신규 출원 후보를 찾고 특허 포트폴리오의 우선순위를 정하는 데 활용합니다.',
  },
  {
    question: 'IP 수익화와 특허 수익화는 어떻게 준비하나요?',
    answer: '특허의 기술가치와 적용 가능성을 설명하는 비기밀 제안서, 기술거래 자료, 특허 매각 검토자료와 라이선싱 협상자료를 준비해 권리를 사업화 기회로 연결합니다.',
  },
  {
    question: '일반 방문자도 플랫폼을 직접 조작할 수 있나요?',
    answer: '플랫폼의 공개 설명과 자동안내는 누구나 볼 수 있지만 실제 특허 분석, 명세서 생성, 검증과 기술거래 자료 생성 기능의 조작은 캔히로직 프리미엄 회원에게 제공됩니다.',
  },
];

const platformStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PLATFORM_URL}#webpage`,
      url: PLATFORM_URL,
      name: PLATFORM_TITLE,
      description: PLATFORM_DESCRIPTION,
      isPartOf: { '@id': 'https://kenheelogic.com/#website' },
      about: { '@id': `${PLATFORM_URL}#service` },
      inLanguage: 'ko-KR',
    },
    {
      '@type': ['SoftwareApplication', 'Service'],
      '@id': `${PLATFORM_URL}#service`,
      name: '캔히로직 전략 IP 플랫폼',
      alternateName: 'KENHEELOGIC Strategic IP Platform',
      url: PLATFORM_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      serviceType: 'AI 기반 IP 전략, 특허 공백 분석, 특허 명세서 자동화와 IP 수익화 준비',
      provider: { '@id': 'https://kenheelogic.com/#organization' },
      description: PLATFORM_DESCRIPTION,
      audience: {
        '@type': 'Audience',
        audienceType: '기업, 창업자, 연구자, 발명자, IP 담당자 및 프리미엄 회원',
      },
      featureList: [
        '특허 공백 지도와 특허망 분석',
        '특허 후보 랭킹과 출원가치 평가',
        '전략 IP 포트폴리오 설계',
        '특허 명세서와 청구항 생성 지원',
        'AI 자기점검과 규칙 기반 검증',
        '근거원장 기반 판단 추적',
        '기술이전·특허 매각·라이선싱 자료 준비',
      ],
      keywords: [
        'IP 전략 플랫폼',
        '특허 전략 플랫폼',
        '특허 공백 분석',
        'AI 특허 자동화',
        '특허 명세서 자동화',
        '특허 포트폴리오',
        'IP 수익화',
        '특허 수익화',
        'IP 사업화',
        '특허 매각',
        '기술이전',
        '라이선싱',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PLATFORM_URL}#faq`,
      mainEntity: platformFaq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PLATFORM_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '캔히로직', item: 'https://kenheelogic.com/' },
        { '@type': 'ListItem', position: 2, name: 'IP 전략 플랫폼', item: PLATFORM_URL },
      ],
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

export function PlatformDemoPreviewPage() {
  const { canAccessPremium } = useAuth();
  const platformFrameRef = useRef<HTMLIFrameElement | null>(null);
  const platformEmbedUrl = useMemo(
    () => window.location.hostname.includes('deploy-preview')
      ? 'https://deploy-preview-1--kenheelogic-ip-platform.netlify.app/'
      : 'https://kenheelogic-ip-platform.netlify.app/',
    [],
  );
  const platformEmbedOrigin = useMemo(() => new URL(platformEmbedUrl).origin, [platformEmbedUrl]);

  const sendPlatformAccess = () => {
    platformFrameRef.current?.contentWindow?.postMessage(
      { type: 'kenheelogic:premium-access', canAccessPremium },
      platformEmbedOrigin,
    );
  };

  useEffect(() => {
    sendPlatformAccess();
  }, [canAccessPremium, platformEmbedOrigin]);

  useEffect(() => {
    document.title = PLATFORM_TITLE;
    setMeta('meta[name="description"]', 'content', PLATFORM_DESCRIPTION);
    setMeta('meta[name="keywords"]', 'content', '캔히로직, IP 전략, 특허 전략, 지식재산 전략, 특허 공백 분석, 특허망 분석, AI 특허 자동화, 특허 명세서 자동화, 청구항 생성, 등록가능성 분석, 특허 포트폴리오, IP 수익화, 특허 수익화, IP 사업화, 특허 매각, 기술이전, 기술거래, 라이선싱');
    setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1');
    setMeta('link[rel="canonical"]', 'href', PLATFORM_URL);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[property="og:title"]', 'content', PLATFORM_TITLE);
    setMeta('meta[property="og:description"]', 'content', PLATFORM_DESCRIPTION);
    setMeta('meta[property="og:url"]', 'content', PLATFORM_URL);
    setMeta('meta[property="og:image"]', 'content', PLATFORM_IMAGE);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', PLATFORM_TITLE);
    setMeta('meta[name="twitter:description"]', 'content', PLATFORM_DESCRIPTION);
    setMeta('meta[name="twitter:image"]', 'content', PLATFORM_IMAGE);
  }, []);

  return (
    <div className="page-shell premium-ip-page platform-demo-preview-page" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(platformStructuredData) }} />
      <Header />
      <main>
        <section className="platform-demo-stage-section platform-integrated-preview" aria-label="캔히로직 IP 전략 플랫폼 화면">
          <div className="platform-live-preview">
            <iframe
              ref={platformFrameRef}
              src={platformEmbedUrl}
              title="캔히로직 IP 전략 플랫폼"
              loading="eager"
              onLoad={sendPlatformAccess}
            />
            {!canAccessPremium && <div className="platform-interaction-shield" aria-hidden="true" />}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
