import React from "react";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const counterStyle = {
    border: "2px solid red",
  };
  return (
    <div style={counterStyle}>
      <h3>counter:{count} </h3>
      <button onClick={() => setCount(count + 1)}>add</button>
    </div>
  );
};

export default Counter;
