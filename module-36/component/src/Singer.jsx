import React from "react";

const Singer = ({ singer }) => {
  const { id, name, age } = singer;
  return (
    <div key={id} className="box">
      <li>{name}</li>
      <li>{age}</li>
    </div>
  );
};

export default Singer;
