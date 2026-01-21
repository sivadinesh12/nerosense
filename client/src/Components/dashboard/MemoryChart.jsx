import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MemoryChart = ({ data }) => {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="memory"
            fill="#8b5cf6"
            radius={[4, 4, 0, 0]}
            name="Memory Recall"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MemoryChart;
