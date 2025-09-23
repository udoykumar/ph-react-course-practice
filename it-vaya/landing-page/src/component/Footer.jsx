import React from "react";
import personalData from "../data/personalData";
const Footer = () => {
  return (
    <footer id="contact" className="bg-black/70">
      <div className=" text-white flex flex-col md:flex-row justify-center md:justify-between items-center md:px-5 max-w-[1200px] mx-auto mb-3 px-4">
        <div className="text-center space-y-2">
          <h1 className="font-bold my-5">{personalData.name.toUpperCase()}</h1>
          <p>Lower mid level developer | MERN Stack dev</p>
          <p>{personalData.contactInfo.address}</p>
          <p>{personalData.contactInfo.email}</p>
        </div>
        <div className="my-4 space-y-2.5 text-center">
          <h2>CONTACT WITH ME</h2>
          <div>
            {personalData.socialLinks.map((link, ind) => (
              <a href={link.url} key={ind} target="_blank" className="p-2">
                <i className={`${link.icon} text-2xl`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="text-center bg-red-400 text-white p-3 ">
        <p>
          &copy;{new Date().getFullYear()} {personalData.name.toUpperCase()}.
          all right reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
