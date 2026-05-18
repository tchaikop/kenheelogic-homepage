import bookPlaceholder from '../assets/images/book-placeholder.svg';
import type { Book } from '../types/book';

export const patentBooks = {
  sectionId: 'patent-books',
  eyebrow: 'Patent Books',
  title: '특허와 저작 콘텐츠를 함께 소개하는 핵심 도서 영역',
  description: '대표 IP와 연결되는 도서 콘텐츠를 우선 배치하고, 신간은 동일한 데이터 구조로 계속 추가할 수 있습니다.',
};

export const bookArchive = {
  sectionId: 'books',
  eyebrow: 'Book Archive',
  title: '도서 아카이브',
  description: '출간 예정 및 아카이브 도서를 카드형 구조로 정리합니다.',
};

export const books: Book[] = [
  {
    id: 'book-001',
    title: 'KenheeLogic IP 콘텐츠 북',
    subtitle: '공식 도서 정보 입력 예정',
    author: '조상철',
    description: '캔히로직의 IP 콘텐츠 흐름과 연결될 도서 소개 문구를 준비 중입니다.',
    coverImage: bookPlaceholder,
    status: 'coming-soon',
    tags: ['IP', '도서', '콘텐츠'],
  },
  {
    id: 'book-002',
    title: 'AI 오디오 브리핑 기획서',
    subtitle: '신간 후보 아카이브',
    author: '조상철',
    description: 'AI 낭독 샘플과 회원 전용 오디오 브리핑으로 확장할 콘텐츠 후보입니다.',
    coverImage: bookPlaceholder,
    status: 'archive',
    tags: ['AI 낭독', '오디오', '브리핑'],
  },
  {
    id: 'book-003',
    title: '특허 기반 콘텐츠 전략',
    subtitle: '특허 도서 연계 자료',
    author: '조상철',
    description: '특허와 도서 콘텐츠를 함께 설명하기 위한 1차 placeholder 자료입니다.',
    coverImage: bookPlaceholder,
    status: 'coming-soon',
    tags: ['특허', '전략', '플랫폼'],
  },
];
