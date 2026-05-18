import type { MembershipPlan } from '../types/membership';

export const membershipIntro = {
  sectionId: 'membership',
  eyebrow: 'Membership Preview',
  title: '지식재산 리서치 멤버십',
  description: '비회원은 랜딩페이지만 볼 수 있으며, 문의 상담은 회원가입 후 이용할 수 있습니다. 무료회원 이상은 TTS/AI 오디오 샘플을 확인하고, 유료회원은 프리미엄 지식재산 업데이트를 지켜볼 수 있습니다.',
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'free-preview',
    name: '무료 인사이트 프리뷰',
    description: '무료회원 이상에게 TTS/AI 오디오 샘플과 기본 공개 자료를 제공합니다.',
    priceLabel: '무료',
    features: ['랜딩페이지 외 기본 자료 확인', 'TTS/AI 오디오 샘플 열람', '회원 상담 안내 확인'],
    status: 'available',
  },
  {
    id: 'member-coming-soon',
    name: '프리미엄 지식재산 멤버십',
    description: '출원특허 현황, 신규 특허출원 업데이트, AI 오디오 브리핑, 특허 연계 기술 해설, 특허망 분석·명세서 자동화 진행 방향, 라이선싱·특허매각·협업 가능성을 지켜보는 유료회원 멤버십입니다.',
    priceLabel: '추후 안내',
    features: ['출원특허 현황과 신규 업데이트', 'AI 오디오 브리핑과 기술 해설', '라이선싱·특허매각·협업 가능성 관찰'],
    status: 'coming-soon',
  },
];
