

import BookCard from "./BookCard";
import books from "../Data/books";

function Books({
  searchTerm,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  onViewDetails
}) {

  const filteredBooks = books.filter((book) => {
  const matchesSearch =
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    book.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <section className="books" id="books">
      <h2>Featured Books</h2>
      <div className="category-filters">
  <button onClick={() => onCategoryChange("All")}>
    All
  </button>

  <button onClick={() => onCategoryChange("Self-help")}>
    Self-help
  </button>

  <button onClick={() => onCategoryChange("Fiction")}>
    Fiction
  </button>

  <button onClick={() => onCategoryChange("Finance")}>
    Finance
  </button>
</div>

      <div className="book-container">
      {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAddToCart={onAddToCart}
            onViewDetails={() => onViewDetails(book)}
          />
        ))}
      </div>
    </section>
  );
}

export default Books;