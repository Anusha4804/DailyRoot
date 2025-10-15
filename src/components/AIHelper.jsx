import React from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';

const AIHelper = ({ motivation, suggestion }) => {
  if (!motivation && !suggestion) return null;

  return (
    <div className="mt-6 space-y-4">
      {/* Motivation Section */}
      {motivation && (
        <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={24} className="animate-pulse" />
            <h3 className="text-xl font-bold">Daily Motivation</h3>
          </div>
          <p className="text-lg font-medium leading-relaxed">{motivation}</p>
        </div>
      )}

      {/* Suggestion Section */}
      {suggestion && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-green-500 rounded-full p-2">
              <Lightbulb className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">AI Suggestion</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">{suggestion}</p>
        </div>
      )}
    </div>
  );
};

export default AIHelper;