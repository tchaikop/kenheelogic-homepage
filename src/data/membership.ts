import type { MembershipPlan } from '../types/membership';

export const membershipCheckoutPath = '/membership/checkout';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Premium IP Package',
  title: 'AI 골목특허 출원·매각 준비 패키지',
  description:
    '돈 되는 골목특허 후보를 AI로 발굴하고, 명세서 자동화로 출원 준비자료를 만들며, 등록 전에 기업 제안과 매각 준비까지 연결하는 실전형 IP 패키지입니다.',
  cta: '패키지 안내 보기',
};

export const membershipBenefits = [
  {
    id: 'ai-alley-patent-discovery',
    label: '01',
    title: 'AI 골목특허 후보 발굴',
    description: '산업 분야와 기술 방향을 입력하면 국내외 특허 흐름과 국내 권리화 공백을 분석합니다.',
  },
  {
    id: 'specification-automation',
    label: '02',
    title: '명세서 자동화·출원 준비',
    description: '선별된 후보를 청구항 방향, 명세서 초안, 품질지수 검토, 회피 설계 자료로 구조화합니다.',
  },
  {
    id: 'pre-registration-sale',
    label: '03',
    title: '등록 전 매각 제안자료',
    description: '출원번호를 기반으로 비기밀 기술요약서, 타깃 기업 제안자료, 라이선싱·매각 검토자료를 준비합니다.',
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'single-ip-package',
    name: '단건 IP 패키지',
    description: '특허 후보 1건을 기준으로 AI 발굴, 청구항 방향, 명세서 초안, 출원 준비자료, 매각 제안자료 구성을 지원합니다.',
    price: '500,000원',
    period: '1건 기준',
    badge: 'Single Package',
    features: ['AI 골목특허 후보 발굴', '청구항 방향 설계', '명세서 초안 구성', '품질지수 검토', '비기밀 매각 제안자료'],
    cta: '단건 패키지 문의',
    href: `${membershipCheckoutPath}?plan=single-ip-package`,
    status: 'preview',
  },
  {
    id: 'monthly-ip-intensive',
    name: '월간 IP 집중 패키지',
    description: '월 최대 15건까지 골목특허 후보 발굴, 명세서 자동화, 출원 준비, 기업 제안자료 구성을 집중 지원합니다.',
    price: '월 6,500,000원',
    period: '월 최대 15건',
    badge: 'Intensive',
    features: ['단건 패키지 핵심 절차 포함', '월 최대 15건 후보 진행', '신규 IP 후보 우선 검토', '출원 준비자료 순차 구성', '라이선싱·매각 검토자료'],
    cta: '월간 패키지 문의',
    href: `${membershipCheckoutPath}?plan=monthly-ip-intensive`,
    status: 'preview',
    highlighted: true,
  },
];
