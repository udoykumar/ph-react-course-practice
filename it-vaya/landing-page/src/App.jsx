import React from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Introduction from "./component/Introduction";
import Projects from "./component/Projects";
import Skills from "./component/Skills";

const App = () => {
  return (
    <div className=" ">
      <div>
        <Header />
        <Introduction />
        <Skills />
        <Projects />
        <Footer />
      </div>
    </div>
  );
};

export default App;
