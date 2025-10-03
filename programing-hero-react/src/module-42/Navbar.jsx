import React, { useState } from "react";
import { X, Menu, Library } from "lucide-react";

// navbarData.js
const navbar = [
  {
    id: 1,
    label: "Home",
    path: "/",
    icon: "FaHome", // optional (react-icons)
  },
  {
    id: 2,
    label: "About",
    path: "/about",
    icon: "FaInfoCircle",
  },
  {
    id: 3,
    label: "Services",
    path: "/services",
    icon: "FaCogs",
  },
  {
    id: 4,
    label: "Blog",
    path: "/blog",
    icon: "FaBlog",
  },
  {
    id: 5,
    label: "Contact",
    path: "/contact",
    icon: "FaEnvelope",
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = navbar.map((menu) => (
    <li
      className="hover:bg-amber-100 hover:rounded-2xl hover:text-black w-full p-2 "
      key={menu.id}
    >
      <a href={menu.path}>{menu.label}</a>
    </li>
  ));
  return (
    <div className="flex justify-between items-center">
      <span onClick={() => setOpen(!open)} className="md:hidden text-2xl">
        {open ? (
          <X className="md:hidden text-2xl" />
        ) : (
          <Menu className="md:hidden text-2xl" />
        )}
      </span>
      <ul
        className={`md:hidden absolute duration-500 transition-all ease-in-out top-9 ${
          open ? "left-10" : "-left-100"
        } bg-teal-400 w-36 rounded-2xl text-2xl`}
      >
        {links}
      </ul>
      <h2>My Navbar</h2>
      <ul className="md:flex gap-10 p-2 text-2xl hidden md:block">{links}</ul>
      <h2 className="text-2xl">Sign In</h2>
    </div>
  );
};

export default Navbar;
