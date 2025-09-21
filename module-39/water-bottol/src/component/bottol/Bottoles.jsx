import React, { use, useEffect, useState } from "react";
import {
  addToStoreCart,
  getStoreCart,
  removeFromCart,
} from "../../utilities/Localstorage";
import Cart from "../cart/Cart";

const Bottoles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([]);
  // const [cartImg, setCartImg] = useState([]);

  const handleAddToCart = (bottol) => {
    const newCart = [...cart, bottol];
    setCart(newCart);

    // save the bottole id in the storage

    addToStoreCart(bottol.id);
    // handleImg(bottol.img);
  };
  const handleRemoveFromCart = (id) => {
    const remainingCart = cart.filter((bottle) => bottle.id != id);
    setCart(remainingCart);
    removeFromCart();
  };
  // const handleImg = (image) => {
  //   console.log(image);
  //   const newImg = [...cartImg, image];
  //   console.log(newImg);
  //   setCartImg(newImg);
  // };
  const bottles = use(bottlesPromise);

  useEffect(() => {
    const storedcartId = getStoreCart();
    const storedCart = [];
    for (const id of storedcartId) {
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }
    setCart(storedCart);
  }, [bottles]);
  return (
    <div>
      <h1>Bottol List {bottles.length}</h1>
      <h3>Cart: {cart.length}</h3>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
      {/* <div className="img-container">
        {cartImg.map((img, ind) => (
          <img width={100} key={ind} src={img} />
        ))}
      </div> */}
      <div className="card-parent">
        {bottles.map((bottol) => (
          <div key={bottol.id} className="card">
            <img src={bottol.img} alt="" />
            <h1>{bottol.name}</h1>
            <p>{bottol.price}</p>
            <p> {bottol.category} </p>
            <h3>{bottol.ratings}</h3>
            <button onClick={() => handleAddToCart(bottol)}>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Bottoles;
