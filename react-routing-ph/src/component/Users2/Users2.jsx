import React, { use } from "react";

const Users2 = ({ usersPromise }) => {
  const data = use(usersPromise);
  console.log(data);
  return (
    <div>
      {data.map((user) => (
        <h1 key={user.id}>{user.name}</h1>
      ))}
    </div>
  );
};

export default Users2;
