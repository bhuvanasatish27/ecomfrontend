export default function Cart({ cart, setCart, setPage }) {

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>🛒 Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      <div style={styles.cartList}>
        {cart.map((item) => (
          <div key={item.id} style={styles.itemCard}>
            <div style={styles.itemHeader}>
              <h3>{item.name}</h3>
              <button style={styles.remove} onClick={() => removeItem(item.id)}>
                ✕
              </button>
            </div>

            <p style={styles.price}>₹{item.price}</p>

            <div style={styles.qtyBox}>
              <button style={styles.qtyButton} onClick={() => decreaseQty(item.id)}>-</button>
              <span style={styles.qtyValue}>{item.quantity}</span>
              <button style={styles.qtyButton} onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <p style={styles.subTotal}>Subtotal: ₹{item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      <div style={styles.totalBox}>
        <h2>Grand Total: ₹{total}</h2>
      </div>

      <button style={styles.checkoutButton} onClick={() => setPage("checkout")}>
        Proceed to Checkout →
      </button>
    </div>
  );
}

const styles = {
  page: {
    padding: "25px",
    maxWidth: "700px",
    margin: "auto",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "28px",
    color: "#333",
  },

  cartList: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  itemCard: {
    background: "white",
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    border: "1px solid #e5e5e5",
  },

  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  remove: {
    background: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "50%",
    cursor: "pointer",
    fontWeight: "bold",
  },

  price: {
    fontSize: "18px",
    margin: "10px 0",
    color: "#444",
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "10px",
  },

  qtyButton: {
    background: "#ececec",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
  },

  qtyValue: {
    fontSize: "18px",
    fontWeight: "600",
  },

  subTotal: {
    marginTop: "12px",
    fontSize: "16px",
    color: "#666",
  },

  totalBox: {
    marginTop: "25px",
    padding: "15px",
    background: "#f7f7f7",
    borderRadius: "10px",
    textAlign: "center",
    border: "1px solid #ddd",
  },

  checkoutButton: {
    marginTop: "20px",
    width: "100%",
    padding: "14px",
    background: "#4A5CFF",
    border: "none",
    color: "white",
    fontSize: "18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  },
};
