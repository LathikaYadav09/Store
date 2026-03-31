import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Products from "./Pages/Products/Products";
import Cart from "./Pages/Cart/Cart";
import Login from "./Pages/Login/Login";

const App = () => {
  const [cart, setCart] = useState([]); // 🛒 cart state

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* pass setCart */}
        <Route path="/products" element={<Products setCart={setCart} />} />

        {/* pass cart */}
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;