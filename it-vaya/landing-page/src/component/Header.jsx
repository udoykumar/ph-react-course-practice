import React from "react";

const Header = () => {
  return (
    <header>
      <ul className="flex justify-around items-center p-3 transition-all bg-red-400">
        <li>
          <a href="" className="hover:text-white duration-200">
            Introduction
          </a>
        </li>
        <li>
          <a href="" className="hover:text-white duration-200">
            Projects
          </a>
        </li>
        <li>
          <a href="" className="hover:text-white duration-200">
            Skills
          </a>
        </li>
        <li>
          <a href="" className="hover:text-white duration-200">
            Contact
          </a>
        </li>
      </ul>
    </header>
  );
};

export default Header;
