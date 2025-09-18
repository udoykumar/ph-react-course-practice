import React from "react";

const Products = () => {
  const product = {
    name: "laptop",
    price: 12000,
    availability: "in stock",
  };
  return (
    <div>
      <h1>Name: {product.name}</h1>
      <h1>Price: ${product.price}</h1>
      <h1>availability: {product.availability}</h1>
    </div>
  );
};

export default Products;
