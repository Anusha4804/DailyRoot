import React, { useState } from 'react';
import { TrendingUp, Award, Target, Calendar } from 'lucide-react';

const StatisticsDashboard = ({ habits, completions }) => {
  const [viewMode, setViewMode] = useState('last30'); // 'last30' or 'alltime'
  
  const totalHabits = habits.length;
  const today = new Date().toISOString().split('T')[0];

  // Get total completions across all habits
  const totalCompletions = Object.values(completions).reduce(
    (sum, dates) => sum + dates.length,
    0
  );

  // Calculate today's completion rate
  const completedToday = habits.filter(
    (habit) => (completions[habit.id] || []).includes(today)
  ).length;
  const todayCompletionRate = totalHabits > 0 
    ? Math.round((completedToday / totalHabits) * 100) 
    : 0;

  // Get date range based on view mode
  const getDateRange = () => {
    if (viewMode === 'last30') {
      const days = [];
      for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date.toISOString().split('T')[0]);
      }
      return days;
    } else {
      // All-time: get all unique dates from all habits
      const allDates = new Set();
      Object.values(completions).forEach(dates => {
        dates.forEach(date => allDates.add(date));
      });
      return Array.from(allDates);
    }
  };

  const dateRange = getDateRange();
  
  // Calculate days since first habit created
  const oldestHabitDate = habits.length > 0
    ? habits.reduce((oldest, habit) => {
        const habitDate = new Date(habit.createdAt);
        return habitDate < oldest ? habitDate : oldest;
      }, new Date(habits[0].createdAt))
    : new Date();
  
  const daysSinceStart = Math.floor(
    (new Date() - oldestHabitDate) / (1000 * 60 * 60 * 24)
  ) + 1;

  const daysInRange = viewMode === 'last30' ? 30 : daysSinceStart;
  const possibleCompletions = totalHabits * daysInRange;
  
  const actualCompletions = Object.entries(completions).reduce((sum, [habitId, dates]) => {
    return sum + dates.filter(date => dateRange.includes(date)).length;
  }, 0);
  
  const overallCompletionRate = possibleCompletions > 0
    ? Math.round((actualCompletions / possibleCompletions) * 100)
    : 0;

  // Get habits with stats
  const habitsWithStats = habits.map((habit) => {
    const habitCompletions = completions[habit.id] || [];
    const rangeCompletions = habitCompletions.filter(date => dateRange.includes(date)).length;
    const completionRate = daysInRange > 0 
      ? Math.round((rangeCompletions / daysInRange) * 100) 
      : 0;
    
    // Calculate current streak
    let streak = 0;
    let checkDate = new Date();
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (habitCompletions.includes(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return {
      ...habit,
      totalCompletions: habitCompletions.length,
      rangeCompletions,
      completionRate,
      streak,
      isCompletedToday: habitCompletions.includes(today)
    };
  });

  // Sort by completion rate
  const topPerformers = [...habitsWithStats]
    .sort((a, b) => b.completionRate - a.completionRate)
    .slice(0, 5);

  const longestStreak = habitsWithStats.reduce(
    (max, habit) => Math.max(max, habit.streak),
    0
  );

  if (totalHabits === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <Target className="mx-auto text-gray-400 mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          No Habits Yet
        </h3>
        <p className="text-gray-600">
          Start adding habits to see your statistics!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800">Statistics View</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('last30')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                viewMode === 'last30'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              📅 Last 30 Days
            </button>
            <button
              onClick={() => setViewMode('alltime')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                viewMode === 'alltime'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🏆 All-Time
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {viewMode === 'last30' 
            ? 'Showing statistics for the last 30 days (rolling window)'
            : `Showing all-time statistics (${daysSinceStart} days since you started)`}
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Target size={24} />
            <span className="text-3xl font-bold">{totalHabits}</span>
          </div>
          <p className="text-blue-100 text-sm">Total Habits</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Award size={24} />
            <span className="text-3xl font-bold">{totalCompletions}</span>
          </div>
          <p className="text-green-100 text-sm">Total Completions</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Calendar size={24} />
            <span className="text-3xl font-bold">{todayCompletionRate}%</span>
          </div>
          <p className="text-purple-100 text-sm">Today's Rate</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp size={24} />
            <span className="text-3xl font-bold">{longestStreak}</span>
          </div>
          <p className="text-orange-100 text-sm">Longest Streak</p>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          📊 Overall Performance {viewMode === 'last30' ? '(Last 30 Days)' : '(All-Time)'}
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 font-medium">Completion Rate</span>
              <span className="text-gray-900 font-bold">{overallCompletionRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${overallCompletionRate}%` }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <p className="text-gray-600 text-sm">Completed</p>
              <p className="text-2xl font-bold text-green-600">{actualCompletions}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Possible</p>
              <p className="text-2xl font-bold text-gray-800">{possibleCompletions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Habits */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="text-green-500" size={24} />
          Top Performing Habits
        </h3>
        <div className="space-y-3">
          {topPerformers.map((habit, index) => (
            <div
              key={habit.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className={`text-2xl ${index === 0 ? 'animate-bounce' : ''}`}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{habit.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{habit.name}</p>
                    <p className="text-xs text-gray-500">
                      {habit.rangeCompletions} / {daysInRange} days
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {habit.streak > 0 && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Streak</p>
                    <p className="font-bold text-orange-600">🔥 {habit.streak}</p>
                  </div>
                )}
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          habit.completionRate >= 80
                            ? 'bg-green-500'
                            : habit.completionRate >= 60
                            ? 'bg-blue-500'
                            : habit.completionRate >= 40
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${habit.completionRate}%` }}
                      ></div>
                    </div>
                    <span className="font-bold text-lg text-gray-800 min-w-[3rem] text-right">
                      {habit.completionRate}%
                    </span>
                  </div>
                  {habit.isCompletedToday && (
                    <p className="text-xs text-green-600 mt-1">✓ Done today</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatisticsDashboard;