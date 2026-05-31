import type { AudioSample } from '../types/audio';

export const premiumAudiobookPath = '/premium/audiobook';

export const audioBriefingIntro = {
  sectionId: 'audio',
  eyebrow: 'Audio Briefing',
  title: 'TTS 오디오 브리핑',
  description:
    '캔히로직 출간 도서를 기반으로 제작한 TTS 오디오 브리핑입니다. 신간 오디오북과 요약 콘텐츠는 제작이 완료되는 대로 순차적으로 업로드할 예정이니 많은 이용 바랍니다.',
  cta: '오디오북 아카이브 보기',
};

export const audioSamples: AudioSample[] = [
  {
    id: 'tts-001',
    title: 'TTS 1',
    description: 'AI 특허사냥 2.0',
    imageSrc: '/images/audiobooks/ai-patent-hunting-2-thumbnail.png',
    youtubeUrl: 'https://youtu.be/8kFzdq49cSk?si=2DaIjgNb7XFT3bfu',
    badge: 'TTS 대표작',
  },
  {
    id: 'tts-002',
    title: 'TTS 2',
    description: '검색권력의 종말',
    imageSrc: '/images/audiobooks/end-of-search-power-thumbnail.png',
    youtubeUrl: 'https://youtu.be/WB7RzceBfXU?si=llJ-PNlOeVq7yBMR',
    badge: 'TTS 대표작',
  },
  {
    id: 'tts-003',
    title: 'TTS 3',
    description: '특허, 등록 전에 팔아라',
    imageSrc: '/images/audiobooks/sell-patent-before-registration-thumbnail.png',
    youtubeUrl: 'https://youtu.be/NuiIdcDkapk?si=x2eA_N78o2pyLEnN',
    badge: 'TTS 대표작',
  },
];
