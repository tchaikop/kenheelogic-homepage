import type { MembershipPlan } from '../types/membership';

export const membershipCheckoutPath = '/membership/checkout';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Premium Membership',
  title: '프리미엄 지식재산 멤버십',
  description:
    '출원특허 포트폴리오, 신규 특허출원 업데이트, 프리미엄 오디오북, 특허 기반 기술 해설과 라이선싱 검토 자료를 함께 열람하는 유료 멤버십입니다.',
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: '월간 멤버십',
    description: '필요한 기간만 가볍게 이용하는 월별 결제 모델입니다.',
    price: '월 19,900원',
    period: '매월 결제',
    badge: 'Monthly',
    features: ['프리미엄 오디오북 아카이브', '보유 특허출원 내역 열람', '골목특허 전략 콘텐츠', '신규 업데이트 순차 공개'],
    cta: '월간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=monthly`,
    status: 'preview',
  },
  {
    id: 'yearly',
    name: '연간 멤버십',
    description: '장기 구독자를 위한 연간 할인 모델입니다.',
    price: '연 199,000원',
    period: '연간 결제 · 약 2개월 할인',
    badge: 'Best Value',
    features: ['월간 멤버십 전체 혜택', '연간 회원 전용 업데이트 우선 안내', '특허연계 도서·영상 아카이브', '라이선싱·협업 검토 자료 순차 공개'],
    cta: '연간 멤버십 보기',
    href: `${membershipCheckoutPath}?plan=yearly`,
    status: 'preview',
    highlighted: true,
  },
];
