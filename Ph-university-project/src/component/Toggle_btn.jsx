import React from "react";
import Container from "./Container";

const Toggle_btn = ({ togglestatus, setToggleStatus }) => {
  const btns = ["All", "Pending", "Submitted", "Reviewed"];
  return (
    <div>
      <Container>
        <div className="text-right mr-2">
          {btns.map((btn, ind) => (
            <button
              title={btn}
              key={ind}
              onClick={() => setToggleStatus(btn)}
              className={`toggle-btn ${ind == 0 && "rounded-l-md"} ${
                ind == btns.length - 1 && "rounded-r-md"
              } ${togglestatus === btn && "!bg-purple-500 !text-white"}`}
            >
              {btn}
            </button>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Toggle_btn;
