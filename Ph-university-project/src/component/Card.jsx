import React from "react";
import Container from "./Container";

const Card = ({ issue, data, setData }) => {
  const handleClick = () => {
    const currentData = data.find((elem) => elem.ticketId == issue.ticketId);
    if (currentData.status == "Pending") {
      currentData.status = "Submitted";
    } else if (currentData.status == "Submitted") {
      currentData.status = "Reviewed";
    }
    const restData = data.filter((elem) => elem.ticketId != issue.ticketId);
    console.log({ currentData, restData });
    setData([currentData, ...restData]);
  };
  return (
    <div>
      <Container>
        <div
          onClick={handleClick}
          key={issue.ticketId}
          className="shadow-md founded-md cursor-pointer bg-slate-100 p-4"
        >
          <div>
            <img
              src={issue.userImg}
              alt={issue.requestedBy}
              className="w-20 h-20 rounded-full"
            />
          </div>
          <h2 className="font-semibold text-lg my-2">{issue.requestedBy}</h2>
          <div className="flex justify-between my-3">
            <h2 className="font-bold text-2xl">{issue.subject}</h2>
            <div>
              <span
                className={`font-semibold py-1 px-2 shadow rounded-md mr-2 ${
                  issue.priority == "High"
                    ? "text-red-500 bg-red-100"
                    : issue.priority == "Medium"
                    ? "text-yellow-500 bg-yellow-100"
                    : "text-green-500 bg-green-100"
                }`}
              >
                {issue.priority}
              </span>
              <span
                className={`font-semibold py-1 px-2 shadow rounded-md mr-2 ${
                  issue.status == "Pending"
                    ? "text-red-500 bg-red-100"
                    : issue.status == "Submitted"
                    ? "text-yellow-500 bg-yellow-100"
                    : "text-green-500 bg-green-100"
                }`}
              >
                {issue.status}
              </span>
            </div>
          </div>
          <p className="text-xl text-slate-700">{issue.description}</p>
        </div>
      </Container>
    </div>
  );
};

export default Card;
