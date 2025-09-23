import React from "react";
import skillsData from "../data/skillsData";
const Skills = () => {
  return (
    <div id="skill" className="max-w-[1200px] mx-auto px-4">
      <h2 className="border-b my-9  text-2xl font-bold p-3 px-4">Skills</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillsData.map((skill) => (
          <div key={skill.id} className="flex gap-5 ">
            <div>
              <i className={`${skill.icon} text-4xl`}></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{skill.title}</h2>
              <p>{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
