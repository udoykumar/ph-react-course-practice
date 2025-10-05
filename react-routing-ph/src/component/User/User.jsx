import React, { Suspense, useState } from "react";
import { Link } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const User = ({ user }) => {
  const { id, name, email, phone } = user;
  const [showInfo, setShowInfo] = useState(false);
  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());
  return (
    <div className="user">
      <h3>{name}</h3>
      <p>{email}</p>
      <p>{phone}</p>
      <Link to={`/users/${id}`}>
        <button style={{ padding: "5px", marginRight: "3px" }}>
          Show Details
        </button>
      </Link>
      <button style={{ padding: "5px" }} onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide" : "Show"} info
      </button>
      {showInfo && (
        <Suspense fallback={<span>loading...</span>}>
          <UserDetails2 userPromise={userPromise} />
        </Suspense>
      )}
    </div>
  );
};

export default User;
