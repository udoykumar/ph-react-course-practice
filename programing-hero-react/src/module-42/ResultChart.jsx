import React from "react";
import { Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

const resultData = [
  { id: 1, name: "Rahim", physics: 85, chemistry: 78, math: 92 },
  { id: 2, name: "Karim", physics: 75, chemistry: 82, math: 88 },
  { id: 3, name: "Sumi", physics: 90, chemistry: 87, math: 95 },
  { id: 4, name: "Rafi", physics: 65, chemistry: 70, math: 72 },
  { id: 5, name: "Mitu", physics: 78, chemistry: 74, math: 80 },
  { id: 6, name: "Hasan", physics: 88, chemistry: 85, math: 91 },
  { id: 7, name: "Nila", physics: 92, chemistry: 95, math: 98 },
  { id: 8, name: "Sajib", physics: 81, chemistry: 76, math: 84 },
  { id: 9, name: "Joya", physics: 69, chemistry: 73, math: 77 },
  { id: 10, name: "Rakib", physics: 90, chemistry: 88, math: 93 },
];

const ResultChart = () => {
  return (
    <div>
      <LineChart width={500} height={500} data={resultData}>
        <XAxis dataKey={"name"} />
        <YAxis></YAxis>
        <Tooltip />
        {/* <Legend /> */}
        <Line dataKey={"math"} stroke="red" />
        <Line dataKey={"chemistry"} stroke="green" />
        <Line dataKey={"physics"} stroke="black" />
      </LineChart>
    </div>
  );
};

export default ResultChart;
