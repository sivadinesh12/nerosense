import React from "react";
import { LayoutDashboard, Activity, BarChart3, User } from "lucide-react";

const MobileNav = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
      <button
        onClick={() => setActiveTab("dashboard")}
        className={
          activeTab === "dashboard" ? "text-indigo-600" : "text-slate-400"
        }
      >
        <LayoutDashboard size={24} />
      </button>
      <button
        onClick={() => setActiveTab("assessment")}
        className={
          activeTab === "assessment" ? "text-indigo-600" : "text-slate-400"
        }
      >
        <Activity size={24} />
      </button>
      <button
        onClick={() => setActiveTab("research")}
        className={
          activeTab === "research" ? "text-indigo-600" : "text-slate-400"
        }
      >
        <BarChart3 size={24} />
      </button>
      <button className="text-slate-400">
        <User size={24} />
      </button>
    </nav>
  );
};

export default MobileNav;
