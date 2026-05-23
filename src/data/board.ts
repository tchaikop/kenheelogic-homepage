export const boardIntro = {
  eyebrow: 'Member Board',
  title: '회원 게시판',
  description:
    '캔히로직의 공지와 회원 제안이 함께 공개되는 공간입니다. 회원은 로그인 후 글을 작성할 수 있고, 관리자의 개별 답변은 작성자와 관리자만 확인하는 구조로 운영합니다.',
};

export const boardPolicy = [
  '공지와 회원 게시글은 누구나 열람할 수 있습니다.',
  '글쓰기는 회원가입 및 로그인 후 이용할 수 있습니다.',
  '관리자의 개별 답변은 작성자 회원과 관리자만 확인할 수 있습니다.',
];

export const boardPosts = [
  {
    id: 'notice-001',
    category: '공지',
    author: '관리자',
    title: '캔히로직 전자책 유통 안내',
    status: '공개 공지',
    summary:
      '캔히로직은 출간 도서를 국내 주요 전자책 유통 플랫폼과 연계해 독자에게 제공하고 있습니다. 앞으로도 출간 도서 아카이브를 지속적으로 확장하겠습니다.',
    date: '2026.05.23',
    visibility: '전체 공개',
    replyVisibility: '관리자 개별 답변은 작성자와 관리자만 열람',
  },
  {
    id: 'notice-002',
    category: '공지',
    author: '관리자',
    title: '주요 도서 오디오 브리핑 제작 안내',
    status: '공개 공지',
    summary:
      '캔히로직의 주요 출간 도서는 순차적으로 오디오 브리핑과 오디오북 형태로 제작됩니다. 완성된 콘텐츠는 홈페이지와 유튜브 연결을 통해 직접 들을 수 있도록 확장합니다.',
    date: '2026.05.23',
    visibility: '전체 공개',
    replyVisibility: '관리자 개별 답변은 작성자와 관리자만 열람',
  },
  {
    id: 'notice-003',
    category: '공지',
    author: '관리자',
    title: '캔히로직은 IP 수익화를 지향합니다',
    status: '공개 공지',
    summary:
      '캔히로직은 전자책 출간과 디지털 콘텐츠를 사업 기반으로 삼고, 장기적으로는 IP 후보 발굴, 명세서 자동화, 기술평가·라이선싱 검토로 이어지는 IP 수익화를 추진합니다.',
    date: '2026.05.23',
    visibility: '전체 공개',
    replyVisibility: '관리자 개별 답변은 작성자와 관리자만 열람',
  },
];
