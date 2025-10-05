import React from "react";
import { useLoaderData } from "react-router";
import Post from "../Post/Post";

const Posts = () => {
  const post = useLoaderData();
  //   console.log(post);
  return (
    <div>
      <h1>these are my posts {post.length}</h1>
      <div>
        {post.map((pos) => (
          <Post key={pos.id} pos={pos} />
        ))}
      </div>
    </div>
  );
};

export default Posts;
