import React from "react";
import { use } from "react";

const Friends = ({ friendsPromise }) => {
  const friends = use(friendsPromise);
  console.log(friends);
  return (
    <div className="card">
      <h3>friends</h3>
    </div>
  );
};

export default Friends;
