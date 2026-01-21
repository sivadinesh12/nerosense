import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import ConsentStep from "./ConsentStep";
import DigitalExposureStep from "./DigitalExposureStep";
import BurnoutStep from "./BurnOutStep";
import CognitiveStep from "./CognitiveStep";
import ResultStep from "./ResultStep";

const AssessmentWorkflow = ({
  user,
  setUser,
  assessmentData,
  setAssessmentData,
  onComplete,
}) => {
  const [workflowStep, setWorkflowStep] = useState(0);

  const steps = [
    "Consent & Registration",
    "Digital Exposure",
    "Burnout Assessment",
    "Cognitive Performance",
    "Results & Analysis",
  ];

  const handleNextStep = () =>
    setWorkflowStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handlePrevStep = () => setWorkflowStep((prev) => Math.max(prev - 1, 0));

  const renderStep = () => {
    switch (workflowStep) {
      case 0:
        return <ConsentStep user={user} setUser={setUser} />;
      case 1:
        return (
          <DigitalExposureStep
            assessmentData={assessmentData}
            setAssessmentData={setAssessmentData}
          />
        );
      case 2:
        return <BurnoutStep />;
      case 3:
        return <CognitiveStep />;
      case 4:
        return <ResultStep onComplete={onComplete} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden min-h-[600px] flex flex-col">
      {/* Progress Bar */}
      <div className="flex border-b">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`flex-1 py-4 text-center text-xs font-bold uppercase tracking-tighter border-r last:border-r-0 transition-colors
              ${
                i === workflowStep
                  ? "bg-indigo-50 text-indigo-600 border-b-2 border-b-indigo-600"
                  : i < workflowStep
                    ? "text-green-600"
                    : "text-slate-400"
              }`}
          >
            {i < workflowStep ? "✓ " : ""}
            {step}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="flex-1 px-8 py-4 overflow-y-auto">{renderStep()}</div>

      {/* Controls */}
      <div className="p-6 border-t bg-slate-50 flex justify-between">
        <button
          className={`px-6 py-2 rounded-lg font-medium transition ${workflowStep === 0 ? "opacity-0 pointer-events-none" : "text-slate-600 hover:bg-slate-200"}`}
          onClick={handlePrevStep}
        >
          Back
        </button>
        {workflowStep < steps.length - 1 && (
          <button
            className={`flex items-center gap-2 px-8 py-2 rounded-lg font-bold transition shadow-md
              ${workflowStep === 0 && !user.isConsented ? "bg-slate-300 text-slate-500 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
            onClick={handleNextStep}
            disabled={workflowStep === 0 && !user.isConsented}
          >
            Continue
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default AssessmentWorkflow;
