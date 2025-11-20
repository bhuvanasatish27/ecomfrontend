import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  return (
    <div className="checkout-container">
      <div className="checkout-card">
        <h1 className="checkout-title">Checkout</h1>

        <p className="checkout-info">
          Checkout features will go back;
        </p>

        <button
          className="checkout-btn"
          onClick={() => navigate("/")}
        >
          Back to Products
        </button>
      </div>
    </div>
  );
}
