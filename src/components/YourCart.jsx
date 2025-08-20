import React from "react";

function YourCart() {
  return (
    <div className="your-cart">
      <div className="your-cart-text">Your Cart({})</div>
      <div className="items">
        <img className="cake" src="./images/cart-cake.svg" alt="" />
      <p>Your added items will appear here</p>
      </div>
    </div>
  );
}

export default YourCart;
