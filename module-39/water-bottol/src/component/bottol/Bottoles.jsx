import React, { use, useState } from "react";

const Bottoles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([]);
  // const [cartImg, setCartImg] = useState([]);

  const handleAddToCart = (bottol) => {
    const newCart = [...cart, bottol];
    setCart(newCart);
    // handleImg(bottol.img);
  };
  // const handleImg = (image) => {
  //   console.log(image);
  //   const newImg = [...cartImg, image];
  //   console.log(newImg);
  //   setCartImg(newImg);
  // };
  const bottles = use(bottlesPromise);
  // console.log(bottles);
  return (
    <div>
      <h1>Bottol List</h1>
      <h3>Cart: {cart.length}</h3>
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

// approx_price_usd: 22.99;
// brand: "Simple Modern";
// capacity_ml: 710;
// id: 10;
// image_page: "https://www.simplemodern.com/collections/water-bottles";
// material: "Stainless steel, vacuum insulated";
// name: "Simple Modern Summit / Classic";
export default Bottoles;
