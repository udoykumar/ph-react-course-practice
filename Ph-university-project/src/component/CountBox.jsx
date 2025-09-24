import React from "react";
import Container from "./Container";

const CountBox = ({ data }) => {
  return (
    <div>
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-3 px-3 gap-[20px] my-[50px] ">
          <div className="rounded-md p-7 text-white  h-[250px] bg-gray-600 flex flex-col justify-center items-center text-2xl">
            <h2 className="font-bold ">pending</h2>
            <p>0</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-purple-600 justify-center flex flex-col items-center text-2xl">
            <h2 className="font-bold ">Submitted</h2>
            <p>0</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-teal-500 flex flex-col justify-center items-center text-2xl">
            <h2 className="font-bold ">Reviewed</h2>
            <p>0</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CountBox;
