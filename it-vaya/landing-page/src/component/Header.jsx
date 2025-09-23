import React from "react";

const Header = () => {
  return (
    <header className="bg-red-400 fixed top-0 left-0 right-0">
      <ul className="flex justify-around items-center p-3 transition-all max-w-[1200px] mx-auto px-4 text-2xl">
        <li>
          <a href="#intro" className="hover:text-white duration-200">
            Introduction
          </a>
        </li>
        <li>
          <a href="#skill" className="hover:text-white duration-200">
            Skills
          </a>
        </li>
        <li>
          <a href="#project" className="hover:text-white duration-200">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-white duration-200">
            Contact
          </a>
        </li>
      </ul>
    </header>
  );
};

export default Header;
