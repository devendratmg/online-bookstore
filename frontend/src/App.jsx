

import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Books from "./components/Books";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      <Navbar cartCount={cartCount} />

      <Hero />

      <Books
        onAddToCart={() => setCartCount(cartCount + 1)}
      />

      <About />

      <Footer />
    </div>
  );
}

export default App;
