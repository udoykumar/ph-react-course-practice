import React from "react";
import { useLoaderData, useParams } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  const { userId } = useParams();
  const { name, website } = user;
  return (
    <div>
      <h1>user details </h1>
      <h1>{name}</h1>
      <h3>{website}</h3>
    </div>
  );
};

export default UserDetails;
