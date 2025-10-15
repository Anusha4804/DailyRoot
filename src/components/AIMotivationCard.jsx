import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

const AIMotivationCard = ({ habits = [] }) => {
  const [motivation, setMotivation] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    generateMotivation();
  }, [habits]);

  const generateMotivation = () => {
    setLoading(true);
    
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => h.completed || h.completedToday).length;
    const consistencyRate = totalHabits > 0 ? (completedToday / totalHabits * 100) : 0;

    setTimeout(() => {
      const message = getMotivationalMessage(consistencyRate, totalHabits);
      setMotivation(message);
      setLoading(false);
    }, 500);
  };

  const getMotivationalMessage = (rate, total) => {
    if (total === 0) {
      const welcomeMessages = [
        "🌟 Ready to start your journey? Add your first habit and watch yourself grow!",
        "💪 Every expert was once a beginner. Let's start building great habits together!",
        "🚀 The best time to start was yesterday. The second best time is now!",
      ];
      return welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
    }

    if (rate >= 80) {
      const excellentMessages = [
        "🌟 Outstanding! You're absolutely crushing it today! Keep this incredible momentum going!",
        "💎 Diamond-level consistency! You're showing what dedication looks like!",
        "🏆 Champion mindset! Your commitment today is building tomorrow's success!",
        "⚡ Phenomenal work! You're not just meeting goals, you're exceeding them!",
      ];
      return excellentMessages[Math.floor(Math.random() * excellentMessages.length)];
    }

    if (rate >= 60) {
      const greatMessages = [
        "💪 Excellent progress! You're building strong habits one day at a time!",
        "🎯 Right on track! Your consistency is paying off beautifully!",
        "🌈 Amazing effort! You're making it happen today!",
        "✨ Keep it up! You're developing habits that will last a lifetime!",
      ];
      return greatMessages[Math.floor(Math.random() * greatMessages.length)];
    }

    if (rate >= 40) {
      const goodMessages = [
        "🚀 Good momentum! Every completed habit is a step toward greatness!",
        "🌱 You're growing! Small wins lead to big victories!",
        "💫 Making progress! Remember, consistency beats perfection!",
        "🎈 Nice work! You're building the foundation for success!",
      ];
      return goodMessages[Math.floor(Math.random() * goodMessages.length)];
    }

    const encouragingMessages = [
      "🌅 Every day is a new opportunity! Let's make today count!",
      "💪 Don't give up! Small steps forward are still progress!",
      "🌟 You've got this! One habit at a time, one day at a time!",
      "🎯 Focus on progress, not perfection. You're doing great just by showing up!",
    ];
    return encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
  };

  return (
    <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-xl shadow-lg p-6 text-white mb-6">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={24} className="animate-pulse" />
          <h3 className="text-lg font-bold">AI Motivation</h3>
        </div>
        <button
          onClick={generateMotivation}
          disabled={loading}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>
      
      {loading ? (
        <div className="flex items-center gap-2">
          <div className="animate-pulse">Generating motivation...</div>
        </div>
      ) : (
        <p className="text-lg font-medium leading-relaxed">{motivation}</p>
      )}
    </div>
  );
};

export default AIMotivationCard;