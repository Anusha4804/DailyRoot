// AI Service for Habit Tracker
// This service handles all AI-related logic and analytics

class AIService {
  constructor() {
    this.motivationalQuotes = [
      "Success is the sum of small efforts repeated day in and day out.",
      "You don't have to be great to start, but you have to start to be great.",
      "The secret of getting ahead is getting started.",
      "Small daily improvements are the key to staggering long-term results.",
      "Motivation is what gets you started. Habit is what keeps you going.",
      "Your future is created by what you do today, not tomorrow.",
      "Excellence is not a destination; it is a continuous journey.",
      "The only way to do great work is to love what you do.",
    ];

    this.habitSuggestions = [
      { category: "Health", suggestion: "🏃 Morning walk for 15 minutes", benefit: "Boosts energy and improves cardiovascular health" },
      { category: "Health", suggestion: "💧 Drink 8 glasses of water daily", benefit: "Improves hydration and skin health" },
      { category: "Health", suggestion: "🥗 Eat 5 servings of vegetables", benefit: "Provides essential nutrients and fiber" },
      { category: "Mental", suggestion: "🧘 5-minute meditation", benefit: "Reduces stress and improves focus" },
      { category: "Mental", suggestion: "📝 Gratitude journaling", benefit: "Enhances positivity and mental wellbeing" },
      { category: "Mental", suggestion: "📚 Read 10 pages daily", benefit: "Expands knowledge and reduces stress" },
      { category: "Productivity", suggestion: "🎯 Plan tomorrow tonight", benefit: "Increases productivity and reduces morning stress" },
      { category: "Productivity", suggestion: "📱 Digital detox hour", benefit: "Improves sleep quality and mental clarity" },
      { category: "Productivity", suggestion: "🗑️ Declutter 5 minutes", benefit: "Creates organized space and clear mind" },
      { category: "Fitness", suggestion: "💪 20 push-ups daily", benefit: "Builds upper body strength" },
      { category: "Fitness", suggestion: "🧘 Stretching routine", benefit: "Improves flexibility and prevents injury" },
      { category: "Fitness", suggestion: "🚴 30 min cardio", benefit: "Improves heart health and endurance" },
    ];
  }

  // Analyze user's habit data
  analyzeHabits(habits) {
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => h.completed || h.completedToday).length;
    const totalStreak = habits.reduce((acc, h) => acc + (h.streak || 0), 0);
    const avgStreak = totalHabits > 0 ? totalStreak / totalHabits : 0;
    const consistencyRate = totalHabits > 0 ? (completedToday / totalHabits * 100) : 0;

    // Find best and worst performing habits
    const sortedByStreak = [...habits].sort((a, b) => (b.streak || 0) - (a.streak || 0));
    const bestHabit = sortedByStreak[0];
    const worstHabit = sortedByStreak[sortedByStreak.length - 1];

