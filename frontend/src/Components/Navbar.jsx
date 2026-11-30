
function Navbar({ cartCount }) {
  return (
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
  );
}

export default Navbar;
