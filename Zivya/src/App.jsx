import { Route, Routes, useSearchParams } from "react-router";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Products from "./Components/Products";
import Navbar from "./Components/Navbar";
import Cart from "./Components/Cart";
import Footer from "./Components/Footer";
import ProductDetails from "./Components/ProductDetails";
import { useState } from "react";
// import './App.css'

function App() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  function addTocart(product) {
    setCart((prevCart) => {
      const updateCart = [...prevCart, product];
      localStorage.setItem("cart", JSON.stringify(updateCart));
      return updateCart;
    });
  }

  function removeItem(id) {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter((item) => item.id !== id);

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  }

  return (
    <div>
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products addTocart={addTocart} />} />
        <Route
          path="/products/:id"
          element={<ProductDetails addTocart={addTocart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} removeItem={removeItem} />}
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
