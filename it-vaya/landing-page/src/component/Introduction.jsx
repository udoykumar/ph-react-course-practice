import React from "react";
import personalData from "../data/personalData";
const Introduction = () => {
  return (
    <div id="intro" className="max-w-[1200px] mx-auto px-4 mt-30">
      <div className="flex flex-col-reverse md:flex-row md:justify-between items-center gap-20 mt-10">
        <p className="flex-1">{personalData.introduction}</p>
        <div className="overflow-hidden w-100 h-100 transition-all">
          <img
            src={personalData.image}
            alt=""
            className="w-full h-100 rounded-full bg-cover p-2 bg-center duration-200 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
