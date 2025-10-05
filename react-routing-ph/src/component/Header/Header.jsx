import React from "react";
import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <div className="nav">
      <h1>this is header</h1>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/mobiles">Mobiles</NavLink>
        <NavLink to="/laptop">Laptop</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/users2">Users2</NavLink>
        <NavLink to="/posts">Posts</NavLink>
      </nav>
    </div>
  );
};

export default Header;
