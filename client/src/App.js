import React, { useState } from "react";
import Sidebar from "./Components/Layout/SideBar";
import MobileNav from "./Components/Layout/MobileNav";
import Dashboard from "./Pages/Dashboard";
import ResearcherPortal from "./Pages/ResearcherPortal";
import AssessmentWorkflow from "./Components/assessment/AssessmentWorkflow";

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState({
    name: "Alex Johnson",
    course: "Medical Science",
    year: "3rd Year",
    isConsented: false,
  });

  const [assessmentData, setAssessmentData] = useState({
    screenTime: 8,
    burnoutScore: 0,
    fatigueScore: 0,
    reactionTime: null,
    memoryScore: null,
  });

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === "dashboard" && (
            <Dashboard
              user={user}
              onStartAssessment={() => setActiveTab("assessment")}
            />
          )}
          {activeTab === "assessment" && (
            <AssessmentWorkflow
              user={user}
              setUser={setUser}
              assessmentData={assessmentData}
              setAssessmentData={setAssessmentData}
              onComplete={() => setActiveTab("dashboard")}
            />
          )}
          {activeTab === "research" && <ResearcherPortal />}
        </div>
      </main>

      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
