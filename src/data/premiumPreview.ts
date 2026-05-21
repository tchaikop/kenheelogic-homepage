export type PremiumPreviewKey = 'platformDemo' | 'patentPortfolio' | 'alleyPatentStrategy' | 'audioArchive';

export const premiumPreviewCopy: Record<
  PremiumPreviewKey,
  {
    eyebrow: string;
    title: string;
    description: string;
    status: string;
  }
> = {
  platformDemo: {
    eyebrow: 'Premium Platform',
    title: '프리미엄 회원 전용 공간',
    description:
      '특허 자동화 플랫폼 시연 화면은 현재 구조 미리보기만 제공됩니다. 실제 입력, 분석, 명세서 생성, 결과 저장 기능은 프리미엄 회원 전용으로 열립니다.',
    status: '특허 자동화 플랫폼 시연페이지',
  },
  patentPortfolio: {
    eyebrow: 'Premium IP Portfolio',
    title: '프리미엄 회원 전용 공간',
    description:
      '보유출원내역은 구조와 일부 윤곽만 확인할 수 있습니다. 출원별 상세 설명, 기술 해설, 활용 자료는 프리미엄 회원에게 제공됩니다.',
    status: '보유출원내역',
  },
  alleyPatentStrategy: {
    eyebrow: 'Premium Strategy',
    title: '프리미엄 회원 전용 공간',
    description:
      '골목특허전략은 현재 시연용 미리보기입니다. 후보 발굴 관점, 분석 흐름, 세부 전략 자료는 프리미엄 회원 전용으로 운영됩니다.',
    status: '골목특허전략',
  },
  audioArchive: {
    eyebrow: 'Premium Audio Archive',
    title: '프리미엄 회원 전용 공간',
    description:
      '프리미엄 오디오 아카이브는 목록 구조만 미리 보여줍니다. 전체 재생, 장별 청취, 다운로드 기능은 프리미엄 회원에게 제공됩니다.',
    status: '프리미엄 오디오 아카이브',
  },
};
