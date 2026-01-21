import React from "react";
import { Brain, Zap, ClipboardCheck } from "lucide-react";

const CognitiveStep = () => {
  return (
    <div className="max-w-2xl mx-auto py-10 animate-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Brain className="text-indigo-600" />
        Cognitive Performance Tests
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border-2 border-dashed border-indigo-200 rounded-2xl text-center hover:bg-indigo-50 transition cursor-pointer">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap size={24} />
          </div>
          <h3 className="font-bold mb-2">Reaction Time Test</h3>
          <p className="text-xs text-slate-500 mb-4">
            Click as fast as you can when the screen turns green.
          </p>
          <button className="px-4 py-2 bg-white border border-indigo-200 rounded-lg text-indigo-600 text-sm font-bold">
            Start Test
          </button>
        </div>
        <div className="p-6 border-2 border-dashed border-purple-200 rounded-2xl text-center hover:bg-purple-50 transition cursor-pointer">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardCheck size={24} />
          </div>
          <h3 className="font-bold mb-2">Memory Recall</h3>
          <p className="text-xs text-slate-500 mb-4">
            Memorize 10 medical terms and recall them in 60 seconds.
          </p>
          <button className="px-4 py-2 bg-white border border-purple-200 rounded-lg text-purple-600 text-sm font-bold">
            Start Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default CognitiveStep;
