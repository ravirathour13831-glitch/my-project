
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.value);
  const arr = []

  return (
    <nav className="navbar">

      <div className="logo">
        <span>⚡</span> SHOP<span className="logo-highlight">X</span>
      </div>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/cart">My Cart</NavLink>
       <NavLink to="/about">About</NavLink>
        <a href="#contact">Contact</a>
        <Link to = "/cartoon"> Cartoon</Link>

        
      </div>

      <div className="nav-right">
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
        />

        <NavLink to="/cart" className="nav-cart">
          🛒 Cart
          <span className="cart-count">{cartItems}</span>
        </NavLink>
      </div>

    </nav>
  );
}

export default Navbar;
