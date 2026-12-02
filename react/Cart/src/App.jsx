import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Cartoon from "./components/Cartoon";
import About from "./components/About";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/cart/:fname?" element={<Cart />} />
        <Route path="/cartoon" element={<Cartoon />} />
        <Route path="/about/:name?" element={<About />} />
      </Routes>
    </>
  );
}

export default App;