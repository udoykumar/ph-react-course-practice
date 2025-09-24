import React, { use, useState } from "react";
import Container from "./Container";
import Toggle_btn from "./Toggle_btn";
import CountBox from "./CountBox";

const IssuesManegment = ({ fetchPromise }) => {
  const [togglestatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  return (
    <>
      <CountBox data={data} />
      <Toggle_btn
        setToggleStatus={setToggleStatus}
        togglestatus={togglestatus}
      />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10 ">
          {data.map((issue) => (
            <div
              key={issue.ticketId}
              className="shadow-md founded-md cursor-pointer bg-slate-100 p-3"
            >
              <div>
                <img
                  src={issue.userImg}
                  alt={issue.requestedBy}
                  className="w-20 h-20 rounded-full"
                />
              </div>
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
          ))}
        </div>
      </Container>
    </>
  );
};

export default IssuesManegment;
