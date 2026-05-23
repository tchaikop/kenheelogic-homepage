export type AudioArchiveItem = {
  id: string;
  title: string;
  status: 'ready' | 'preparing';
  statusLabel: string;
  description: string;
  coverSrc?: string;
  youtubeUrl?: string;
};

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
  { id: 'audio-01', title: 'AI가 AI를 먹는다', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-02', title: 'AI는 지금 거짓말 중', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-03', title: 'AI라는 복수의 도구', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-04', title: 'AI를 꾸짖어라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-05', title: 'AI와 함께 특허 사냥을 시작하라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverSrc: '/images/books/cho-ai-patent-hunt.jpg' },
  { id: 'audio-06', title: '가짜 금의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-07', title: '2026년 11월, 주식시장 대폭락', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverSrc: '/images/books/cho-2026-market-crash.jpg' },
  { id: 'audio-08', title: '신용 등급의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-09', title: '무임승차라는 거짓말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-10', title: '중년의 자살', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-11', title: '문해력의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-12', title: '노화의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-13', title: '세포 회춘', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-14', title: '지능의 금융화', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-15', title: '미국의 AI 전쟁', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-16', title: '미국은 왜 이란을 때리는가', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-17', title: '미군이 왜 강한가', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-18', title: '노동 없는 사회', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-19', title: '당신의 목숨값', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-20', title: '끼가 계급이다', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-21', title: '관광의 미래', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-22', title: '뇌과학으로 보는 남자와 여자', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-23', title: '종교의 해체', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-24', title: '생각을 장악하라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-25', title: '특허 자동화 생성앱', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-26', title: 'AI 고용주', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-27', title: 'AI가 내 책들을 훔쳤을까', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-28', title: 'AI 강의의 민낯', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-29', title: 'AI 강의 팔이', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-30', title: 'AI는 누구를 살리기로 했나', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-31', title: 'AI 독서혁명', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-32', title: 'AI 시대 개발자', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-33', title: '아들보다 나은 AI 기사', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-34', title: '출간 도서 1', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-35', title: '출간 도서 2', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-36', title: '출간 도서 3', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-37', title: '캔히로직 출간 도서', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-38', title: '출간 도서 오디오 예정', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-39', title: '출간 도서 오디오 예정 2', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
  { id: 'audio-40', title: '출간 도서 오디오 예정 3', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정' },
];

export const featuredAudioArchiveItem = audioArchiveItems[0];
export const upcomingAudioArchiveItems = audioArchiveItems.slice(1);
