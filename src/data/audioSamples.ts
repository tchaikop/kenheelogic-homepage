import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'AI Audio Briefing',
  title: 'TTS/AI 오디오 브리핑',
  description: 'TTS/AI 오디오 샘플은 비회원에게 열리지 않으며, 무료회원 이상에게 공개되는 디지털 브리핑 콘텐츠로 운영합니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audio-sample-001',
    title: 'AI 오디오 샘플 1',
    description: '무료회원 이상에게 공개되는 TTS/AI 오디오 샘플',
    audioSrc: '/audio/sample-01.mp3',
    duration: '무료회원 이상',
    isFree: false,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-002',
    title: 'AI 오디오 샘플 2',
    description: '무료회원 이상에게 공개되는 TTS/AI 오디오 샘플',
    audioSrc: '/audio/sample-02.mp3',
    duration: '무료회원 이상',
    isFree: false,
    isPlaceholder: true,
  },
  {
    id: 'audio-sample-003',
    title: 'AI 오디오 샘플 3',
    description: '무료회원 이상에게 공개되는 TTS/AI 오디오 샘플',
    audioSrc: '/audio/sample-03.mp3',
    duration: '무료회원 이상',
    isFree: false,
    isPlaceholder: true,
  },
];
