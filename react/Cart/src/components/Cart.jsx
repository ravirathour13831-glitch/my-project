 import {useSelector,useDispatch} from "react-redux"
import { clearItem } from "../redux/slice";
import { useParams } from "react-router-dom";
function Cart() {
  const {fname} = useParams()
  console.log(fname)
    const selector = useSelector((e)=>e.cart.value)
    console.log(selector)
  const dispatch= useDispatch();

  return (
    <div>
      <h1>My Cart</h1>

      <p>Your cart is currently </p>

      <button>Continue Shopping</button>
     <button
  style={{
    background: "linear-gradient(135deg, #9333ea, #ec4899)",
    color: "white",
    padding: "12px 25px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  }}
  onClick={()=>dispatch(clearItem())}
>
  Clear Item
</button>
<div><h3>{fname}</h3></div>
    </div>
  );
}

export default Cart;
