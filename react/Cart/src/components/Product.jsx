
import { useDispatch } from "react-redux";
import { addItem, removeItem } from "../redux/slice";
import { toast, Toaster } from "sonner";
import { useState } from "react";
import { useRef } from "react";

function Product() {
  const dispatch = useDispatch();

  const [visible, setVisible] = useState(true);
  const inputref = useRef(null);

  const product = {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
  };

  const handleRemove = () => {
    const result = window.confirm("Are you sure you want to remove this item?");

    if (result) {
      toast.info("Product will be removed in 3 seconds!");

      setTimeout(() => {
        setVisible(false);
      inputref.current.remove();
        toast.success("Product removed!");
      }, 3000);
    }
  };

  return (
    <div className="shop-container">
      <Toaster richColors />

      
        <div ref={inputref} className="product-card" style={{ position: "relative" }}>
          <button
            onClick={handleRemove}
            style={{
              position: "absolute",
              top: "15px",
              right: "15px",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>

          <div className="product-badge">BEST SELLER</div>

          <div className="image-box">
            <img src="YOUR_EXISTING_BASE64_IMAGE" alt={product.name} />
          </div>

          <div className="product-info">
            <p className="category">PREMIUM AUDIO</p>

            <h2>{product.name}</h2>

            <p className="description">
              Experience premium sound with wireless freedom.
            </p>

            <div className="price">
              ₹{product.price}
              <span>₹2999</span>
            </div>

            <div className="button-container">
              <button
                className="cart-btn"
                onClick={() => {
                  dispatch(addItem(product.id));
                  toast.success("Added to cart!");
                }}
              >
                + Add to Cart
              </button>

              <button
                className="remove-btn"
                onClick={() => {
                  dispatch(removeItem(product.id));
                  toast.info("Removed from cart!");
                }}
              >
                Remove from Cart
              </button>
            </div>
          </div>
        </div>
      
    </div>
  );
}

export default Product;
