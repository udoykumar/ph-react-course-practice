import React from "react";
import { Link, Outlet } from "react-router";

const About = () => {
  return (
    <div>
      <div>
        <h1 className="text-2xl">about</h1>
        <Outlet />
        <p>this is the home component</p>
        <Link className="text-2xl" to="profile">
          Profile
        </Link>
      </div>
    </div>
  );
};

export default About;
