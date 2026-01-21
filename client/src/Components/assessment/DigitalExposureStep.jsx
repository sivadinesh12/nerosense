import React from "react";
import { Smartphone } from "lucide-react";

const DigitalExposureStep = ({ assessmentData, setAssessmentData }) => {
  return (
    <div className="max-w-2xl mx-auto py-10 animate-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Smartphone className="text-indigo-600" />
        Digital Exposure Tracking
      </h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Estimated screen time today (hours)
          </label>
          <input
            type="range"
            min="0"
            max="18"
            step="1"
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            value={assessmentData.screenTime}
            onChange={(e) =>
              setAssessmentData({
                ...assessmentData,
                screenTime: e.target.value,
              })
            }
          />
          <div className="flex justify-between text-xs text-slate-500 mt-2">
            <span>0 hrs</span>
            <span className="text-indigo-600 font-bold text-lg">
              {assessmentData.screenTime} hrs
            </span>
            <span>18+ hrs</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-4">
            Primary Digital Activities
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              "Online Classes",
              "Virtual Sims",
              "Social Media",
              "Gaming",
              "Assignment Writing",
              "Research",
            ].map((act) => (
              <button
                key={act}
                className="p-3 text-left border rounded-lg hover:bg-slate-50 hover:border-indigo-300 transition text-sm"
              >
                {act}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalExposureStep;
