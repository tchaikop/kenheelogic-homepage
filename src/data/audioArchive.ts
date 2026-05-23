export type AudioArchiveItem = {
  id: string;
  title: string;
  status: 'ready' | 'preparing';
  statusLabel: string;
  description: string;
  coverSrc?: string;
  coverFileName?: string;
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
    coverFileName: '결정된+운명표지 (2).jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=LmSFicoTz0I&t=4s',
  },
  { id: 'audio-01', title: '1권 오디오 브리핑', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverSrc: '/images/audiobooks/audio-01.webp', coverFileName: '1권표지.jpg' },
  { id: 'audio-02', title: '2026년 11월, 주식시장 대폭락', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverSrc: '/images/books/cho-2026-market-crash.jpg', coverFileName: '2026년11월 주식시장 대폭락.jpg' },
  { id: 'audio-03', title: '2권 오디오 브리핑', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '2권  표지.jpg' },
  { id: 'audio-04', title: '3권 오디오 브리핑', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '3권표지.jpg' },
  { id: 'audio-05', title: 'AI를 꾸짖어라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: 'AI를 꾸짖어라표지.jpg' },
  { id: 'audio-06', title: 'AI가 AI를 먹는다', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: 'ai가ai를 먹는다표지.jpg' },
  { id: 'audio-07', title: 'AI는 지금 거짓말 중', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: 'ai는 지금 거짓말 중표지.jpg' },
  { id: 'audio-08', title: 'AI라는 복수의 도구', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: 'ai라는 복수의 도구.jpg' },
  { id: 'audio-09', title: 'AI와 함께 특허 사냥을 시작하라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverSrc: '/images/books/cho-ai-patent-hunt.jpg', coverFileName: 'ai특허사냥표지.jpg' },
  { id: 'audio-10', title: '가짜 금의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '가짜금책표지.png' },
  { id: 'audio-11', title: '관광의 미래', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '관광표지.jpg' },
  { id: 'audio-12', title: 'AI 고용주', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희aI고용주.jpg' },
  { id: 'audio-13', title: 'AI가 내 책들을 훔쳤을까', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai가 내책들을훔쳤을까.jpg' },
  { id: 'audio-14', title: 'AI 강의의 민낯', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai강의의민낯.jpg' },
  { id: 'audio-15', title: 'AI 강의 팔이', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai강의팔이.jpg' },
  { id: 'audio-16', title: 'AI는 누구를 살리기로 했나', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai는 누구를살리기로.jpg' },
  { id: 'audio-17', title: 'AI 독서혁명', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai독서혁명.png' },
  { id: 'audio-18', title: 'AI 시대 개발자', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희ai시대개발자.jpg' },
  { id: 'audio-19', title: '아들보다 나은 AI 기사', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '김근희아들보다 나은 ai기사.jpg' },
  { id: 'audio-20', title: '끼가 계급이다', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '끼가계급이다표지.jpg' },
  { id: 'audio-21', title: '오디오 브리핑 예정 도서', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '내표지.jpg' },
  { id: 'audio-22', title: '노동 없는 사회', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '노도없는사회표지 (2).jpg' },
  { id: 'audio-23', title: '노화의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '노화의종말표지 (2).jpg' },
  { id: 'audio-24', title: '당신의 목숨값', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '당신의 목숨값표지.jpg' },
  { id: 'audio-25', title: '무임승차라는 거짓말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '무임승차표지.png' },
  { id: 'audio-26', title: '문해력의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '문해력의종말표지.jpg' },
  { id: 'audio-27', title: '미국은 왜 이란을 때리는가', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '미국은왜이란을 때리는가표지.jpg' },
  { id: 'audio-28', title: '미국의 AI 전쟁', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '미국의AI전쟁표지.jpg' },
  { id: 'audio-29', title: '미군이 왜 강한가', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '미군이왜강한가표지 (2).jpg' },
  { id: 'audio-30', title: '생각을 장악하라', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '생각을랑아라표지.jpg' },
  { id: 'audio-31', title: '세포 회춘', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '세포회춘표지.jpg' },
  { id: 'audio-32', title: '신용 등급의 종말', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '신용등급종말책표지.jpg' },
  { id: 'audio-33', title: '뇌과학으로 보는 남자와 여자', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '여자남자.jpg' },
  { id: 'audio-34', title: '종교의 해체', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '종교 의해체표지 (2).jpg' },
  { id: 'audio-35', title: '중년의 자살', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '중년으 자살.jpg' },
  { id: 'audio-36', title: '지능의 금융화', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '지능의 금융화책표지.jpg' },
  { id: 'audio-37', title: '출간 도서 오디오 브리핑', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '책표지.jpg' },
  { id: 'audio-38', title: '최종본 오디오 브리핑', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '최종본표지.jpg' },
  { id: 'audio-39', title: '특허 자동화 생성앱', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '특허자동화앱책표지.jpg' },
  { id: 'audio-40', title: '캔히로직 출간 도서', status: 'preparing', statusLabel: '준비중', description: '오디오 브리핑 제작 예정', coverFileName: '표지.jpg' },
];

export const featuredAudioArchiveItem = audioArchiveItems[0];
export const upcomingAudioArchiveItems = audioArchiveItems.slice(1);
