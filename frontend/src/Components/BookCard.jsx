function BookCard({ book, onAddToCart }) {
  return (
    <div className="book-card">
      <img
        src={book.image}
        alt={book.title}
      />

      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <h4>Rs. {book.price}</h4>

      <button onClick={onAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default BookCard;