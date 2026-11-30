import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Cart from "./components/Cart";
import { useDispatch } from "react-redux";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;