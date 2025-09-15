import React from "react";

const App = () => {
  // function handleclick() {
  //   alert("clicked");
  // }
  const handleClick = () => {
    alert("click2");
  };
  const handleAdd = (num) => {
    const newNumber = num++;
    console.log(newNumber);
  };
  return (
    <div>
      <h1>Udoy Kumar React Practice</h1>
      <button onClick={handleClick}>click me</button>
      <button onClick={() => alert("click4")}>click me</button>
      <button onClick={() => handleAdd(7)}>click me</button>
    </div>
  );
};

export default App;
