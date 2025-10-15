import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, TrendingUp, MessageCircle, X, Send } from 'lucide-react';

const AIAssistant = ({ habits = [], onClose }) => {
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('insights');
  const [chatMessages, setChatMessages] = useState([
    { text: "👋 Hi! I'm your AI habit coach. Ask me anything about building better habits!", sender: 'bot' }
  ]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    generateAIInsights();
  }, [habits]);

  const generateAIInsights = () => {
    setLoading(true);
    
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => h.completed || h.completedToday).length;
    const avgStreak = habits.reduce((acc, h) => acc + (h.streak || 0), 0) / totalHabits || 0;
    const consistencyRate = totalHabits > 0 ? (completedToday / totalHabits * 100) : 0;
    
    setTimeout(() => {
      const insights = {
        motivation: generateMotivation(consistencyRate, avgStreak),
        suggestion: generateSuggestion(habits),
        analysis: generateAnalysis(habits, consistencyRate),
        streak: Math.floor(avgStreak),
        consistency: Math.floor(consistencyRate)
      };
      
      setAiResponse(insights);
      setLoading(false);
    }, 800);
  };

  const generateMotivation = (rate, streak) => {
    if (rate >= 80) return "🌟 Outstanding dedication! You're absolutely crushing it today!";
    if (rate >= 60) return "💪 Great momentum! Keep that positive energy flowing!";
    if (rate >= 40) return "🚀 You're making progress! Every step counts!";
    if (rate >= 20) return "🌱 A journey of a thousand miles begins with a single step. You've got this!";
    return "💫 Fresh start, fresh opportunities! Today is your day to shine!";
  };

  const generateSuggestion = (habits) => {
    const suggestions = [
      "🧘 Try adding a 5-minute meditation to reduce stress and improve focus",
      "💧 Start tracking water intake - aim for 8 glasses daily",
      "📚 Add 15 minutes of reading before bed for better sleep quality",
      "🏃 Consider a morning walk to energize your day",
      "🥗 Track your vegetable servings - aim for 5 different colors daily",
      "😴 Set a consistent sleep schedule for better recovery",
      "🎯 Break down large habits into smaller, manageable tasks",
      "📱 Add a 'digital detox hour' before bedtime",
      "🙏 Practice gratitude journaling - list 3 things daily",
      "🎨 Include a creative activity for mental refreshment"
    ];
    
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  };

  const generateAnalysis = (habits, rate) => {
    if (rate >= 80) {
      return "Your consistency is exceptional! You're building strong neural pathways for these habits. Keep this momentum going! 🧠✨";
    } else if (rate >= 60) {
      return "You're establishing solid routines! Focus on maintaining this consistency for 21 more days to make these habits automatic. 🎯";
    } else if (rate >= 40) {
      return "You're on the right track! Try setting reminder notifications for habits you often miss. Small systems lead to big changes. 📲";
    } else if (habits.length === 0) {
      return "Welcome! Start by adding your first habit. Remember, every journey begins with a single step! 🌟";
    } else {
      return "Every expert was once a beginner! Start with just one habit and master it before adding more. Quality over quantity! 🌟";
    }
  };

  const handleChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { text: chatInput, sender: 'user' };
    setChatMessages([...chatMessages, userMessage]);

    setTimeout(() => {
      const botResponse = generateChatResponse(chatInput);
      setChatMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 500);

    setChatInput('');
  };

  const generateChatResponse = (message) => {
    const msg = message.toLowerCase();
    
    if (msg.includes('motivate') || msg.includes('motivation')) {
      return "You're doing amazing! 💪 Remember, consistency beats perfection. One small step each day creates massive change over time!";
    } else if (msg.includes('stress') || msg.includes('anxious')) {
      return "Take a deep breath 🌬️. You've got this! Try a 5-minute break, stretch, or take a short walk. Your mental health matters!";
    } else if (msg.includes('habit') || msg.includes('suggest')) {
      return generateSuggestion(habits);
    } else if (msg.includes('streak') || msg.includes('progress')) {
      return `You're building great momentum! 📈 Keep showing up every day. Your current consistency is ${aiResponse?.consistency}%!`;
    } else if (msg.includes('thank') || msg.includes('thanks')) {
      return "You're welcome! 😊 I'm here to support you on your journey to better habits!";
    } else if (msg.includes('hello') || msg.includes('hi')) {
      return "Hello! 👋 How can I help you with your habits today?";
    } else if (msg.includes('help')) {
      return "I can help you with:\n✓ Motivation and encouragement\n✓ Habit suggestions\n✓ Progress tracking\n✓ Overcoming challenges\nWhat would you like to know?";
    } else {
      return "I'm here to help you build better habits! 🌟 Ask me about motivation, suggestions, or your progress!";
    }
  };

  const tabs = [
    { id: 'insights', label: 'Insights', icon: Brain },
    { id: 'motivation', label: 'Boost', icon: Sparkles },
    { id: 'trends', label: 'Trends', icon: TrendingUp },
    { id: 'chat', label: 'Chat', icon: MessageCircle }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition"
          >
            <X size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl">
              <Sparkles size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">AI Assistant</h2>
              <p className="text-purple-100 text-sm">Your personal habit coach</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 p-4 bg-gray-50 border-b overflow-x-auto flex-shrink-0">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600"></div>
              <p className="mt-4 text-gray-600">Analyzing your habits...</p>
            </div>
          ) : aiResponse && (
            <>
              {activeTab === 'insights' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="text-blue-600" size={22} />
                      <h3 className="font-bold text-gray-800 text-lg">Your Progress</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="text-sm text-gray-600 mb-1">Consistency</p>
                        <p className="text-3xl font-bold text-green-600">{aiResponse.consistency}%</p>
                        <div className="mt-2 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full transition-all"
                            style={{ width: `${aiResponse.consistency}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="text-sm text-gray-600 mb-1">Avg Streak</p>
                        <p className="text-3xl font-bold text-orange-600">{aiResponse.streak}</p>
                        <p className="text-xs text-gray-500 mt-2">days</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="text-purple-600" size={22} />
                      <h3 className="font-bold text-gray-800 text-lg">AI Analysis</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{aiResponse.analysis}</p>
                  </div>
                </div>
              )}

              {activeTab === 'motivation' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-xl p-6 text-white shadow-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={24} />
                      <h3 className="font-bold text-lg">Daily Motivation</h3>
                    </div>
                    <p className="text-lg font-medium">{aiResponse.motivation}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="bg-green-500 rounded-full p-2">
                        <Sparkles className="text-white" size={18} />
                      </div>
                      <h3 className="font-bold text-gray-800">Smart Suggestion</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{aiResponse.suggestion}</p>
                  </div>

                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-800 mb-3">💡 Quick Tips</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>Start small - 2 minutes is better than 0 minutes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>Stack habits - attach new habits to existing ones</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>Track progress - what gets measured gets managed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'trends' && (
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <TrendingUp className="text-blue-600" size={20} />
                      Habit Performance
                    </h3>
                    {habits.length > 0 ? (
                      <div className="space-y-3">
                        {habits.map((habit, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="text-gray-700 font-medium">{habit.name || `Habit ${idx + 1}`}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-orange-600 font-semibold">🔥 {habit.streak || 0} days</span>
                              {habit.completed || habit.completedToday ? (
                                <span className="text-green-500 text-xl">✓</span>
                              ) : (
                                <span className="text-gray-300 text-xl">○</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-4">No habits to track yet. Add your first habit!</p>
                    )}
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-5">
                    <h4 className="font-bold text-gray-800 mb-3">📊 Statistics</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white p-3 rounded-lg">
                        <p className="text-xs text-gray-600">Total Habits</p>
                        <p className="text-2xl font-bold text-blue-600">{habits.length}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <p className="text-xs text-gray-600">Completed Today</p>
                        <p className="text-2xl font-bold text-green-600">
                          {habits.filter(h => h.completed || h.completedToday).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'chat' && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto space-y-3 mb-4" style={{ maxHeight: '400px' }}>
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs p-3 rounded-lg ${
                          msg.sender === 'user' 
                            ? 'bg-purple-600 text-white' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          <p className="text-sm whitespace-pre-line">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleChat} className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask me anything..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <button
                      type="submit"
                      className="bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700 transition"
                    >
                      <Send size={20} />
                    </button>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;