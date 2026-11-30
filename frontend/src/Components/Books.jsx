import BookCard from "./BookCard";
import books from "../data/books";

function Books({ onAddToCart }) {
  return (
    <section className="books" id="books">
      <h2>Featured Books</h2>

      <div className="book-container">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Books;