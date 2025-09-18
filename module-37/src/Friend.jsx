import React from "react";

const Friend = ({ friend }) => {
  console.log(friend);
  //   const { name, phone, email } = friend;
  return (
    <div>
      <h1>Name: {friend.name} </h1>
    </div>
  );
};

export default Friend;
