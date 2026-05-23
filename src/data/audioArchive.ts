export type AudioArchiveItem = {
  id: string;
  title: string;
  status: 'ready' | 'preparing';
  statusLabel: string;
  description: string;
  coverSrc?: string;
  youtubeUrl?: string;
};

const preparing = '준비중';

const pendingTitles = [
  '1권 오디오 브리핑',
  '2026년 11월, 주식시장 대폭락',
  '2026년 11월, 주식시장 대폭락',
  'AI가 AI를 먹는다',
  '가짜 금의 종말',
  'AI는 지금 거짓말 중',
  '관광의 종말',
  'AI라는 복수의 도구',
  'AI와 함께 특허 사냥을 시작하라',
  'AI와 함께 특허 사냥을 시작하라',
  'AI가 내 책들을 훔쳤을까?',
  'AI 강의의 민낯',
  '문해력의 종말',
  'AI 정치 혁명',
  'AI는 누구를 살리기로 했는가',
  '미국의 AI 전쟁',
  'AI 시대, 개발자가 사라진다',
  '아들보다 나은 AI 기사',
  '끼가 계급이다',
  '그래도 시간은 변한다',
  '노동 없는 사회',
  '현실에서 만나는 경영학',
  '현실에서 만나는 경영학',
  '무임승차라는 거짓말',
  'AI 강의팔이',
  'AI 고용주',
  '대전시 실종',
  '생각을 팔아라',
  '세포의 종말',
  '신용 등급의 종말',
  '신들의 몸의 종말',
  '뇌과학으로 보는 남자와 여자',
  '중년의 자살',
  '지능의 금융화',
  '전기 패권',
  '노벨 심리학, 마지막 선택',
  '독이 건강을 게임처럼',
  '공복의 비밀 오토파지',
  '골드미',
  '오디오 예정 도서',
];

export const audioArchiveItems: AudioArchiveItem[] = [
  {
    id: 'audio-featured-01',
    title: '결정된 운명, 결정되지 않은 태도',
    status: 'ready',
    statusLabel: '재생',
    description: '장시간 부분 낭독 · 약 1시간 30분',
    coverSrc: '/images/books/cho-fate-attitude.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=LmSFicoTz0I&t=4s',
  },
  ...pendingTitles.map((title, index) => ({
    id: `audio-${String(index + 1).padStart(2, '0')}`,
    title,
    status: 'preparing' as const,
    statusLabel: preparing,
    description: '',
  })),
];

export const featuredAudioArchiveItem = audioArchiveItems[0];
export const upcomingAudioArchiveItems = audioArchiveItems.slice(1);
