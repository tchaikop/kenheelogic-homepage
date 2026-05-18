import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'Audio Briefing',
  title: '무료 오디오 브리핑 샘플',
  description: '1차 버전에서는 무료 샘플 3개 카드와 placeholder UI를 먼저 제공합니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audio-sample-001',
    title: '무료 오디오 샘플 1',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-01.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-002',
    title: '무료 오디오 샘플 2',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-02.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-003',
    title: '무료 오디오 샘플 3',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-03.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
];
