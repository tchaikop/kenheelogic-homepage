import type { MembershipPlan } from '../types/membership';

export const membershipCheckoutPath = '/membership/checkout';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Premium Membership',
  title: 'IP 수익화 동행 멤버십',
  description:
    '돈 되는 IP 후보를 AI로 발굴하고, 명세서 자동화로 출원 문서화하며, 기술평가·라이선싱·사업화 검토까지 함께 따라갑니다.',
  cta: '동행 멤버십 보기',
};

export const membershipBenefits = [
  {
    id: 'ai-alley-ip',
    label: '01',
    title: 'AI 골목 IP 발굴',
    description: '7대 전략을 기반으로 수익화 가능성이 있는 IP 후보를 AI로 선별합니다.',
  },
  {
    id: 'automation-monetization',
    label: '02',
    title: '명세서 자동화 · 수익화',
    description: '선별된 IP 후보를 출원 문서로 전환하고 기술평가·라이선싱·사업화 검토로 연결합니다.',
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: '월간 멤버십',
    description: 'AI 기반 IP 후보 발굴과 수익화 검토 흐름을 필요한 기간만 열람하는 월별 모델입니다.',
    price: '월 19,900원',
    period: '매월 결제',
    badge: 'Monthly',
    features: ['AI 골목 IP 후보 발굴', '명세서 자동화 흐름 열람', '기술평가·라이선싱 검토 자료', '사업화 검토 업데이트'],
    cta: '월간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=monthly`,
    status: 'preview',
  },
  {
    id: 'yearly',
    name: '연간 멤버십',
    description: 'IP 후보 발굴부터 출원 문서화, 수익화 검토까지 장기적으로 따라가는 연간 모델입니다.',
    price: '연 199,000원',
    period: '연간 결제 · 약 2개월 할인',
    badge: 'Best Value',
    features: ['월간 멤버십 전체 혜택', '신규 IP 후보 업데이트 우선 안내', '명세서 자동화 자료', 'IP 수익화 검토 자료 순차 공개'],
    cta: '연간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=yearly`,
    status: 'preview',
    highlighted: true,
  },
];
