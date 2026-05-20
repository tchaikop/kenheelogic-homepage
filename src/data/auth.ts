export const authCopy = {
  login: {
    eyebrow: 'Account Login',
    title: '로그인',
    description:
      '회원은 로그인 후 게시판 글쓰기, 기본 문의, 계정 상태 확인 기능을 이용할 수 있습니다. 프리미엄 콘텐츠는 별도 멤버십 가입 후 열립니다.',
    googleLabel: 'Google로 계속하기',
    emailLabel: '이메일로 로그인',
    note: '현재는 실제 인증 전 단계의 화면 구조입니다. 정식 운영 시 이메일 인증과 Google 로그인을 연결합니다.',
  },
  signup: {
    eyebrow: 'Create Account',
    title: '회원가입',
    description:
      '무료회원은 게시판과 기본 문의를 이용할 수 있습니다. 프리미엄 오디오북, 특허출원 내역, 골목특허 전략 콘텐츠는 유료 멤버십 가입 후 이용합니다.',
    freeLabel: '무료회원으로 시작하기',
    premiumLabel: '프리미엄 멤버십 보기',
    note: '정식 운영 단계에서는 이메일 인증, Google 로그인, 결제 상태, 회원 등급 권한을 연결합니다.',
  },
  roles: [
    {
      name: '무료회원',
      description: '게시판 글쓰기, 기본 문의, 공개 샘플 이용',
    },
    {
      name: '프리미엄 회원',
      description: '프리미엄 오디오북, 특허출원 내역, 골목특허 전략 열람',
    },
  ],
};
