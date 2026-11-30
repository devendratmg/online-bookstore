
function BookDetails({ book, onBack, onAddToCart }) {
  return (
    <section className="book-details">
      <button onClick={onBack}>
        Back to Books
      </button>

      <div className="book-details-content">
        <img
          src={book.image}
          alt={book.title}
        />

        <div className="book-details-info">
          <h2>{book.title}</h2>
          <p>Author: {book.author}</p>
          <p>Category: {book.category}</p>
          <h3>Rs. {book.price}</h3>
          <p>{book.description}</p>

          <button onClick={onAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default BookDetails;
