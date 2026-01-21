import React from "react";
import { Download } from "lucide-react";

const ResearcherPortal = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Researcher Portal
          </h1>
          <p className="text-slate-500">
            Analyze group-level data and export reports
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">
          <Download size={18} />
          Export All Data (.csv)
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500 mb-1">Total Participants</p>
          <p className="text-2xl font-bold">1,248</p>
        </div>
        <div className="p-4 bg-white border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500 mb-1">
            Prevalence of High Burnout
          </p>
          <p className="text-2xl font-bold text-red-600">32.4%</p>
        </div>
        <div className="p-4 bg-white border rounded-xl shadow-sm">
          <p className="text-sm text-slate-500 mb-1">Research Status</p>
          <p className="text-2xl font-bold text-indigo-600 italic">
            Phase 2: Longitudinal
          </p>
        </div>
      </div>

      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
          <h3 className="font-bold">Recent Submissions</h3>
          <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded">
            Last update: Just now
          </span>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-3">User ID</th>
              <th className="px-6 py-3">Course</th>
              <th className="px-6 py-3">Digital Hours</th>
              <th className="px-6 py-3">Fatigue Score</th>
              <th className="px-6 py-3">Cognitive Avg</th>
              <th className="px-6 py-3">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              {
                id: "MBBS-2023-01",
                course: "MBBS",
                hours: 12.5,
                fatigue: 82,
                cognitive: 65,
                risk: "High",
              },
              {
                id: "NRSE-2024-42",
                course: "Nursing",
                hours: 6.2,
                fatigue: 45,
                cognitive: 88,
                risk: "Low",
              },
              {
                id: "ALLD-2022-15",
                course: "Allied Health",
                hours: 9.8,
                fatigue: 71,
                cognitive: 72,
                risk: "Moderate",
              },
              {
                id: "MBBS-2023-09",
                course: "MBBS",
                hours: 14.1,
                fatigue: 94,
                cognitive: 58,
                risk: "High",
              },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium font-mono">{row.id}</td>
                <td className="px-6 py-4">{row.course}</td>
                <td className="px-6 py-4">{row.hours}h</td>
                <td className="px-6 py-4">{row.fatigue}</td>
                <td className="px-6 py-4">{row.cognitive}%</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      row.risk === "High"
                        ? "bg-red-100 text-red-700"
                        : row.risk === "Moderate"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {row.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResearcherPortal;
