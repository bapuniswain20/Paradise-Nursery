import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/CartPage.css";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ₹{totalPrice}</p>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Subtotal: ₹{item.price * item.quantity}</p>
              <div className="controls">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))
      )}

      <div className="cart-actions">
        <Link to="/products" className="btn">Continue Shopping</Link>
        <button className="btn checkout">Checkout</button>
      </div>
    </div>
  );
};

export default CartPage;
