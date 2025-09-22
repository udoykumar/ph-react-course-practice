import React from "react";
import { CiMenuFries } from "react-icons/ci";
const Navbar = () => {
  return (
    <div className="flex justify-between max-w-[1200px] mx-auto">
      <h1>PH University</h1>
      <div>
        <a href="#">Home</a>
        <a href="#">Faculity</a>
        <a href="#">Home</a>
        <a href="#">Home</a>
        <a href="#">Home</a>
      </div>
      {/* <CiMenuFries /> */}
    </div>
  );
};

export default Navbar;
