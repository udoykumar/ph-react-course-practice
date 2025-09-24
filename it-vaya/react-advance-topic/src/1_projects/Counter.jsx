import React from "react";

const Counter = () => {
  const count = 0;
  return (
    <div className="d-flex justify-content-center flex-col align-items-center vh-100">
      <div className="display-1 bg">{count}</div>
      <div>
        <button className="btn btn-primary">Increase</button>
        <button className="btn btn-primary">Decrease</button>
        <button className="btn btn-primary">Reset</button>
      </div>
    </div>
  );
};

export default Counter;
