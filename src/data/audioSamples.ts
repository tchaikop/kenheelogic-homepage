import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'AI Audio Briefing',
  title: '프리미엄 AI 오디오 브리핑 샘플',
  description: '1차 버전에서는 무료 샘플 3개 카드와 placeholder UI를 유지하되, 향후 IP 리서치와 특허 전략을 압축해 전달하는 디지털 콘텐츠 서비스로 확장합니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audio-sample-001',
    title: 'AI 오디오 샘플 1',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-01.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-002',
    title: 'AI 오디오 샘플 2',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-02.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-003',
    title: 'AI 오디오 샘플 3',
    description: '조상철 작가 음성 기반 AI 낭독 샘플',
    audioSrc: '/audio/sample-03.mp3',
    duration: '준비 중',
    isFree: true,
    isPlaceholder: true,
  },
];
