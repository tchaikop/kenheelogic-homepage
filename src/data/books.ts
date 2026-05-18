import bookCoverDefault from '../assets/images/book-cover-default.svg';
import type { Book } from '../types/book';

export const bookArchive = {
  sectionId: 'books',
  eyebrow: 'Kyobo eBook Publishing Status',
  title: '최신 출간 현황',
  description:
    '캔히로직이 교보문고에 공개한 전자책 출간 흐름을 최신순으로 보여주는 공개 현황판입니다. 홈페이지 안에서 책을 상세 소개하기보다, 계속 출간되는 전자책 라인업을 빠르게 확인할 수 있도록 구성했습니다.',
  note: '출간일과 displayOrder를 기준으로 최신 항목이 먼저 노출됩니다.',
};

export const books: Book[] = [
  {
    id: 'book-006',
    title: 'AI 자동화 시대의 R&D 메모',
    description: 'AI 기반 연구개발과 지식재산 운영을 연결하는 캔히로직 전자책 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-18',
    displayOrder: 600,
    platform: '교보문고 전자책',
    tags: ['AI R&D', '운영', '전자책'],
  },
  {
    id: 'book-005',
    title: '특허 자동화 워크플로 노트',
    description: '특허 문서화, 아이디어 정리, 자동화 실험을 전자출판 콘텐츠로 축적한 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-18',
    displayOrder: 590,
    platform: '교보문고 전자책',
    tags: ['특허 자동화', '문서화', '워크플로'],
  },
  {
    id: 'book-004',
    title: '전자책 시드 아카이브',
    description: '전자책 한 권을 향후 특허, 오디오, 멤버십 콘텐츠로 확장 가능한 지식재산 시드로 기록한 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-17',
    displayOrder: 580,
    platform: '교보문고 전자책',
    tags: ['전자출판', '시드', '콘텐츠'],
  },
  {
    id: 'book-003',
    title: '특허 기반 콘텐츠 전략',
    description: '기술 키워드와 콘텐츠 기획을 지식재산 포트폴리오 관점으로 연결한 전자책 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-17',
    displayOrder: 570,
    platform: '교보문고 전자책',
    tags: ['특허', '전략', '라이선싱'],
  },
  {
    id: 'book-002',
    title: 'AI 오디오 브리핑 기획서',
    description: 'AI 낭독 샘플과 디지털 브리핑 서비스로 확장할 전자책 기반 콘텐츠 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-16',
    displayOrder: 560,
    platform: '교보문고 전자책',
    tags: ['AI 낭독', '디지털 브리핑', '멤버십'],
  },
  {
    id: 'book-001',
    title: 'KenheeLogic 콘텐츠 북',
    description: '캔히로직의 콘텐츠 흐름, 특허 후보, 기술분석 관점을 연결하는 전자책 출간 항목입니다.',
    coverImage: bookCoverDefault,
    publishedAt: '2026-05-15',
    displayOrder: 550,
    platform: '교보문고 전자책',
    tags: ['R&D', '콘텐츠', '자산'],
  },
];

const toTime = (date: string) => new Date(`${date}T00:00:00+09:00`).getTime();

export const latestBooks = [...books].sort((a, b) => {
  const dateDelta = toTime(b.publishedAt) - toTime(a.publishedAt);

  if (dateDelta !== 0) {
    return dateDelta;
  }

  return b.displayOrder - a.displayOrder;
});
