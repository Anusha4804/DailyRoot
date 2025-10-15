import React from 'react';
import { Brain, TrendingUp, Target, Zap } from 'lucide-react';
import useAI from '../hooks/useAI';

const AIInsightsPanel = ({ habits }) => {
  const { insights, loading } = useAI(habits);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-lg p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="text-purple-600" size={24} />
        <h2 className="text-xl font-bold text-gray-800">AI Insights</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Target className="text-blue-500" size={20} />
            <span className="text-sm text-gray-600">Total</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{insights.totalHabits}</p>
          <p className="text-xs text-gray-500">habits</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-green-500" size={20} />
            <span className="text-sm text-gray-600">Done</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{insights.completedToday}</p>
          <p className="text-xs text-gray-500">today</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="text-orange-500" size={20} />
            <span className="text-sm text-gray-600">Streak</span>
          </div>
          <p className="text-2xl font-bold text-orange-600">{insights.avgStreak}</p>
          <p className="text-xs text-gray-500">avg days</p>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">{insights.performance.emoji}</span>
            <span className="text-sm text-gray-600">Level</span>
          </div>
          <p className={`text-lg font-bold text-${insights.performance.color}-600`}>
            {insights.performance.level}
          </p>
          <p className="text-xs text-gray-500">{insights.consistencyRate}%</p>
        </div>
      </div>

      {/* AI Analysis */}
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <p className="text-gray-700 leading-relaxed">{insights.insight}</p>
      </div>
    </div>
  );
};

export default AIInsightsPanel;