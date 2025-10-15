# 🌟 Habit Tracker Pro

A modern, AI-powered habit tracking web application built with React. Track your daily habits, monitor your progress, and get personalized AI insights to stay motivated!

## ✨ Features

### 🎯 Core Features
- **Habit Management** - Add, edit, and delete habits
- **Progress Tracking** - Daily completion tracking with streaks
- **Calendar View** - Visual calendar showing your habit history
- **Statistics Dashboard** - Detailed analytics and charts
- **Data Export** - Export your data as JSON or CSV

### 🧠 AI Features
- **AI Motivation** - Daily personalized motivational messages
- **Smart Suggestions** - AI-powered habit recommendations
- **Progress Insights** - Intelligent analysis of your habit patterns
- **AI Chatbot** - Interactive assistant for motivation and tips
- **Performance Analytics** - Real-time consistency tracking

### 🔐 Authentication
- **User Login** - Secure email/password authentication
- **User Registration** - Easy sign-up process
- **User Profile** - View and manage your profile
- **Session Management** - Stay logged in across sessions

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **JavaScript (ES6+)** - Programming language
- **Lucide React** - Icon library
- **LocalStorage API** - Data persistence
- **Tailwind CSS** - Styling
- **Custom Hooks** - State management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Anusha4804/habit-tracker.git
   cd habit-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🚀 Deployment

### Deploy to Netlify (Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com/drop](https://app.netlify.com/drop)
   - Drag the `build` folder
   - Your site is live! 🎉

### Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel
```

### Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages

# Add to package.json:
"homepage": "https://yourusername.github.io/habit-tracker"

# Deploy
npm run deploy
```

## 📂 Project Structure

```
habit-tracker/
├── public/
├── src/
│   ├── components/
│   │   ├── AddHabitForm.jsx
│   │   ├── AIAssistant.jsx
│   │   ├── AIFloatingButton.jsx
│   │   ├── AIInsightsPanel.jsx
│   │   ├── AIMotivationCard.jsx
│   │   ├── CalendarView.jsx
│   │   ├── DataExport.jsx
│   │   ├── HabitItem.jsx
│   │   ├── HabitList.jsx
│   │   ├── Login.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── StatisticsDashboard.jsx
│   │   └── UserProfile.jsx
│   ├── hooks/
│   │   ├── useAI.js
│   │   ├── useAuth.js
│   │   └── useLocalStorage.js
│   ├── services/
│   │   └── aiService.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## 🔑 Demo Credentials

```
Email: demo@habittracker.com
Password: demo123
```

## 💡 Usage

1. **Sign Up/Login** - Create an account or use demo credentials
2. **Add Habits** - Click "Add Habit" and enter details
3. **Track Daily** - Mark habits as complete each day
4. **View Progress** - Check calendar, stats, and AI insights
5. **Get Motivated** - Read daily AI motivation and suggestions
6. **Chat with AI** - Click the floating AI button for help

## 🎨 Features in Detail

### Habit Icons
The app automatically assigns smart icons based on habit names:
- 💧 Water/Drink habits
- 🏃 Exercise/Running habits
- 📚 Reading habits
- 🍎 Healthy eating habits
- 🧘 Meditation/Yoga habits
- And many more!

### AI Insights
- **Consistency Rate** - Track your completion percentage
- **Streak Tracking** - Monitor consecutive days
- **Smart Analysis** - AI evaluates your performance
- **Personalized Tips** - Get custom recommendations

### Data Privacy
- All data stored locally in your browser
- No external servers or databases
- Your data never leaves your device
- Export anytime in JSON or CSV format

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Anusha**
- GitHub: [@Anusha4804](https://github.com/Anusha4804)

## 🙏 Acknowledgments

- React team for the amazing framework
- Lucide for beautiful icons
- All contributors who help improve this project

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Email: anusha4804@example.com

---

**Built with ❤️ using React and AI**

⭐ Don't forget to star this repo if you found it helpful!