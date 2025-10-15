import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import useAuth from "./hooks/useAuth"; // ✅ New auth hook
import useAI from "./hooks/useAI"; // ✅ Existing AI hook

// Existing Components
import AddHabitForm from "./components/AddHabitForm";
import HabitList from "./components/HabitList";
import ProgressBar from "./components/ProgressBar";
import CalendarView from "./components/CalendarView";
import StatisticsDashboard from "./components/StatisticsDashboard";
import DataExport from "./components/DataExport";

// 🧠 AI Components
import AIFloatingButton from "./components/AIFloatingButton";
import AIMotivationCard from "./components/AIMotivationCard";
import AIInsightsPanel from "./components/AIInsightsPanel";

// 🧍‍♀️ User Components
import Login from "./components/Login";
import UserProfile from "./components/UserProfile";

function App() {
  // 🧠 Data Storage
  const [habits, setHabits] = useLocalStorage("habits", []);
  const [completions, setCompletions] = useLocalStorage("completions", {});
  const [activeTab, setActiveTab] = useState("habits");

  // 🔐 Auth Management
  const { user, login, logout } = useAuth();

  // 🧠 AI Insights
  const aiData = useAI(habits, completions);

  const today = new Date().toISOString().split("T")[0];

  // ➕ Add new habit
  const addHabit = (newHabit) => {
    const habit = {
      id: Date.now().toString(),
      ...newHabit,
      createdAt: new Date().toISOString(),
      color: getRandomColor(),
      icon: getSmartIcon(newHabit.name || newHabit.title || ""),
    };
    setHabits([...habits, habit]);
  };

  // ✏️ Edit existing habit
  const editHabit = (id, updatedHabit) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, ...updatedHabit } : h)));
  };

  // ❌ Delete habit
  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
    const newCompletions = { ...completions };
    delete newCompletions[id];
    setCompletions(newCompletions);
  };

  // ✅ Toggle completion
  const toggleComplete = (id) => {
    const habitCompletions = completions[id] || [];
    const isCompleted = habitCompletions.includes(today);

    if (isCompleted) {
      setCompletions({
        ...completions,
        [id]: habitCompletions.filter((date) => date !== today),
      });
    } else {
      setCompletions({
        ...completions,
        [id]: [...habitCompletions, today],
      });
    }
  };

  // 📊 Calculate completion stats
  const completedToday = habits.filter(
    (habit) => (completions[habit.id] || []).includes(today)
  ).length;

  // 🧠 Add computed stats for each habit
  const habitsWithStats = habits.map((habit) => {
    const habitCompletions = completions[habit.id] || [];
    const isCompletedToday = habitCompletions.includes(today);

    // Calculate streak
    let streak = 0;
    let checkDate = new Date();
    while (true) {
      const dateStr = checkDate.toISOString().split("T")[0];
      if (habitCompletions.includes(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return {
      ...habit,
      completed: isCompletedToday,
      completedToday: isCompletedToday,
      streak: streak,
      totalCompletions: habitCompletions.length,
    };
  });

  // 🔖 Tabs
  const tabs = [
    { id: "habits", label: "Habits", icon: "🎯" },
    { id: "calendar", label: "Calendar", icon: "📅" },
    { id: "statistics", label: "Statistics", icon: "📊" },
    { id: "data", label: "Data", icon: "💾" },
  ];

  // 🧍‍♀️ Show login page if user not logged in
  if (!user) {
    return <Login onLogin={login} />;
  }

  // ✅ Main App UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🌟 Habit Tracker Pro
          </h1>
          <p className="text-gray-600 text-lg">
            Build better habits with AI assistance
          </p>
        </div>

        {/* User Profile */}
        <UserProfile user={user} onLogout={logout} />

        {/* 🧠 AI Motivation */}
        <AIMotivationCard habits={habitsWithStats} />

        {/* 🧠 AI Insights */}
        <AIInsightsPanel habits={habitsWithStats} />

        {/* Tabs */}
        <div className="mb-6 bg-white rounded-xl shadow-lg p-2 border border-gray-100">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md transform scale-105"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          {activeTab === "habits" && (
            <>
              <AddHabitForm onAddHabit={addHabit} />
              <ProgressBar completed={completedToday} total={habits.length} />
              <HabitList
                habits={habits}
                completions={completions}
                onToggleComplete={toggleComplete}
                onEditHabit={editHabit}
                onDeleteHabit={deleteHabit}
              />
            </>
          )}

          {activeTab === "calendar" && (
            <CalendarView completions={completions} habits={habits} />
          )}

          {activeTab === "statistics" && (
            <StatisticsDashboard habits={habits} completions={completions} />
          )}

          {activeTab === "data" && (
            <DataExport habits={habits} completions={completions} />
          )}
        </div>
      </div>

      {/* 🧠 AI Floating Button */}
      <AIFloatingButton habits={habitsWithStats} />
    </div>
  );
}

