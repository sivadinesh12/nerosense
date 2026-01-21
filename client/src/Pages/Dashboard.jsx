import React from "react";
import {
  Activity,
  Smartphone,
  AlertCircle,
  Brain,
  Zap,
  Clock,
} from "lucide-react";
import StatCard from "../Components/dashboard/statCard";
import UsageBurnoutChart from "../Components/dashboard/usageBurnOutChart";
import MemoryChart from "../Components/dashboard/MemoryChart";
import { PERFORMANCE_HISTORY } from "../data/performanceData";

const Dashboard = ({ user, onStartAssessment }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Student Dashboard
          </h1>
          <p className="text-slate-500">Welcome back, {user.name}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-sm"
            onClick={onStartAssessment}
          >
            <Activity size={18} />
            Start Assessment
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Avg Screen Time"
          value="7.5h"
          icon={<Smartphone className="text-blue-500" />}
          trend="+12%"
          color="bg-blue-50"
        />
        <StatCard
          label="Burnout Risk"
          value="Moderate"
          icon={<AlertCircle className="text-amber-500" />}
          trend="Rising"
          color="bg-amber-50"
        />
        <StatCard
          label="Memory Score"
          value="82%"
          icon={<Brain className="text-purple-500" />}
          trend="-5%"
          color="bg-purple-50"
        />
        <StatCard
          label="Reaction Time"
          value="245ms"
          icon={<Zap className="text-green-500" />}
          trend="Stable"
          color="bg-green-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock size={18} className="text-indigo-600" />
            Digital Usage vs. Burnout
          </h3>
          <UsageBurnoutChart data={PERFORMANCE_HISTORY} />
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity size={18} className="text-indigo-600" />
            Performance Correlation
          </h3>
          <MemoryChart data={PERFORMANCE_HISTORY} />
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100">
        <h3 className="font-bold text-indigo-900 mb-2">
          Personalized Recommendation
        </h3>
        <p className="text-indigo-800 text-sm leading-relaxed">
          Based on your high screen time on Thursday, we noticed a 15% drop in
          memory recall. We recommend a 20-20-20 rule session and a 30-minute
          digital detox before your next study block.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
