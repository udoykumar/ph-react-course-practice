import React, { use, useState } from "react";
import Container from "./Container";
import Toggle_btn from "./Toggle_btn";
import CountBox from "./CountBox";
import Card from "./Card";

const IssuesManegment = ({ fetchPromise }) => {
  const [togglestatus, setToggleStatus] = useState("All");
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);
  const filterData =
    togglestatus == "All"
      ? data
      : data.filter((element) => element.status === togglestatus);
  return (
    <>
      <CountBox data={data} />
      <Toggle_btn
        setToggleStatus={setToggleStatus}
        togglestatus={togglestatus}
      />
      {filterData.length == 0 ? (
        <h2 className="text-3xl font-bold text-center my-40 text-purple-500 text-shadow-2xs">
          No Data
        </h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10 ">
          {filterData.map((issue) => (
            <Card
              key={issue.ticketId}
              issue={issue}
              filterData={filterData}
              data={data}
              setData={setData}
            />
          ))}
        </div>
      )}
      {/* */}
    </>
  );
};

export default IssuesManegment;
