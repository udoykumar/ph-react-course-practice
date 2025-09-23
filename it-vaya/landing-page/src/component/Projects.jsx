import React from "react";
import projectData from "../data/projectData";

const Projects = () => {
  return (
    <div id="project" className="max-w-[1200px] mx-auto px-4">
      <h2 className="text-2xl font-bold mt-20 border-b my-4 p-3">PROJECT</h2>
      {projectData.map((project, ind) => (
        // const {icon}=project.features
        <div key={ind} className="flex flex-col lg:flex-row gap-8">
          <div className="my-7 flex-1">
            <h2 className="text-2xl font-bold my-7">{project.title}</h2>
            <p>{project.description}</p>
            <button className="py-4 px-5 rounded-lg cursor-pointer my-3 bg-black text-white ">
              New Project
            </button>
          </div>
          <div className="grid grid-cols-2 gap-8 my-6 flex-2">
            {project.features.map((subProject, ind) => (
              <div key={ind} className="">
                <i className={`${subProject.icon} text-3xl`}></i>
                <h2 className="text-2xl font-bold">{subProject.title}</h2>
                <p>{subProject.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
