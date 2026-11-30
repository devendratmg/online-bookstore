function Hero({ searchTerm, onSearchChange }) {
  return (
    <section className="hero">
      <h1>Discover Your Next Favorite Book</h1>

      <p>
        Explore a world of stories, knowledge
        and imagination.
      </p>

      <input
       type="text"
       placeholder="Search for books..."
       value={searchTerm}
       onChange={(e) => onSearchChange(e.target.value)}
     />

      <button>Search</button>
    </section>
  );
}

export default Hero;