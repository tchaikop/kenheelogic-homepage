import type { MembershipPlan } from '../types/membership';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Membership Preview',
  title: '프리미엄 지식재산 멤버십',
  description: '특허출원 업데이트, AI 오디오 브리핑, 기술 해설, 라이선싱·특허매각·협업 가능성을 지켜보는 멤버십입니다.',
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'landing-preview',
    name: '랜딩페이지 공개',
    description: '공개 화면에서는 최신 출간 현황과 회사 소개를 확인할 수 있습니다.',
    priceLabel: '공개',
    features: ['최신 출간 현황 확인', '회사 소개 열람', '문의 안내 확인'],
    status: 'available',
  },
  {
    id: 'premium-membership',
    name: '프리미엄 지식재산 멤버십',
    description: '출원특허 현황, 신규 특허출원 업데이트, AI 오디오 브리핑, 특허 연계 기술 해설, 특허망 분석·명세서 자동화 진행 방향을 제공합니다.',
    priceLabel: '유료회원',
    features: ['출원특허 현황과 신규 업데이트', 'AI 오디오 브리핑과 기술 해설', '라이선싱·특허매각·협업 가능성 관찰'],
    status: 'coming-soon',
  },
];
