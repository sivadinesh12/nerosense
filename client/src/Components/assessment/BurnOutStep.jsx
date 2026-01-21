import React from "react";
import { Activity } from "lucide-react";

const BurnoutStep = () => {
  const questions = [
    "I find it difficult to concentrate after long study sessions.",
    "I feel mentally exhausted at the end of the day.",
    "My eyes feel strained and tired frequently.",
    "I find myself scrolling aimlessly without purpose.",
  ];

  return (
    <div className="max-w-2xl mx-auto py-10 animate-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Activity className="text-indigo-600" />
        Neuro-Fatigue Scale
      </h2>
      <div className="space-y-8">
        {questions.map((q, i) => (
          <div key={i} className="space-y-3">
            <p className="font-medium text-slate-800">{q}</p>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  className="flex-1 py-2 border rounded-lg text-sm hover:bg-indigo-50 hover:border-indigo-400 transition"
                >
                  {n === 1 ? "Never" : n === 5 ? "Always" : n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BurnoutStep;
