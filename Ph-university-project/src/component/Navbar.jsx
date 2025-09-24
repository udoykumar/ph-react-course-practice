import React from "react";
import { CiMenuFries } from "react-icons/ci";
import Container from "./Container";
const Navbar = () => {
  return (
    <div className="">
      <Container>
        <div className="flex justify-between p-3">
          <h1>PH University</h1>
          <div className="space-x-3">
            <a href="#">Home</a>
            <a href="#">Faculity</a>
            <a href="#">Student</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
