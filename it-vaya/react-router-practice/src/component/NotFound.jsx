import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div>
      <h2 className="text-4xl">page not found</h2>

      <Link to="/">home page</Link>
    </div>
  );
};

export default NotFound;
