import React from "react";

const Users = () => {
  const users = [
    { id: 1, name: "alice", age: 25 },
    { id: 2, name: "bob", age: 24 },
    { id: 3, name: "charlie", age: 44 },
  ];
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <h1>{user.name}</h1>
          <h1>{user.age}</h1>
        </div>
      ))}
    </div>
  );
};

export default Users;
