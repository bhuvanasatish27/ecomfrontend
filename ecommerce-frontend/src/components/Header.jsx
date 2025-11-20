import { Link } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <header className="nav-modern">
      <div className="nav-left">
        <h2 className="brand">E-Shop</h2>
      </div>

      <nav className="nav-right">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/cart" className="nav-item">Cart ({cartCount})</Link>
        <Link to="/checkout" className="nav-item btn-primary">Checkout</Link>
      </nav>
    </header>
  );
}


