import type { MembershipPlan } from '../types/membership';

export const membershipCheckoutPath = '/membership/checkout';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Premium Membership',
  title: '프리미엄 지식재산 멤버십',
  description:
    '캔히로직의 출원 자산, 프리미엄 오디오북, 특허 전략 콘텐츠를 단계적으로 열람하는 유료 멤버십입니다.',
  cta: '요금제와 가입 안내 보기',
};

export const membershipBenefits = [
  {
    id: 'ip-portfolio',
    label: 'IP Portfolio',
    title: '보유 출원 내역',
    description: '현재 정리된 특허출원 자산과 기술 요약을 열람합니다.',
  },
  {
    id: 'new-applications',
    label: 'Update',
    title: '신규 특허출원 업데이트',
    description: '새롭게 출원되는 기술과 포트폴리오 확장 흐름을 순차 확인합니다.',
  },
  {
    id: 'audiobook',
    label: 'Audiobook',
    title: '프리미엄 오디오북',
    description: '출간 도서 기반 오디오북과 도서별 음성 아카이브를 제공합니다.',
  },
  {
    id: 'strategy',
    label: 'Strategy',
    title: '골목특허 전략',
    description: '특허 공백 탐색과 미래 출원 후보 발굴 방향을 살펴봅니다.',
  },
  {
    id: 'tech-commentary',
    label: 'Briefing',
    title: '특허 연계 기술 해설',
    description: '출원 기술을 도서·영상·사업화 관점에서 해설합니다.',
  },
  {
    id: 'licensing',
    label: 'Business',
    title: '라이선싱 검토 자료',
    description: '특허매각·라이선싱·협업 가능성을 검토하는 자료를 축적합니다.',
  },
];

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
