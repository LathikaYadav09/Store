import "./Cart.css";

const Cart = ({ cart, setCart }) => {

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <h3>Cart is empty</h3>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} width="80" alt={item.title} />

              <div className="cart-details">
                <h3>{item.title}</h3>
                <p>₹ {item.price}</p>
              </div>

              <button onClick={() => removeItem(index)}>Remove</button>
            </div>
          ))}

          <div className="cart-total">
            Total: ₹ {total}
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;