import React from "react";

const StatCard = ({ label, value, icon, trend, color }) => {
  return (
    <div className={`${color} p-4 rounded-xl border border-white shadow-sm`}>
      <div className="flex justify-between items-start mb-2">
        <div className="p-2 bg-white rounded-lg shadow-sm">{icon}</div>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/50 text-slate-600">
          {trend}
        </span>
      </div>
      <p className="text-sm text-slate-600 font-medium">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
    </div>
  );
};

export default StatCard;
