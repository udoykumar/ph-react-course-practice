import React from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Introduction from "./component/Introduction";
import Projects from "./component/Projects";
import Skills from "./component/Skills";

const App = () => {
  return (
    <div className=" ">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Header />
        <Introduction />
        <Skills />
        <Projects />
        {/* <Footer /> */}
      </div>
    </div>
  );
};

export default App;
