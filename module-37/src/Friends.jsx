import React from "react";
import { use } from "react";
import Friend from "./Friend";

const Friends = ({ friendsPromise }) => {
  const friends = use(friendsPromise);
  console.log(friends);
  return (
    <div className="card">
      <h1>{friends.length}</h1>
      {friends.map((friend) => (
        <Friend key={friend.id} friend={friend}></Friend>
      ))}
    </div>
  );
};

export default Friends;
