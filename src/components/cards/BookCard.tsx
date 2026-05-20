import type { Book } from '../../types/book';

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="book-cover-card">
      <a className="book-cover-link" href={book.kyoboUrl} target="_blank" rel="noreferrer" aria-label={`${book.title} 교보문고 페이지 열기`}>
        <img className="book-cover" src={book.coverImage} alt={`${book.title} 표지`} />
        <span className="book-cover-overlay">
          <span className="book-cover-author">{book.author} 지음</span>
          <strong>{book.title}</strong>
          <span className="book-cover-cta">교보문고에서 보기 ↗</span>
        </span>
      </a>
    </article>
  );
}
