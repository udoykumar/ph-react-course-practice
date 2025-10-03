import React from "react";
import { Link, Route, Routes } from "react-router";
import Home from "./component/Home";
import About from "./component/About";
import Contact from "./component/Contact";
import NotFound from "./component/NotFound";
import Profile from "./component/Profile";

const App = () => {
  return (
    <>
      <div>
        <ul className="flex gap-5">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="about">About</Link>
          </li>
          <li>
            <Link to="contact">Contact</Link>
          </li>
        </ul>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />}>
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
