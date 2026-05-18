import type { Patent } from '../types/patent';

export const patentsIntro = {
  sectionId: 'patents',
  eyebrow: 'Patent Application Pipeline',
  title: '특허출원 현황과 확장 계획',
  description: '특허 정보는 출원 흐름을 중심으로 갱신하며, 기술분석·문서화·사업화 단계의 지식재산 파이프라인으로 관리합니다.',
};

export const patents: Patent[] = [
  {
    id: 'patent-001',
    title: '콘텐츠 플랫폼 관련 특허출원',
    applicationInfo: '출원 정보 정리 단계',
    summary: '도서, 오디오 브리핑, 회원 콘텐츠와 연결될 플랫폼형 특허출원 후보 정보를 정리합니다.',
    status: 'pending',
    category: '콘텐츠 플랫폼',
  },
  {
    id: 'patent-002',
    title: 'AI 음성 콘텐츠 활용 관련 특허출원',
    applicationInfo: '출원 정보 정리 단계',
    summary: 'AI 낭독과 콘텐츠 브리핑 서비스 확장을 위한 지식재산 설계 정보를 정리합니다.',
    status: 'pending',
    category: 'AI 오디오',
  },
];
