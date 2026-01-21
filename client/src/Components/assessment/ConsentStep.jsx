import React from "react";
import { ShieldCheck } from "lucide-react";

const ConsentStep = ({ user, setUser }) => {
  return (
    <div className="max-w-2xl mx-auto py-10 text-center animate-in slide-in-from-bottom-4 duration-500">
      <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <ShieldCheck size={32} />
      </div>
      <h2 className="text-2xl font-bold mb-4">Informed Consent</h2>
      <div className="bg-slate-50 p-6 rounded-xl text-left text-slate-600 text-sm space-y-3 border mb-8">
        <p>
          I understand that my participation in the NeuroBalance study is
          voluntary.
        </p>
        <p>
          My digital usage patterns and cognitive performance data will be
          collected anonymously for research purposes.
        </p>
        <p>
          Data will be stored securely and will not affect my academic standing
          or grades.
        </p>
      </div>
      <label className="flex items-center justify-center gap-3 cursor-pointer group">
        <input
          type="checkbox"
          className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          checked={user.isConsented}
          onChange={(e) => setUser({ ...user, isConsented: e.target.checked })}
        />
        <span className="text-slate-700 font-medium group-hover:text-indigo-600 transition">
          I agree to the terms and conditions
        </span>
      </label>
    </div>
  );
};

export default ConsentStep;