// 🎨 Utility Functions
function getRandomColor() {
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-teal-500",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomIcon() {
  const icons = ["💧", "🏃", "📚", "🎵", "🍎", "🧘", "💻", "🎨", "🏋", "🛏"];
  return icons[Math.floor(Math.random() * icons.length)];
}

function getSmartIcon(habitName) {
  const name = habitName.toLowerCase();
  
  // Water related
  if (name.includes("water") || name.includes("drink") || name.includes("hydrat")) {
    return "💧";
  }
  // Exercise/Fitness
  if (name.includes("exercise") || name.includes("workout") || name.includes("gym") || name.includes("run") || name.includes("jog")) {
    return "🏃";
  }
  // Reading
  if (name.includes("read") || name.includes("book")) {
    return "📚";
  }
  // Music/Practice
  if (name.includes("music") || name.includes("practice") || name.includes("instrument")) {
    return "🎵";
  }
  // Food/Eating/Diet
  if (name.includes("eat") || name.includes("food") || name.includes("meal") || name.includes("diet") || name.includes("healthy")) {
    return "🍎";
  }
  // Meditation/Yoga
  if (name.includes("meditat") || name.includes("yoga") || name.includes("mindful")) {
    return "🧘";
  }
  // Work/Coding/Study
  if (name.includes("work") || name.includes("code") || name.includes("study") || name.includes("learn")) {
    return "💻";
  }
  // Creative/Art
  if (name.includes("draw") || name.includes("paint") || name.includes("art") || name.includes("creat")) {
    return "🎨";
  }
  // Strength/Weights
  if (name.includes("weight") || name.includes("strength") || name.includes("lift")) {
    return "🏋️";
  }
  // Sleep
  if (name.includes("sleep") || name.includes("rest") || name.includes("bed")) {
    return "🛏️";
  }
  // Walking
  if (name.includes("walk")) {
    return "🚶";
  }
  // Writing/Journal
  if (name.includes("writ") || name.includes("journal")) {
    return "✍️";
  }
  // Cleaning
  if (name.includes("clean") || name.includes("organiz")) {
    return "🧹";
  }
  // Prayer/Spiritual
  if (name.includes("pray") || name.includes("spiritual")) {
    return "🙏";
  }
  // Stretching
  if (name.includes("stretch")) {
    return "🤸";
  }
  // Medicine/Health
  if (name.includes("medicine") || name.includes("vitamin") || name.includes("pill")) {
    return "💊";
  }
  // Cycling
  if (name.includes("cycl") || name.includes("bike")) {
    return "🚴";
  }
  // Swimming
  if (name.includes("swim")) {
    return "🏊";
  }
  // Dancing
  if (name.includes("danc")) {
    return "💃";
  }
  // Gaming (limit)
  if (name.includes("game") || name.includes("play")) {
    return "🎮";
  }
  // Phone/Digital detox
  if (name.includes("phone") || name.includes("digital") || name.includes("screen")) {
    return "📱";
  }
  
  // Default: return random icon
  return getRandomIcon();
}

export default App;