    return {
      totalHabits,
      completedToday,
      avgStreak: Math.floor(avgStreak),
      consistencyRate: Math.floor(consistencyRate),
      bestHabit,
      worstHabit,
      performance: this.getPerformanceLevel(consistencyRate),
    };
  }

  // Get performance level based on consistency
  getPerformanceLevel(rate) {
    if (rate >= 80) return { level: "Excellent", color: "green", emoji: "🌟" };
    if (rate >= 60) return { level: "Great", color: "blue", emoji: "💪" };
    if (rate >= 40) return { level: "Good", color: "yellow", emoji: "🚀" };
    if (rate >= 20) return { level: "Getting Started", color: "orange", emoji: "🌱" };
    return { level: "Need Focus", color: "red", emoji: "💫" };
  }

  // Generate motivational message
  generateMotivation(consistencyRate, streak) {
    if (consistencyRate >= 80) {
      return "🌟 Outstanding dedication! You're absolutely crushing it today!";
    } else if (consistencyRate >= 60) {
      return "💪 Great momentum! Keep that positive energy flowing!";
    } else if (consistencyRate >= 40) {
      return "🚀 You're making progress! Every step counts!";
    } else if (consistencyRate >= 20) {
      return "🌱 A journey of a thousand miles begins with a single step. You've got this!";
    } else {
      return "💫 Fresh start, fresh opportunities! Today is your day to shine!";
    }
  }

  // Generate habit suggestion
  getSuggestion(habits) {
    // Get random suggestion that user doesn't already have
    const existingHabitNames = habits.map(h => h.name?.toLowerCase() || '');
    const availableSuggestions = this.habitSuggestions.filter(
      s => !existingHabitNames.some(name => name.includes(s.suggestion.toLowerCase().slice(3)))
    );

    if (availableSuggestions.length === 0) {
      return this.habitSuggestions[Math.floor(Math.random() * this.habitSuggestions.length)];
    }

    return availableSuggestions[Math.floor(Math.random() * availableSuggestions.length)];
  }

  // Generate AI insights
  generateInsights(habits) {
    const analysis = this.analyzeHabits(habits);
    
    let insight = "";
    
    if (analysis.consistencyRate >= 80) {
      insight = "Your consistency is exceptional! You're building strong neural pathways for these habits. Keep this momentum going! 🧠✨";
    } else if (analysis.consistencyRate >= 60) {
      insight = "You're establishing solid routines! Focus on maintaining this consistency for 21 more days to make these habits automatic. 🎯";
    } else if (analysis.consistencyRate >= 40) {
      insight = "You're on the right track! Try setting reminder notifications for habits you often miss. Small systems lead to big changes. 📲";
    } else if (habits.length === 0) {
      insight = "Welcome! Start by adding your first habit. Remember, every journey begins with a single step! 🌟";
    } else {
      insight = "Every expert was once a beginner! Start with just one habit and master it before adding more. Quality over quantity! 🌟";
    }

    return {
      ...analysis,
      insight,
      motivation: this.generateMotivation(analysis.consistencyRate, analysis.avgStreak),
      suggestion: this.getSuggestion(habits),
      quote: this.getRandomQuote(),
    };
  }

  // Get random motivational quote
  getRandomQuote() {
    return this.motivationalQuotes[Math.floor(Math.random() * this.motivationalQuotes.length)];
  }

  // Generate chatbot response
  generateChatResponse(message, habits) {
    const msg = message.toLowerCase();
    const analysis = this.analyzeHabits(habits);

    if (msg.includes('motivate') || msg.includes('motivation')) {
      return "You're doing amazing! 💪 Remember, consistency beats perfection. One small step each day creates massive change over time!";
    } else if (msg.includes('stress') || msg.includes('anxious') || msg.includes('overwhelm')) {
      return "Take a deep breath 🌬️. You've got this! Try a 5-minute break, stretch, or take a short walk. Your mental health matters!";
    } else if (msg.includes('habit') || msg.includes('suggest') || msg.includes('new')) {
      const suggestion = this.getSuggestion(habits);
      return `${suggestion.suggestion}\n\nBenefit: ${suggestion.benefit} 💡`;
    } else if (msg.includes('streak') || msg.includes('progress') || msg.includes('how am i')) {
      return `You're building great momentum! 📈\n\n✓ Consistency: ${analysis.consistencyRate}%\n✓ Average Streak: ${analysis.avgStreak} days\n✓ Completed Today: ${analysis.completedToday}/${analysis.totalHabits}\n\nKeep showing up every day!`;
    } else if (msg.includes('thank') || msg.includes('thanks')) {
      return "You're welcome! 😊 I'm here to support you on your journey to better habits!";
    } else if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! 👋 How can I help you with your habits today?";
    } else if (msg.includes('help') || msg.includes('what can you do')) {
      return "I can help you with:\n\n✓ Motivation and encouragement\n✓ Habit suggestions\n✓ Progress tracking insights\n✓ Overcoming challenges\n✓ Building consistency\n\nWhat would you like to know?";
    } else if (msg.includes('tip') || msg.includes('advice')) {
      const tips = [
        "🎯 Tip: Start with just 2 minutes. Make it so easy you can't say no!",
        "🔗 Tip: Stack new habits onto existing ones. After coffee → 5 pushups!",
        "📍 Tip: Design your environment. Make good habits obvious and easy.",
        "📊 Tip: Track your progress visually. Streaks are powerful motivators!",
        "⏰ Tip: Same time, same place. Consistency creates automaticity.",
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    } else if (msg.includes('fail') || msg.includes('miss') || msg.includes('broke')) {
      return "Missing a day doesn't break your habit - giving up does! 💪 Get back on track today. Progress over perfection!";
    } else {
      return "I'm here to help you build better habits! 🌟 Ask me about motivation, suggestions, progress, or tips!";
    }
  }

  // Calculate weekly trends
  calculateWeeklyTrends(habits) {
    // Mock weekly data - in real app, you'd track this
    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return daysOfWeek.map(day => ({
      day,
      completed: Math.floor(Math.random() * habits.length),
      total: habits.length,
    }));
  }

  // Get personalized tips
  getPersonalizedTips(habits, analysis) {
    const tips = [];

    if (analysis.consistencyRate < 50) {
      tips.push("💡 Focus on building one habit at a time before adding more");
      tips.push("⏰ Set specific times for your habits to make them automatic");
    }

    if (analysis.avgStreak < 7) {
      tips.push("🎯 Aim for 7 days in a row to build momentum");
      tips.push("📱 Enable notifications to remember your habits");
    }

    if (habits.length > 10) {
      tips.push("⚠️ Consider reducing habits to focus on quality over quantity");
    }

    if (habits.length === 0) {
      tips.push("🌟 Start with one simple habit like drinking water or 5-minute walk");
    }

    // Always add some universal tips
    tips.push("💪 Celebrate small wins - every completed habit matters!");
    tips.push("🔄 Review your habits weekly and adjust as needed");

    return tips;
  }
}

// Create singleton instance
const aiService = new AIService();

export default aiService;