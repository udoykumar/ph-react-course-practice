import React from "react";
export default function Actor({ index, nayok }) {
  return (
    <div key={index}>
      <li>{nayok}</li>
    </div>
  );
}
