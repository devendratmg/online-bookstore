
import { useState, useEffect } from "react";
import axios from "axios";

import AdminOrders from "./Components/AdminOrders";
import OrderHistory from "./Components/OrderHistory";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Books from "./Components/Books";
import BookDetails from "./Components/BookDetails";
import Cart from "./Components/Cart";
import Admin from "./Components/Admin";
import Checkout from "./Components/Checkout";
import Login from "./Components/Login";
import Register from "./Components/Register";

function App() {
  const savedPage = localStorage.getItem("currentPage");
  const savedToken = localStorage.getItem("authToken") || "";

  const getSavedUser = () => {
    try {
      const savedUser = localStorage.getItem("currentUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  };

  const savedUser = getSavedUser();

  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBook, setSelectedBook] = useState(null);

  // Restore cart after refresh
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cartItems");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Restore logged-in user
  const [currentUser, setCurrentUser] = useState(savedUser);
  const [authToken, setAuthToken] = useState(savedToken);

  // Restore the previously opened page
  const [showCart, setShowCart] = useState(
    savedPage === "cart"
  );

  const [showCheckout, setShowCheckout] = useState(
    savedPage === "checkout" && !!savedToken
  );

  const [showAdmin, setShowAdmin] = useState(
    savedPage === "admin" && savedUser?.role === "admin"
  );

  const [showAdminOrders, setShowAdminOrders] = useState(
    savedPage === "adminOrders" && savedUser?.role === "admin"
  );

  const [showOrderHistory, setShowOrderHistory] = useState(
    savedPage === "orderHistory" && !!savedToken
  );

  const [showLogin, setShowLogin] = useState(
    savedPage === "login" ||
      ((savedPage === "checkout" || savedPage === "orderHistory") &&
        !savedToken)
  );

  const [showRegister, setShowRegister] = useState(
    savedPage === "register"
  );

  // Remember if login should return the user to checkout
  const [returnToCheckout, setReturnToCheckout] = useState(
    () => localStorage.getItem("returnToCheckout") === "true"
  );

  // Fetch books
  const fetchBooks = () => {
    axios
      .get("http://localhost:5000/books")
      .then((response) => {
        setBooks(
          response.data.map((book) => ({
            ...book,
            id: book._id
          }))
        );
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
      });
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle successful login
  const handleLogin = (data) => {
    localStorage.setItem("authToken", data.token);
    localStorage.setItem("currentUser", JSON.stringify(data.user));

    setAuthToken(data.token);
    setCurrentUser(data.user);

    setShowLogin(false);
    setShowRegister(false);

    const savedDestination = localStorage.getItem("currentPage");
    const shouldReturnToCheckout =
      returnToCheckout ||
      localStorage.getItem("returnToCheckout") === "true";

    localStorage.removeItem("returnToCheckout");

    setReturnToCheckout(false);

    if (shouldReturnToCheckout) {
      localStorage.setItem("currentPage", "checkout");
      setShowCheckout(true);
      setShowOrderHistory(false);
    } else if (savedDestination === "orderHistory") {
      setShowOrderHistory(true);
      setShowCheckout(false);
    } else {
      localStorage.removeItem("currentPage");
    }
  };

  // Add book to cart
  const addToCart = (book) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === book.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...book, quantity: 1 }];
    });
  };

  // Update book quantity
  const updateQuantity = (bookId, change) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === bookId
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change)
            }
          : item
      )
    );
  };

  // Remove book from cart
  const removeFromCart = (bookId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== bookId)
    );
  };

  // Return to main bookstore content
  const goToMainContent = () => {
    localStorage.removeItem("currentPage");
    localStorage.removeItem("returnToCheckout");

    setShowCart(false);
    setShowCheckout(false);
    setShowAdmin(false);
    setShowAdminOrders(false);
    setShowOrderHistory(false);
    setShowLogin(false);
    setShowRegister(false);
    setSelectedBook(null);
    setReturnToCheckout(false);
  };

  // Scroll to About
  const goToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div>
      <Navbar
        cartCount={cartItems.reduce(
          (total, item) => total + item.quantity,
          0
        )}

        onGoHome={goToMainContent}
        onGoBooks={goToMainContent}
        onGoAbout={goToAbout}

        // Open Cart
        onOpenCart={() => {
          localStorage.setItem("currentPage", "cart");

          setShowCart(true);
          setShowCheckout(false);
          setShowAdmin(false);
          setShowAdminOrders(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
        }}

        // Open Admin
        onOpenAdmin={() => {
          localStorage.setItem("currentPage", "admin");

          setShowAdmin(true);
          setShowAdminOrders(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
        }}

        // Open Admin Orders
        onOpenAdminOrders={() => {
          localStorage.setItem("currentPage", "adminOrders");

          setShowAdminOrders(true);
          setShowAdmin(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
        }}

        // Open My Orders
        onOpenOrderHistory={() => {
          localStorage.setItem("currentPage", "orderHistory");

          setShowOrderHistory(true);
          setShowAdminOrders(false);
          setShowAdmin(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowLogin(false);
          setShowRegister(false);
        }}

        // Open Login
        onOpenLogin={() => {
          localStorage.setItem("currentPage", "login");
          localStorage.removeItem("returnToCheckout");

          setShowLogin(true);
          setShowRegister(false);
          setShowAdmin(false);
          setShowAdminOrders(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setSelectedBook(null);
          setReturnToCheckout(false);
        }}

        currentUser={currentUser}

        // Logout
        onLogout={() => {
          const wasCheckingOut = showCheckout;

          localStorage.removeItem("authToken");
          localStorage.removeItem("currentUser");

          setCurrentUser(null);
          setAuthToken("");

          setShowAdmin(false);
          setShowAdminOrders(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowRegister(false);
          setSelectedBook(null);

          if (wasCheckingOut) {
            localStorage.setItem("currentPage", "login");
            localStorage.setItem("returnToCheckout", "true");

            setReturnToCheckout(true);
            setShowLogin(true);
          } else {
            localStorage.removeItem("currentPage");
            localStorage.removeItem("returnToCheckout");

            setReturnToCheckout(false);
            setShowLogin(false);
          }
        }}
      />

      <Hero
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {showOrderHistory ? (
        <OrderHistory authToken={authToken} />
      ) : showAdminOrders ? (
        <AdminOrders authToken={authToken} />
      ) : showAdmin ? (
        <Admin
          books={books}
          onBookAdded={fetchBooks}
          authToken={authToken}
        />
      ) : showLogin ? (
        <Login
          onLogin={handleLogin}
          onShowRegister={() => {
            localStorage.setItem("currentPage", "register");

            setShowLogin(false);
            setShowRegister(true);
          }}
          message={
            returnToCheckout
              ? "You must log in first to purchase books. Please log in to continue to checkout."
              : ""
          }
        />
      ) : showRegister ? (
        <Register
          onShowLogin={() => {
            localStorage.setItem("currentPage", "login");

            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      ) : showCheckout ? (
        <Checkout
          cartItems={cartItems}
          authToken={authToken}
          onOrderPlaced={() => {
            setCartItems([]);

            localStorage.removeItem("currentPage");
            localStorage.removeItem("returnToCheckout");

            setShowCheckout(false);
            setReturnToCheckout(false);
          }}
        />
      ) : showCart ? (
        <Cart
          cartItems={cartItems}
          onClose={() => {
            localStorage.removeItem("currentPage");
            setShowCart(false);
          }}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={() => {
            if (!authToken) {
              localStorage.setItem("currentPage", "login");
              localStorage.setItem("returnToCheckout", "true");

              setReturnToCheckout(true);
              setShowCart(false);
              setShowLogin(true);
            } else {
              localStorage.setItem("currentPage", "checkout");

              setShowCart(false);
              setShowCheckout(true);
            }
          }}
        />
      ) : selectedBook ? (
        <BookDetails
          book={selectedBook}
          onBack={() => setSelectedBook(null)}
          onAddToCart={() => addToCart(selectedBook)}
        />
      ) : (
        <Books
          books={books}
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onAddToCart={addToCart}
          onViewDetails={setSelectedBook}
        />
      )}

      <About />
      <Footer />
    </div>
  );
}

export default App;
