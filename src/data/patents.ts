import type { Patent } from '../types/patent';

export const patentsIntro = {
  sectionId: 'patents',
  eyebrow: 'Patent Pipeline',
  title: '특허 및 지식재산 파이프라인',
  description: '특허 정보는 실제 등록 자료가 확정되는 대로 이 데이터 파일에서만 갱신하며, 기술분석·문서화·사업화 단계의 IP 파이프라인으로 관리합니다.',
};

export const patents: Patent[] = [
  {
    id: 'patent-001',
    title: 'IP 콘텐츠 플랫폼 관련 특허',
    registrationNumber: '등록번호 입력 예정',
    summary: '도서, 오디오 브리핑, 회원 콘텐츠와 연결될 플랫폼형 특허 후보 정보를 준비 중입니다.',
    status: 'preparing',
    category: 'IP 플랫폼',
  },
  {
    id: 'patent-002',
    title: 'AI 음성 콘텐츠 활용 관련 특허',
    registrationNumber: '등록번호 입력 예정',
    summary: 'AI 낭독과 콘텐츠 브리핑 서비스 확장을 위한 지식재산 설계 정보를 정리할 예정입니다.',
    status: 'preparing',
    category: 'AI 오디오',
  },
];
