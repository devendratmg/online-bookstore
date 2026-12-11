import { useState } from "react";
import {
  BookOpen,
  Home,
  BookMarked,
  Info,
  ShoppingCart,
  UserRound,
  Package,
  LayoutDashboard,
  ClipboardList,
  LogIn,
  LogOut,
  Menu,
  X
} from "lucide-react";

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
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleNavigation = (callback) => {
    if (callback) callback();
    closeMenu();
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="navbar-logo"
        onClick={() => handleNavigation(onGoHome)}
      >
        <BookOpen size={28} />
        <h2>BookNest<span>.</span></h2>
      </div>

      {/* Main Navigation */}
      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

        <a href="#" onClick={() => handleNavigation(onGoHome)}>
          <Home size={17} />
          Home
        </a>

        <a href="#books" onClick={() => handleNavigation(onGoBooks)}>
          <BookMarked size={17} />
          Books
        </a>

        <a href="#about" onClick={() => handleNavigation(onGoAbout)}>
          <Info size={17} />
          About
        </a>

        <button
          className="navbar-cart"
          onClick={() => handleNavigation(onOpenCart)}
        >
          <ShoppingCart size={19} />
          Cart
          <span className="cart-count">{cartCount}</span>
        </button>

        {/* Admin Links */}
        {currentUser?.role === "admin" && (
          <>
            <button onClick={() => handleNavigation(onOpenAdmin)}>
              <LayoutDashboard size={17} />
              Admin
            </button>

            <button onClick={() => handleNavigation(onOpenAdminOrders)}>
              <ClipboardList size={17} />
              Orders
            </button>
          </>
        )}

        {/* Customer Orders */}
        {currentUser?.role === "customer" && (
          <button onClick={() => handleNavigation(onOpenOrderHistory)}>
            <Package size={17} />
            My Orders
          </button>
        )}

        {/* User Account */}
        {currentUser ? (
          <div className="navbar-user">
            <div className="user-icon">
              <UserRound size={18} />
            </div>

            <span>Hi, {currentUser.name}</span>

            <button
              className="navbar-logout"
              onClick={() => {
                closeMenu();
                onLogout();
              }}
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        ) : (
          <button
            className="navbar-login"
            onClick={() => handleNavigation(onOpenLogin)}
          >
            <LogIn size={17} />
            Login
          </button>
        )}

      </div>

      {/* Mobile Menu Button */}
      <button
        className="navbar-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

    </nav>
  );
}

export default Navbar;
