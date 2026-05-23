import type { MembershipPlan } from '../types/membership';

export const membershipCheckoutPath = '/membership/checkout';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Premium Membership',
  title: 'IP 수익화 동행 멤버십',
  description:
    '캔히로직의 IP 자산, 후보 지형, 명세서 자동화 흐름, 수익화 검토 방향을 함께 따라가는 참여형 멤버십입니다.',
  cta: '멤버십 안내 보기',
};

export const membershipBenefits = [
  {
    id: 'ip-terrain',
    label: '01',
    title: 'IP 자산 · 후보 지형',
    description: '보유 IP 자산과 향후 골목 IP 후보군의 확장 방향을 열람합니다.',
  },
  {
    id: 'ip-monetization',
    label: '02',
    title: '자동화 · 수익화 검토',
    description: '선별된 IP 후보가 명세서 자동화와 라이선싱·매각 검토로 이어지는 흐름을 확인합니다.',
  },
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: '월간 멤버십',
    description: '캔히로직의 IP 수익화 과정을 필요한 기간만 열람하는 월별 모델입니다.',
    price: '월 19,900원',
    period: '매월 결제',
    badge: 'Monthly',
    features: ['보유 IP 자산 열람', '신규 IP 후보 업데이트', '골목 IP 전략 콘텐츠', '라이선싱·협업 검토 자료'],
    cta: '월간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=monthly`,
    status: 'preview',
  },
  {
    id: 'yearly',
    name: '연간 멤버십',
    description: 'IP 포트폴리오 축적과 수익화 흐름을 장기적으로 따라가는 연간 모델입니다.',
    price: '연 199,000원',
    period: '연간 결제 · 약 2개월 할인',
    badge: 'Best Value',
    features: ['월간 멤버십 전체 혜택', '연간 회원 전용 업데이트 우선 안내', '명세서 자동화 자료', 'IP 수익화 검토 자료 순차 공개'],
    cta: '연간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=yearly`,
    status: 'preview',
    highlighted: true,
  },
];
