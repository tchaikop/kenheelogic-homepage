import type { Book } from '../../types/book';

const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function BookCard({ book }: { book: Book }) {
  const publishedDate = dateFormatter.format(new Date(`${book.publishedAt}T00:00:00+09:00`));

  return (
    <article className="card book-card">
      <img className="book-cover" src={book.coverImage} alt={`${book.title} 표지`} />
      <div className="card-body">
        <div className="card-meta">
          <span>{book.platform}</span>
          <time dateTime={book.publishedAt}>{publishedDate}</time>
        </div>
        <h3>{book.title}</h3>
        <p>{book.description}</p>
        <div className="tag-list" aria-label={`${book.title} 태그`}>
          {book.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {book.kyoboUrl ? (
          <a className="book-link" href={book.kyoboUrl} target="_blank" rel="noreferrer">
            교보문고에서 보기
          </a>
        ) : null}
      </div>
    </article>
  );
}
