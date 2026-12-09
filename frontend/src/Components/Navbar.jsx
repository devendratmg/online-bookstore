
function Navbar({
  cartCount,
  onGoHome,
  onGoBooks,
  onGoAbout,
  onOpenCart,
  onOpenAdmin,
  onOpenAdminOrders,
  onOpenOrderHistory,
  onOpenLogin,
  currentUser,
  onLogout
}) {
  return (
    <nav>
      <h2>BookNest.</h2>

      <div>
        <a href="#" onClick={onGoHome}>
          Home
        </a>

        <a href="#books" onClick={onGoBooks}>
          Books
        </a>

        <a href="#about" onClick={onGoAbout}>
          About
        </a>

        <span onClick={onOpenCart} style={{ cursor: "pointer" }}>
          Cart: {cartCount}
        </span>
      </div>

      <div>
        {currentUser?.role === "admin" && (
          <>
            <button onClick={onOpenAdmin}>Admin</button>
            <button onClick={onOpenAdminOrders}>Orders</button>
          </>
        )}

        {currentUser?.role === "customer" && (
          <button onClick={onOpenOrderHistory}>
            My Orders
          </button>
        )}

        {currentUser ? (
          <>
            <span>Welcome, {currentUser.name}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <button onClick={onOpenLogin}>Login</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
