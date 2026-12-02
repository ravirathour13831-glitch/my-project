import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function About() {
  const { name } = useParams();
  const navigate = useNavigate();

  // Redux से Cart की value
  const cartItems = useSelector((state) => state.cart.value);

  return (
    <div>
      <h1
        className="crazy-btn"
        onClick={() => navigate("/cart")}
      >
        Product
      </h1>

      <h1>About Page</h1>

      <h2>Welcome {name || "Guest"}</h2>

      <h2>Cart Value: {cartItems}</h2>
    </div>
  );
}

export default About;