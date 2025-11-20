import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import "./style.css";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Add to cart
  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  return (
    <div>
      <Header cartCount={cart.length} />

      <Routes>
        {/* Products Page */}
        <Route
          path="/"
          element={
            <ProductList
              addToCart={addToCart}
              setSelectedProduct={setSelectedProduct}
            />
          }
        />

        {/* Product Detail Page */}
        <Route
          path="/product/:id"
          element={
            <ProductDetail
              product={selectedProduct}
              addToCart={addToCart}
            />
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />

        {/* Checkout Page */}
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
}

export default App;
