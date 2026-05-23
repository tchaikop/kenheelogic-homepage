import { BookCard } from '../cards/BookCard';
import { bookArchive, latestBooks } from '../../data/books';

export function BookArchiveSection() {
  return (
    <section className="section" id={bookArchive.sectionId} aria-labelledby="books-title">
      <div className="section-heading">
        <p className="eyebrow">{bookArchive.eyebrow}</p>
        <h2 id="books-title">{bookArchive.title}</h2>
        <p>{bookArchive.description}</p>
        <div className="archive-action-guide" aria-label="대표 출간 아카이브 이용 안내">
          <span>표지 클릭</span>
          <span>교보문고 새 창</span>
          <span>공개 도서 보기</span>
        </div>
        <p className="section-note">{bookArchive.note}</p>
      </div>
      <div className="card-grid">
        {latestBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
