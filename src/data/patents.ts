import type { Patent } from '../types/patent';

export const premiumPatentPortfolioPath = '/premium/ip-portfolio';
export const alleyPatentStrategyPath = '/premium/alley-patent-strategy';

export const patentsIntro = {
  sectionId: 'patents',
  eyebrow: 'Patent Portfolio',
  title: '출원 자산을 축적하는 IP 포트폴리오',
  description:
    '출원 기술은 연계 도서, 출원특허 홍보영상, 사업화 검토 자료로 확장되며, 세부 현황은 프리미엄 회원에게 순차 공개됩니다.',
};

export const patentPortfolioCards = [
  {
    id: 'portfolio',
    label: 'Premium Asset',
    title: '보유 출원 내역',
    description: '현재 정리된 특허출원 자산과 기술 요약',
    href: premiumPatentPortfolioPath,
    cta: '특허출원 내역 보기',
  },
  {
    id: 'book',
    label: 'Public Book',
    title: '특허연계 대표 도서',
    description: '출원 기술을 콘텐츠화한 공개 전자책',
    href: 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000012697367',
    cta: '대표 도서 보기',
    external: true,
  },
  {
    id: 'video',
    label: 'Public Video',
    title: '출원특허 홍보영상',
    description: '출원 기술의 핵심 개념과 활용 가능성 소개',
    href: 'https://youtube.com/shorts/Ua_xEFxQvFE?si=t9QbYuQRLtqGJsI2',
    cta: '홍보영상 보기',
    external: true,
  },
  {
    id: 'strategy',
    label: 'Premium Strategy',
    title: '골목특허 전략',
    description: '특허 공백 탐색과 미래 출원 후보 발굴 방향',
    href: alleyPatentStrategyPath,
    cta: '골목특허 전략 보기',
  },
];

export const patents: Patent[] = [
  {
    id: 'patent-001',
    title: '동적 법규 가중치 매트릭스를 이용한 피지컬 AI의 에너지 적응형 사고 회피 제어 시스템 및 이를 이용한 블록체인 기반 책임 증명 방법',
    applicationInfo: '10-2026-0058081 · 2026.03.31. · 김근희',
    summary: '피지컬 AI의 에너지 상태와 법규 가중치를 함께 고려해 사고 회피 제어와 책임 증명을 연결하는 출원 자산입니다.',
    status: 'pending',
    category: '피지컬 AI',
  },
  {
    id: 'patent-002',
    title: '기술 분야별 동적 가중치 제어 및 다중 에이전트의 재귀적 벡터 연산을 이용한 지능형 특허 명세서 자동 생성 시스템',
    applicationInfo: '10-2026-0020536 · 2026.02.02. · 조상철',
    summary: '특허망 분석과 명세서 자동화 엔진의 핵심 기반이 되는 출원 자산입니다.',
    status: 'pending',
    category: '특허 자동화',
  },
  {
    id: 'patent-003',
    title: '지능형 신경망 처리 장치의 보안을 위한 인라인 버스 인터커넥트 기반의 실시간 다차원 보안 게이트웨이 장치 및 그 제어 방법',
    applicationInfo: '10-2026-0055240 · 2026.03.26. · 조상철',
    summary: '지능형 신경망 처리 장치의 내부 버스 구간에서 보안 게이트웨이를 구현하는 반도체·AI 보안 출원 자산입니다.',
    status: 'pending',
    category: 'AI 보안',
  },
  {
    id: 'patent-004',
    title: '잔여 에너지 및 공중 위험도 연동형 기반 비트 정밀도 제어 기능을 갖는 피지컬 AI 에너지 최적화 시스템 및 그 방법',
    applicationInfo: '10-2026-0058091 · 2026.03.31. · 조상철',
    summary: '피지컬 AI의 잔여 에너지와 공중 위험도를 반영해 비트 정밀도를 조정하는 에너지 최적화 출원 자산입니다.',
    status: 'pending',
    category: '피지컬 AI',
  },
  {
    id: 'patent-005',
    title: '다주파수 임피던스 분광법 및 위상차 열 반응 분석 기반의 심부 이종 금속 탐지 기능을 갖는 휴대용 금속 순도 판별 장치',
    applicationInfo: '10-2026-0017475 · 2026.01.28. · 조상철',
    summary: '가짜 금 판별과 금속 순도 분석을 겨냥한 휴대용 판별 장치 출원 자산입니다.',
    status: 'pending',
    category: '분석 장치',
  },
  {
    id: 'patent-006',
    title: '표준 구강 내 가스 평형 유지 및 AI 기반 성분 분석 기능을 구비한 고정밀 구취 분석 장치 및 시스템',
    applicationInfo: '10-2026-0017385 · 2026.01.28. · 조상철',
    summary: '구강 내 가스 평형과 AI 성분 분석을 결합한 헬스케어 분석 장치 출원 자산입니다.',
    status: 'pending',
    category: '헬스케어 분석',
  },
  {
    id: 'patent-007',
    title: '신체 굴곡 대응형 다축 피봇 헤드 및 점도 기반 정량 토출 제어 기능을 구비한 자동 오일 도포 장치',
    applicationInfo: '10-2026-0011432 · 2026.01.20. · 조상철',
    summary: '신체 곡면과 오일 점도에 대응해 정량 도포를 수행하는 생활형 자동화 장치 출원 자산입니다.',
    status: 'pending',
    category: '생활 자동화',
  },
  {
    id: 'patent-008',
    title: '엣지 기반 영상 분석 및 가상 식별자를 이용한 익명 수배자 식별 시스템',
    applicationInfo: '10-2026-0009359 · 2026.01.17. · 조상철',
    summary: '엣지 영상 분석과 가상 식별자를 결합해 신원 노출을 줄이면서 식별 가능성을 확보하는 출원 자산입니다.',
    status: 'pending',
    category: '엣지 영상 분석',
  },
  {
    id: 'patent-009',
    title: '신용평가 배제형 주식담보대출 시스템',
    applicationInfo: '10-2026-0008304 · 2026.01.15. · 조상철',
    summary: '신용평가 중심 대출 구조를 우회해 주식담보 기반 금융 설계를 다루는 핀테크 출원 자산입니다.',
    status: 'pending',
    category: '디지털 금융',
  },
];
