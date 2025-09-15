import React from "react";
import { useState } from "react";

const Batsman = () => {
  const [run, setRun] = useState(0);
  const handleSingle = () => {
    const updatedRun = run + 1;
    setRun(updatedRun);
  };
  const handleSix = () => {
    const updated = run + 6;
    setRun(updated);
  };
  const handleFour = () => {
    const updated = run + 4;
    setRun(updated);
  };
  const descrese = () => {
    const updated = run - 4;
    setRun(updated);
  };
  return (
    <div>
      <div>
        {run > 50 ? "your score is 50" : ""}
        <h3>player: bangla batsman</h3>
        <h1>score {run} </h1>
        <button onClick={handleSingle}>single</button>
        <button onClick={handleSix}>six</button>
        <button onClick={handleFour}>four</button>
        <button onClick={descrese}>four minus</button>
      </div>
    </div>
  );
};

export default Batsman;
