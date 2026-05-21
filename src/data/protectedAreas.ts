import type { MemberRole } from './access';

export type ProtectedAreaKey = 'board' | 'premiumIpPortfolio' | 'alleyPatentStrategy' | 'premiumAudiobook' | 'admin';

export const protectedAreas: Record<
  ProtectedAreaKey,
  {
    requiredRole: Exclude<MemberRole, 'guest'>;
    eyebrow: string;
    title: string;
    description: string;
    allowedSummary: string;
  }
> = {
  board: {
    requiredRole: 'free',
    eyebrow: 'Member Board',
    title: '회원 전용 게시판입니다.',
    description: '게시판 글쓰기와 기본 문의는 회원가입 후 이용할 수 있습니다.',
    allowedSummary: '무료회원 이상 이용 가능',
  },
  premiumIpPortfolio: {
    requiredRole: 'premium',
    eyebrow: 'Premium IP Portfolio',
    title: '프리미엄 회원 전용 콘텐츠입니다.',
    description: '보유 특허출원 내역과 IP 포트폴리오 상세 자료는 프리미엄 회원에게만 공개됩니다.',
    allowedSummary: '유료회원 이상 이용 가능',
  },
  alleyPatentStrategy: {
    requiredRole: 'premium',
    eyebrow: 'Premium Patent Strategy',
    title: '프리미엄 회원 전용 콘텐츠입니다.',
    description: '골목특허 전략, 특허망 분석 방향, 자동화 로드맵 상세 자료는 프리미엄 회원에게만 공개됩니다.',
    allowedSummary: '유료회원 이상 이용 가능',
  },
  premiumAudiobook: {
    requiredRole: 'premium',
    eyebrow: 'Premium Audiobook Archive',
    title: '프리미엄 회원 전용 콘텐츠입니다.',
    description: '전체 오디오북 아카이브와 도서별 오디오 브리핑은 프리미엄 회원에게만 공개됩니다.',
    allowedSummary: '유료회원 이상 이용 가능',
  },
  admin: {
    requiredRole: 'admin',
    eyebrow: 'Admin Console',
    title: '관리자 전용 화면입니다.',
    description: '관리자 화면은 지정된 관리자 계정으로 로그인한 사용자에게만 공개됩니다.',
    allowedSummary: '관리자만 이용 가능',
  },
};
