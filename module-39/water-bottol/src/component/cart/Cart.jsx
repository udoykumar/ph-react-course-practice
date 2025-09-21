import React from "react";
import "./cart.css";

const Cart = ({ cart, handleRemoveFromCart }) => {
  return (
    <div className="cart-container">
      {cart.map((bottle) => (
        <div key={bottle.id}>
          <img className="cart-img" src={bottle.img} alt="" />
          <button onClick={() => handleRemoveFromCart(bottle.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
