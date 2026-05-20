import type { AudioSample } from '../types/audio';

export const premiumAudiobookPath = '/premium/audiobook';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'Premium Audiobook',
  title: '프리미엄 오디오북',
  description:
    '샘플은 누구나 들을 수 있습니다. 전체 오디오북 아카이브는 향후 프리미엄 회원 전용으로 순차 공개됩니다.',
  cta: '프리미엄 오디오북 아카이브 보기',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audiobook-001',
    title: '미리듣기 01',
    description: '무료 샘플',
    audioSrc: '/audio/1.mp3',
    imageSrc: '/images/audiobooks/1.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-002',
    title: '미리듣기 02',
    description: '무료 샘플',
    audioSrc: '/audio/2.mp3',
    imageSrc: '/images/audiobooks/2.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-003',
    title: '미리듣기 03',
    description: '무료 샘플',
    audioSrc: '/audio/3.mp3',
    imageSrc: '/images/audiobooks/3.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
];
