
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Books from "./Components/Books";
import BookDetails from "./Components/BookDetails";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <div>
      <Navbar cartCount={cartCount} />

      <Hero
       searchTerm={searchTerm}
       onSearchChange={setSearchTerm}
      />

      {selectedBook ? (
       <BookDetails
         book={selectedBook}
         onBack={() => setSelectedBook(null)}
         onAddToCart={() => setCartCount(cartCount + 1)}
       />
     ) : (
        <Books
           searchTerm={searchTerm}
           selectedCategory={selectedCategory}
           onCategoryChange={setSelectedCategory}
           onAddToCart={() => setCartCount(cartCount + 1)}
           onViewDetails={setSelectedBook}
        />
)}

      <About />

      <Footer />
    </div>
  );
}

export default App;

