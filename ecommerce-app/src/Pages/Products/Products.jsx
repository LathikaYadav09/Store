import { useState, useEffect } from "react";
import "./Products.css"; 
const Products = ({ setCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    alert("Added to cart 🛒");
  };

  return (
    <div className="container">
      {products.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} width="100" alt={item.title} />
          <h3>{item.title}</h3>
          <p>₹ {item.price}</p>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Products;