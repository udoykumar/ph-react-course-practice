import React from "react";
import Navbar from "./component/Navbar";
const assignment = fetch("/assignment.json");
const res = res.json();
const App = () => {
  return (
    <div>
      <Navbar />
    </div>
  );
};

export default App;
