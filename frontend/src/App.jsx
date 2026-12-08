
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

  const [showCart, setShowCart] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showAdminOrders, setShowAdminOrders] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [currentUser, setCurrentUser] = useState(null);
  const [authToken, setAuthToken] = useState("");

  const fetchBooks = () => {
    axios.get("http://localhost:5000/books")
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

  const handleLogin = (data) => {
    setAuthToken(data.token);
    setCurrentUser(data.user);

    setShowLogin(false);
    setShowRegister(false);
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

  return (
    <div>

<Navbar
  cartCount={cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )}
  onOpenCart={() => {
    setShowCart(true);
    setShowAdmin(false);
    setShowAdminOrders(false);
    setShowOrderHistory(false);
    setShowLogin(false);
    setShowRegister(false);
  }}
  onOpenAdmin={() => {
    setShowAdmin(true);
    setShowAdminOrders(false);
    setShowCart(false);
    setShowLogin(false);
    setShowRegister(false);
    setShowCheckout(false);
    setSelectedBook(null);
  }}
  onOpenAdminOrders={() => {
    setShowAdminOrders(true);
    setShowAdmin(false);
    setShowCart(false);
    setShowLogin(false);
    setShowRegister(false);
    setShowCheckout(false);
    setSelectedBook(null);
  }}
  onOpenOrderHistory={() => {
    setShowOrderHistory(true);
    setShowAdminOrders(false);
    setShowAdmin(false);
    setShowCart(false);
    setShowLogin(false);
    setShowRegister(false);
    setShowCheckout(false);
    setSelectedBook(null);
 }}
  onOpenLogin={() => {
    setShowLogin(true);
    setShowRegister(false);
    setShowAdmin(false);
    setShowAdminOrders(false);
    setShowCart(false);
    setShowCheckout(false);
    setSelectedBook(null);
  }}
  currentUser={currentUser}
  onLogout={() => {
    setCurrentUser(null);
    setAuthToken("");
    setShowAdmin(false);
    setShowAdminOrders(false);
    setShowCart(false);
    setShowCheckout(false);
    setShowLogin(false);
    setShowRegister(false);
    setSelectedBook(null);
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
          onCheckout={() => setShowCheckout(true)}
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
