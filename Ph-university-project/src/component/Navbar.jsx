import React from "react";

import Container from "./Container";
const Navbar = () => {
  return (
    <div className="bg-purple-100 shadow-md ">
      <Container>
        <div className="flex justify-between p-3">
          <h1 className="font-bold">PH University</h1>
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
