import { BookCard } from '../cards/BookCard';
import { books, patentBooks } from '../../data/books';

export function PatentBooksSection() {
  const featuredBooks = books.slice(0, 2);

  return (
    <section className="section" id={patentBooks.sectionId} aria-labelledby="patent-books-title">
      <div className="section-heading">
        <p className="eyebrow">{patentBooks.eyebrow}</p>
        <h2 id="patent-books-title">{patentBooks.title}</h2>
        <p>{patentBooks.description}</p>
      </div>
      <div className="card-grid two-column">
        {featuredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
