import React from "react";
import { Link, useNavigate } from "react-router";

const Post = ({ pos }) => {
  const { id, title } = pos;
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(`/posts/${id}`);
  };
  return (
    <div
      style={{
        border: "2px solid red",
        padding: "5px",
        margin: "5px",
        borderRadius: "10px",
      }}
    >
      <h3>{title}</h3>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Link to={`/posts/${id}`}>
          <button
            style={{
              padding: "10px",
              fontSize: "16px",
            }}
          >
            Show Details
          </button>
        </Link>
      </div>
      <button onClick={handleNavigate}>Details of: {id}</button>
    </div>
  );
};

export default Post;
