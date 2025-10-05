import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const PostDetails = () => {
  const post = useLoaderData();
  const navigete = useNavigate();
  const handleBack = () => {
    navigete("");
  };
  console.log(post);
  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <button onClick={() => navigete(-1)}>got back</button>
    </div>
  );
};

export default PostDetails;
