import React from "react";
import Header from "../Header/Header";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Footer/Footer";
import SideBar from "../SideBar/SideBar";
import "./root.css";
const Root = () => {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);
  return (
    <div>
      <Header />
      <div className="main">
        <SideBar />
        {isNavigating && <span>loding</span>}
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Root;
