import React from "react";
import { useLoaderData } from "react-router";
import User from "../User/User";

const Users = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <div>
      <h1>This is users</h1>
      <div>
        {data.map((user) => (
          <User key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Users;
