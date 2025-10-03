import React, { use } from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const MarksCharts = ({ marksPromise }) => {
  const marksDataRes = use(marksPromise);
  const marksData = marksDataRes.data;
  const marksChartData = marksData.map((studentData) => {
    const student = {
      id: studentData.id,
      name: studentData.name,
      physics: studentData.marks.physics,
      chemistry: studentData.marks.chemistry,
      math: studentData.marks.math,
    };
    const avg = (student.physics + student.chemistry + student.math) / 3;
    const avgfixed = avg.toFixed(2);
    student.avg = avgfixed;
    return student;
  });
  console.log(marksChartData);
  return (
    <div>
      <BarChart width={500} height={500} data={marksChartData}>
        <XAxis dataKey={name}></XAxis>
        <YAxis />
        <Bar dataKey="avg" fill="orange"></Bar>
        <Bar dataKey="chemistry" fill="blue"></Bar>
        <Bar dataKey="physics" fill="blue"></Bar>
      </BarChart>
    </div>
  );
};

export default MarksCharts;
