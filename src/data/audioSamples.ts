import type { AudioSample } from '../types/audio';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'AI Audio Briefing',
  title: 'TTS / AI 오디오 브리핑',
  description: 'TTS / AI 오디오 브리핑은 유료회원 전용 콘텐츠로 운영됩니다.',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'audio-sample-001',
    title: 'AI 오디오 브리핑 1',
    description: '유료회원 전용 TTS / AI 오디오 브리핑',
    audioSrc: '/audio/sample-01.mp3',
    duration: '유료회원 전용',
    isFree: false,
    isLocked: true,
  },
  {
    id: 'audio-sample-002',
    title: 'AI 오디오 브리핑 2',
    description: '유료회원 전용 TTS / AI 오디오 브리핑',
    audioSrc: '/audio/sample-02.mp3',
    duration: '유료회원 전용',
    isFree: false,
    isLocked: true,
  },
  {
    id: 'audio-sample-003',
    title: 'AI 오디오 브리핑 3',
    description: '유료회원 전용 TTS / AI 오디오 브리핑',
    audioSrc: '/audio/sample-03.mp3',
    duration: '유료회원 전용',
    isFree: false,
    isLocked: true,
  },
];
