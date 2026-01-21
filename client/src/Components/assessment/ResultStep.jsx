import React from "react";
import { CheckCircle2 } from "lucide-react";

const ResultStep = ({ onComplete }) => {
  return (
    <div className="max-w-2xl mx-auto py-10 text-center animate-in zoom-in-95 duration-500">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={40} />
      </div>
      <h2 className="text-2xl font-bold mb-2">Assessment Complete</h2>
      <p className="text-slate-500 mb-8">
        Your results have been processed and synced with your research profile.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-slate-50 rounded-xl border">
          <p className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">
            Burnout Risk
          </p>
          <p className="text-xl font-bold text-amber-600">MODERATE</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border">
          <p className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">
            Attention Score
          </p>
          <p className="text-xl font-bold text-indigo-600">74/100</p>
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        <button
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg"
          onClick={onComplete}
        >
          View Full Report
        </button>
        <button className="px-6 py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50">
          Export Dataset
        </button>
      </div>
    </div>
  );
};

export default ResultStep;
