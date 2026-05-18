import { BookCard } from '../cards/BookCard';
import { bookArchive, latestBooks } from '../../data/books';

export function BookArchiveSection() {
  return (
    <section className="section" id={bookArchive.sectionId} aria-labelledby="books-title">
      <div className="section-heading">
        <p className="eyebrow">{bookArchive.eyebrow}</p>
        <h2 id="books-title">{bookArchive.title}</h2>
        <p>{bookArchive.description}</p>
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
