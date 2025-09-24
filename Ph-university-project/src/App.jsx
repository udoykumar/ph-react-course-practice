import React, { useState } from "react";
import Navbar from "./component/Navbar";
import Container from "./component/Container";

const App = () => {
  const btn = ["All", "Pending", "Submitted", "Reviewed"];
  const [togglestatus, setToggleStatus] = useState("");
  return (
    <div>
      <Navbar />
      <Container>
        <div className="grid grid-cols-3 gap-[20px] my-[50px] ">
          <div className="rounded-md p-7 text-white  h-[250px] bg-gray-600 flex flex-col justify-center items-center">
            <h2 className="font-bold ">pending</h2>
            <p>0</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-purple-600 flex flex-col items-center">
            <h2 className="font-bold ">Submitted</h2>
            <p>0</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-green-600 flex flex-col items-center">
            <h2 className="font-bold ">Reviewed</h2>
            <p>0</p>
          </div>
        </div>
      </Container>
      <Container>
        <div className="text-right">
          {btn.map((btn, ind) => (
            <button
              key={ind}
              onClick={() => setToggleStatus(btn)}
              className={`toggle-btn ${
                togglestatus === btn && "!bg-purple-500"
              }`}
            >
              {btn}
            </button>
          ))}

          {/* <button
            onClick={() => setToggleStatus("Pending")}
            className="toggle-btn "
          >
            Pending
          </button>
          <button
            onClick={() => setToggleStatus("Submitted")}
            className="toggle-btn "
          >
            Submitted
          </button>
          <button
            onClick={() => setToggleStatus("Reviewed")}
            className="toggle-btn "
          >
            Reviewed
          </button> */}
        </div>
      </Container>
    </div>
  );
};

export default App;
