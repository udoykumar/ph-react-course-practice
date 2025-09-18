import React from "react";

const List = () => {
  const num = [1, 2, 4, 5, 6];
  return (
    <div>
      {num.map((number) => (
        <ul key={number}>
          <li>{number}</li>
        </ul>
      ))}
    </div>
  );
};

export default List;
