import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'Audiobook',
  title: '오디오북',
  description: '캔히로직 오디오북은 도서를 음성으로 들을 수 있는 낭독 콘텐츠입니다. 현재 공개된 샘플은 순차적으로 확장될 예정입니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audiobook-001',
    title: '오디오북 1',
    description: '챕터 1-1 듣기',
    audioSrc: '/audio/1.mp3',
    imageSrc: '/images/audiobooks/1.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-002',
    title: '오디오북 2',
    description: '챕터 1-2 듣기',
    audioSrc: '/audio/2.mp3',
    imageSrc: '/images/audiobooks/2.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-003',
    title: '오디오북 3',
    description: '챕터 1-3 듣기',
    audioSrc: '/audio/3.mp3',
    imageSrc: '/images/audiobooks/3.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
];
