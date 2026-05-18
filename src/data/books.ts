import bookPlaceholder from '../assets/images/book-placeholder.svg';
import type { Book } from '../types/book';

export const patentBooks = {
  sectionId: 'patent-books',
  eyebrow: 'Patent Intelligence Books',
  title: '특허 전략과 저작 콘텐츠를 연결하는 핵심 IP 북 컬렉션',
  description: '대표 도서는 단순 신간 진열이 아니라 발명 아이디어, 기술분석, 오디오 브리핑, 라이선싱 후보로 확장될 IP 시드 아카이브입니다.',
};

export const bookArchive = {
  sectionId: 'books',
  eyebrow: 'IP Content Archive',
  title: 'IP 콘텐츠 아카이브',
  description: '출간 예정 및 아카이브 도서를 지식재산 포트폴리오 관점에서 정리하고, 이후 특허·오디오·회원 리서치 데이터와 연결합니다.',
};

export const books: Book[] = [
  {
    id: 'book-001',
    title: 'KenheeLogic IP 콘텐츠 북',
    subtitle: '공식 도서 정보 입력 예정',
    author: '조상철',
    description: '캔히로직의 IP 콘텐츠 흐름, 특허 후보, 기술분석 관점을 연결할 기준 도서 자산입니다.',
    coverImage: bookPlaceholder,
    status: 'coming-soon',
    tags: ['IP', 'R&D', '콘텐츠 자산'],
  },
  {
    id: 'book-002',
    title: 'AI 오디오 브리핑 기획서',
    subtitle: '신간 후보 아카이브',
    author: '조상철',
    description: 'AI 낭독 샘플과 프리미엄 디지털 브리핑 서비스로 확장할 콘텐츠 실험 자산입니다.',
    coverImage: bookPlaceholder,
    status: 'archive',
    tags: ['AI 낭독', '디지털 브리핑', '멤버십'],
  },
  {
    id: 'book-003',
    title: '특허 기반 콘텐츠 전략',
    subtitle: '특허 도서 연계 자료',
    author: '조상철',
    description: '기술 키워드와 콘텐츠 기획을 특허 가능한 발명 포인트로 전환하기 위한 1차 placeholder 자료입니다.',
    coverImage: bookPlaceholder,
    status: 'coming-soon',
    tags: ['특허', '전략', '라이선싱'],
  },
];
