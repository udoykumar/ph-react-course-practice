import React, { useState } from "react";
import "./App.css";
const App = () => {
  const [count, setCount] = useState(0);
  const age = 17;
  return (
    <div>
      <div className="countDown">
        <p>{count}</p>
        <div className="btn">
          <button onClick={() => setCount(count + 1)}>Increase</button>
          <button onClick={() => setCount(count - 1)}>Decrease</button>
        </div>
      </div>
      <Person age={age} />
      <Person age={age + 1} />
      <Person age={age + 2} />
      <Person age={age + 3} />
      <Sports />
    </div>
  );
};

function Person(prop) {
  return (
    <div>
      <p>i am a person my age is {prop.age}</p>
    </div>
  );
}

function Sports() {
  return (
    <div>
      <h1>Cicket</h1>
      <h1>Football</h1>
      <h1>Hockey</h1>
    </div>
  );
}

export default App;
