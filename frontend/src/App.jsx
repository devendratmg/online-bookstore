

// function App() {
//   return (
//     <div>
//       <h1>Welcome to BookNest</h1>
//       <p>Your Online Bookstore</p>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    price: 850,
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-M.jpg"
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 550,
    image: "https://covers.openlibrary.org/b/isbn/9780061122415-M.jpg"
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 700,
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-M.jpg"
  }
];

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      <nav>
        <h2>BookNest.</h2>

        <div>
          <a href="#">Home</a>
          <a href="#books">Books</a>
          <a href="#about">About</a>
          <span>Cart: {cartCount}</span>
        </div>

        <button>Login</button>
      </nav>

      <section className="hero">
        <h1>Discover Your Next Favorite Book</h1>

        <p>
          Explore a world of stories, knowledge
          and imagination.
        </p>

        <input
          type="text"
          placeholder="Search for books..."
        />

        <button>Search</button>
      </section>

      <section className="books" id="books">
        <h2>Featured Books</h2>

        <div className="book-container">
          {books.map((book) => (
            <div className="book-card" key={book.id}>
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: "150px",
                  height: "200px",
                  objectFit: "cover",
                  display: "block"
                }}
              />

              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <h4>Rs. {book.price}</h4>

              <button
                onClick={() => setCartCount(cartCount + 1)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2>About BookNest</h2>

        <p>
          BookNest is your online destination for discovering
          and exploring books. Find your next favorite read with us.
        </p>
      </section>

      <footer>
        <h3>BookNest.</h3>
        <p>Your next favorite book is waiting.</p>
        <p>© 2026 BookNest. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
