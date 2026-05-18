import type { Book } from '../../types/book';

const statusLabel: Record<Book['status'], string> = {
  available: '공개',
  'coming-soon': '준비 중',
  archive: '아카이브',
};

export function BookCard({ book }: { book: Book }) {
  return (
    <article className="card book-card">
      <img className="book-cover" src={book.coverImage} alt={`${book.title} 표지 placeholder`} />
      <div className="card-body">
        <div className="card-meta">
          <span>{book.author}</span>
          <span>{statusLabel[book.status]}</span>
        </div>
        <h3>{book.title}</h3>
        {book.subtitle ? <p className="subtitle">{book.subtitle}</p> : null}
        <p>{book.description}</p>
        <div className="tag-list" aria-label={`${book.title} 태그`}>
          {book.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
