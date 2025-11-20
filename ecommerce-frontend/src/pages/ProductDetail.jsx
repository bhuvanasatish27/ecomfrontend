export default function ProductDetail({ product, setPage, addToCart }) {
  if (!product) {
    return <h2>No product selected</h2>;
  }

  return (
    <div className="product-detail">
      <button className="back-btn" onClick={() => setPage("products")}>
        ⬅ Back
      </button>

      <h1>{product.name}</h1>
      <img src={product.image} width="200" />

      <h2>₹ {product.price}</h2>

      <button
        className="add-btn"
        onClick={() => {
          addToCart(product);
          setPage("cart");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
