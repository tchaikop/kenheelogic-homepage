import type { MembershipPlan } from '../types/membership';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Membership Preview',
  title: 'IP 리서치 멤버십',
  description: '1차 버전은 안내 UI만 제공하며, 향후 회원 전용 특허 분석, 오디오 브리핑, 상담형 IP 콘텐츠로 확장합니다.',
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'free-preview',
    name: '무료 인사이트 프리뷰',
    description: '공개 IP 콘텐츠와 무료 AI 오디오 샘플 3개를 확인할 수 있습니다.',
    priceLabel: '무료',
    features: ['IP 콘텐츠 아카이브 열람', '특허 파이프라인 확인', '무료 오디오 샘플 3개'],
    status: 'available',
  },
  {
    id: 'member-coming-soon',
    name: 'IP 리서치 멤버십',
    description: '회원 전용 오디오 브리핑과 특허 전략형 상담 콘텐츠는 추후 제공 예정입니다.',
    priceLabel: '추후 안내',
    features: ['회원가입 UI 준비', '결제 구조 준비', '상담 위젯 연동 예정'],
    status: 'coming-soon',
  },
];
