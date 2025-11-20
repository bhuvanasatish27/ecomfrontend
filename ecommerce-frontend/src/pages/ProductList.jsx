import { Link } from "react-router-dom";
import { useState } from "react";

export default function ProductList({ addToCart, setSelectedProduct }) {
  const products = [
    { id: 1, name: "Shirt", price: 499, category: "Clothing", image: "shirt.jpg" },
    { id: 2, name: "Shoes", price: 999, category: "Footwear", image: "shoe.jpg"},
    { id: 3, name: "Watch", price: 1499, category: "Accessories", image: "watch.jpg" },
    { id: 4, name: "Jeans", price: 799, category: "Clothing", image: "jeans.jpg" },

    // ⭐ Added more products
    { id: 5, name: "Saree", price: 1299, category: "Clothing", image: "saree.jpg" },
    { id: 6, name: "Handbag", price: 899, category: "Accessories", image: "bag.jpg" },
    { id: 7, name: "Sports Shoes", price: 1599, category: "Footwear", image: "sportshoes.jpg" },
    { id: 8, name: "Jacket", price: 1999, category: "Clothing", image: "jacket.jpg" },
    { id: 9, name: "Sunglasses", price: 699, category: "Accessories", image: "glasses.jpg" },
    { id: 10, name: "Kurti", price: 899, category: "Clothing", image: "kurti.jpg" },
    { id: 11, name: "Frock", price: 599, category: "Clothing", image: "frock.jpg" },
    { id: 12, name: "Cups", price: 899, category: "Home", image: "cups.jpg" },
  ];

  const categories = ["All", "Clothing", "Footwear", "Accessories"];

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      filterCategory === "All" ? true : p.category === filterCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="product-container">
      <h2>Products</h2>

      {/* Search + Filter */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="filter-dropdown"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Product List */}
      <div className="product-list">
        {filteredProducts.map((p) => (
          <div key={p.id} className="product-card">

            {/* ⭐ IMAGE ADDED HERE */}
           
            <img
             src={`/src/assets/${p.image}`}
             alt={p.name}
             className="product-img"
             />

            <h3>{p.name}</h3>
            <p>Category: {p.category}</p>
            <p>₹{p.price}</p>

            {/* ⭐ Gap added */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link
                to={`/product/${p.id}`}
                onClick={() => setSelectedProduct(p)}
                className="view-btn"
              >
                View
              </Link>

              <button onClick={() => addToCart(p)} className="cart-btn">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
