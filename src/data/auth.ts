export const authCopy = {
  login: {
    eyebrow: 'Account Login',
    title: '로그인',
    description:
      '회원은 로그인 후 게시판, 프리미엄 오디오북, 특허출원 내역, 골목특허 전략 콘텐츠를 이용할 수 있습니다. 현재는 실제 인증 전 단계의 화면 구조입니다.',
    googleLabel: 'Google로 계속하기',
    emailLabel: '이메일로 로그인',
    note: '관리자도 같은 로그인 화면을 사용하며, 정식 인증 연동 후 계정 권한에 따라 관리자 메뉴가 열립니다.',
  },
  signup: {
    eyebrow: 'Create Account',
    title: '회원가입',
    description:
      '캔히로직 회원은 게시판 글쓰기와 기본 문의를 이용할 수 있으며, 프리미엄 멤버십 가입 시 유료회원 전용 콘텐츠가 순차적으로 열립니다.',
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
    {
      name: '관리자',
      description: '회원 관리, 게시판 답변, 콘텐츠 등록과 수정',
    },
  ],
};
