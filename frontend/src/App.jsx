

// function App() {
//   return (
//     <div>
//       <h1>Welcome to BookNest</h1>
//       <p>Your Online Bookstore</p>
//     </div>
//   );
// }

// export default App;


function App() {
  return (
    <div>
      <nav>
        <h2>BookNest.</h2>

        <div>
          <a href="#">Home</a>
          <a href="#books">Books</a>
          <a href="#about">About</a>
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

    <div className="book-card">
      <img src="https://covers.openlibrary.org/b/title/Atomic%20Habits-M.jpg" alt="Atomic Habits"/>
      <h3>Atomic Habits</h3>
      <p>James Clear</p>
      <h4>Rs. 850</h4>
    </div>

    <div className="book-card">
      <img src="https://covers.openlibrary.org/b/title/The%20Alchemist-M.jpg" alt="The Alchemist"/>
      <h3>The Alchemist</h3>
      <p>Paulo Coelho</p>
      <h4>Rs. 550</h4>
    </div>

  </div>

</section>

      <h1>Welcome to BookNest</h1>
      <p>Your Online Bookstore</p>
    </div>
  );
}

export default App;
