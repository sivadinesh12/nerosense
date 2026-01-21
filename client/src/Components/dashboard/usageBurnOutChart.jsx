import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const UsageBurnoutChart = ({ data }) => {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="screenTime"
            stroke="#3b82f6"
            strokeWidth={2}
            name="Screen Hours"
          />
          <Line
            type="monotone"
            dataKey="burnout"
            stroke="#f59e0b"
            strokeWidth={2}
            name="Burnout %"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsageBurnoutChart;
