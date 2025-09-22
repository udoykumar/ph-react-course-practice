import React from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Introduction from "./component/Introduction";
import Projects from "./component/Projects";
import Skills from "./component/Skills";

const App = () => {
  return (
    <div className="text-2xl bg-red-300 ">
      <div className="max-w-[1200px] mx-auto">
        <Header />
        {/* <Introduction />
      <Projects />
      <Skills />
      <Footer /> */}
      </div>
    </div>
  );
};

export default App;
