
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
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBook, setSelectedBook] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [authToken, setAuthToken] = useState(
    () => localStorage.getItem("authToken") || ""
  );

  const [showCart, setShowCart] = useState(false);

  const [showAdmin, setShowAdmin] = useState(
    () =>
      localStorage.getItem("currentPage") === "admin" &&
      JSON.parse(localStorage.getItem("currentUser") || "null")?.role === "admin"
  );

  const [showAdminOrders, setShowAdminOrders] = useState(
    () =>
      localStorage.getItem("currentPage") === "adminOrders" &&
      JSON.parse(localStorage.getItem("currentUser") || "null")?.role === "admin"
  );

  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [returnToCheckout, setReturnToCheckout] = useState(false);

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

    if (returnToCheckout) {
      setShowCheckout(true);
      setReturnToCheckout(false);
    }
  };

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

  const removeFromCart = (bookId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== bookId)
    );
  };

  // Return to the main bookstore content
  const goToMainContent = () => {
    localStorage.removeItem("currentPage");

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

  // Scroll to About without changing the current page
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

        onOpenCart={() => {
          localStorage.removeItem("currentPage");

          setShowCart(true);
          setShowCheckout(false);
          setShowAdmin(false);
          setShowAdminOrders(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
        }}

        onOpenAdmin={() => {
          localStorage.setItem("currentPage", "admin");

          setShowAdmin(true);
          setShowAdminOrders(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
          setSelectedBook(null);
        }}

        onOpenAdminOrders={() => {
          localStorage.setItem("currentPage", "adminOrders");

          setShowAdminOrders(true);
          setShowAdmin(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowOrderHistory(false);
          setShowLogin(false);
          setShowRegister(false);
          setSelectedBook(null);
        }}

        onOpenOrderHistory={() => {
          localStorage.removeItem("currentPage");

          setShowOrderHistory(true);
          setShowAdminOrders(false);
          setShowAdmin(false);
          setShowCart(false);
          setShowCheckout(false);
          setShowLogin(false);
          setShowRegister(false);
          setSelectedBook(null);
        }}

        onOpenLogin={() => {
          localStorage.removeItem("currentPage");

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

        onLogout={() => {
          const wasCheckingOut = showCheckout;

          localStorage.removeItem("authToken");
          localStorage.removeItem("currentUser");
          localStorage.removeItem("currentPage");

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
            setReturnToCheckout(true);
            setShowLogin(true);
          } else {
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
            setShowCheckout(false);
          }}
        />
      ) : showCart ? (
        <Cart
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={() => {
            if (!authToken) {
              setReturnToCheckout(true);
              setShowCart(false);
              setShowLogin(true);
            } else {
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
