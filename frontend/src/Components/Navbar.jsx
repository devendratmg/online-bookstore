
function Navbar({ cartCount, onOpenCart, onOpenAdmin }) {
  return (
    <nav>
      <h2>BookNest.</h2>

      <div>
        <a href="#">Home</a>
        <a href="#books">Books</a>
        <a href="#about">About</a>
       <span onClick={onOpenCart} style={{ cursor: "pointer" }}>
        Cart: {cartCount}
       </span>
      </div>

      <div>
        <button onClick={onOpenAdmin}>Admin</button>
        <button>Login</button>
      </div>
    </nav>
  );
}

export default Navbar;
