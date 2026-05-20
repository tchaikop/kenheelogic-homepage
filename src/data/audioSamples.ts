import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'Audiobook',
  title: '오디오북',
  description: '도서를 음성으로 들을 수 있는 오디오북 샘플입니다. 썸네일을 선택하면 바로 재생됩니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audiobook-001',
    title: 'Sample 01',
    description: 'Chapter 1-1',
    audioSrc: '/audio/1.mp3',
    imageSrc: '/images/audiobooks/1.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-002',
    title: 'Sample 02',
    description: 'Chapter 1-2',
    audioSrc: '/audio/2.mp3',
    imageSrc: '/images/audiobooks/2.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
  {
    id: 'audiobook-003',
    title: 'Sample 03',
    description: 'Chapter 1-3',
    audioSrc: '/audio/3.mp3',
    imageSrc: '/images/audiobooks/3.png',
    duration: '음성 파일',
    badge: '저자 낭독 샘플',
    isFree: true,
    isLocked: false,
  },
];
