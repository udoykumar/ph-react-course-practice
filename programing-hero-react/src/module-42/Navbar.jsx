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
  const link = navbar.map((menu) => (
    <li key={menu.id}>
      <a href={menu.path}>{menu.label}</a>
    </li>
  ));
  return <div></div>;
};

export default Navbar;
