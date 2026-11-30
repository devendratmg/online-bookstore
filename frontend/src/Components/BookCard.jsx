function BookCard({ book, onAddToCart, onViewDetails }) {
  return (
    <div className="book-card">
      <img
        src={book.image}
        alt={book.title}
      />

      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <h4>Rs. {book.price}</h4>

      <button onClick={onAddToCart}> Add to Cart</button>
      <button onClick={onViewDetails}>View Details</button>
    </div>
  );
}

export default BookCard;