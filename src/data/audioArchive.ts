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
  { id: 'audio-01', title: '1권 오디오 브리핑', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-02', title: '2026년 11월, 주식시장 대폭락', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-03', title: '2026년 11월, 주식시장 대폭락', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-04', title: 'AI가 AI를 먹는다', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-05', title: '가짜 금의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-06', title: 'AI는 지금 거짓말 중', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-07', title: '관광의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-08', title: 'AI라는 복수의 도구', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-09', title: 'AI와 함께 특허 사냥을 시작하라', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-10', title: 'AI와 함께 특허 사냥을 시작하라', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-11', title: '결정된 운명, 결정되지 않은 태도', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-12', title: 'AI가 내 책들을 훔쳤을까?', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-13', title: 'AI 강의의 민낯', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-14', title: '문해력의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-15', title: 'AI 정치 혁명', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-16', title: 'AI는 누구를 살리기로 했는가', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-17', title: '미국의 AI 전쟁', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-18', title: 'AI 시대, 개발자가 사라진다', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-19', title: '아들보다 나은 AI 기사', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-20', title: '끼가 계급이다', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-21', title: '그래도 시간은 변한다', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-22', title: '노동 없는 사회', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-23', title: '현실에서 만나는 경영학', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-24', title: '현실에서 만나는 경영학', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-25', title: '무임승차라는 거짓말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-26', title: 'AI 강의팔이', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-27', title: 'AI 고용주', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-28', title: '대전시 실종', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-29', title: '생각을 팔아라', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-30', title: '세포의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-31', title: '신용 등급의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-32', title: '신들의 몸의 종말', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-33', title: '뇌과학으로 보는 남자와 여자', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-34', title: '중년의 자살', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-35', title: '지능의 금융화', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-36', title: '전기 패권', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-37', title: '노벨 심리학, 마지막 선택', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-38', title: '독이 건강을 게임처럼', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-39', title: '공복의 비밀 오토파지', status: 'preparing', statusLabel: preparing, description: '' },
  { id: 'audio-40', title: '골드미', status: 'preparing', statusLabel: preparing, description: '' },
];

export const featuredAudioArchiveItem = audioArchiveItems[0];
export const upcomingAudioArchiveItems = audioArchiveItems.slice(1);
