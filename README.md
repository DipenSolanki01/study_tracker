# LPIC Study Tracker

A comprehensive web application to track your daily progress for LPIC (Linux Professional Institute Certification) Level 1, 2, and 3 preparation. Plan your study schedule, track completed topics, log study time, and maintain daily notes.

## 🚀 Features

- **Dashboard Overview**: Visual progress tracking across all LPIC levels
- **Topic Tracker**: Mark topics as complete, add notes, and log study time
- **Daily Schedule**: Plan your study sessions with time slots and templates
- **Daily Notes**: Keep study reflections and key learnings
- **Local Storage**: All data persists in your browser - no server required
- **Responsive Design**: Works on desktop and mobile devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager

To verify your Node.js installation:
```bash
node --version
npm --version
```

## 🛠️ Installation

1. **Clone or download the project**
   ```bash
   cd study_tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages including React, TypeScript, Vite, and testing libraries.

## 🏃 Running the Application

### Development Mode

Start the development server with hot-reload:
```bash
npm run dev
```

The application will open at `http://localhost:5173` (or the next available port).

### Production Build

Build the application for production:
```bash
npm run build
```

The optimized files will be generated in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## 🧪 Testing

The project includes comprehensive test suites using Vitest and React Testing Library.

### Run Tests

Run all tests in watch mode (recommended during development):
```bash
npm test
```

Run tests once (for CI/CD):
```bash
npm run test:run
```

### Test Coverage

The test suite includes:
- **Data Structure Tests**: Validates LPIC topic data integrity
- **Hook Tests**: Tests localStorage persistence and state management
- **Component Tests**: Dashboard, Schedule, and TopicTracker components
- **Integration Tests**: Full application workflow testing

### Test Files Location

All tests are located in `src/test/`:
- `lpicData.test.ts` - LPIC topic data validation
- `useLocalStorage.test.ts` - localStorage hook tests
- `Dashboard.test.tsx` - Dashboard component tests
- `Schedule.test.tsx` - Schedule component tests
- `TopicTracker.test.tsx` - Topic tracker component tests

## 📖 Usage Guide

### Dashboard

The dashboard provides an overview of your LPIC certification progress:
- Overall completion percentage
- Topics completed vs remaining
- Today's study time
- Total study hours
- Level-specific progress bars

### Topic Tracker

Track your progress through LPIC exam topics:
1. Select an LPIC level (1, 2, or 3)
2. Click the checkbox to mark topics as complete
3. Expand topics to add notes and log study time
4. View your progress percentage for each level

### Schedule Planner

Plan your daily study sessions:
1. Navigate to your desired date using the date picker
2. Click "Add" to create custom schedule items
3. Use quick templates for common study activities
4. Check off completed activities
5. Delete items you no longer need

### Daily Notes

Maintain study reflections:
1. Navigate to the "Daily Notes" tab
2. Write your thoughts, key concepts, and areas to review
3. Notes are automatically saved per date
4. View recent notes in the sidebar

## 🏗️ Project Structure

```
study_tracker/
├── src/
│   ├── components/       # React components
│   │   ├── Dashboard.tsx
│   │   ├── Schedule.tsx
│   │   └── TopicTracker.tsx
│   ├── data/            # LPIC topic data
│   │   └── lpicTopics.ts
│   ├── hooks/           # Custom React hooks
│   │   └── useLocalStorage.ts
│   ├── test/            # Test files
│   │   ├── setup.ts
│   │   ├── lpicData.test.ts
│   │   ├── useLocalStorage.test.ts
│   │   ├── Dashboard.test.tsx
│   │   ├── Schedule.test.tsx
│   │   └── TopicTracker.test.tsx
│   ├── types.ts         # TypeScript type definitions
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vitest.config.ts     # Vitest configuration
└── vite.config.ts       # Vite configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run typecheck` - Run TypeScript type checking

## 💾 Data Storage

All data is stored in your browser's localStorage:
- **lpic-levels**: Topic completion status and study time
- **lpic-schedule**: Your daily schedule items
- **lpic-daily-notes**: Your study notes by date

Data persists between sessions but is browser-specific. Clearing browser data will reset your progress.

## 🎯 LPIC Certification Levels

### Level 1 (LPIC-1)
- **Exams**: 101-500 & 102-500
- **Focus**: Linux fundamentals, command line, system administration
- **Topics**: 22 topics covering system architecture, GNU commands, filesystems, networking, and security

### Level 2 (LPIC-2)
- **Exams**: 201-450 & 202-450
- **Focus**: Advanced Linux administration
- **Topics**: 18 topics including kernel, filesystems, networking, DNS, HTTP, and security

### Level 3 (LPIC-3)
- **Exams**: 300-300, 303-300, 304-300
- **Focus**: Enterprise-level Linux skills
- **Topics**: 17 topics covering advanced security, storage, email, virtualization, and high availability

## 🐛 Troubleshooting

### Tests not running
- Ensure all dependencies are installed: `npm install`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Build errors
- Check TypeScript errors: `npm run typecheck`
- Ensure Node.js version is 18 or higher

### Data not persisting
- Check browser localStorage is enabled
- Try clearing browser cache and restarting the app

## 📚 Study Tips

1. **Set up a Linux VM** for hands-on practice (VirtualBox/VMware)
2. **Use man pages** and `--help` flags to learn commands
3. **Practice with real exam questions** from LPI's official resources
4. **Focus on understanding concepts**, not just memorizing answers
5. **Review weak areas daily** - spaced repetition is key
6. **Join the LPI community** forums for discussion and support

## 🤝 Contributing

This is a personal study tracker. Feel free to fork and customize for your own study needs!

## 📄 License

This project is created for personal use in LPIC certification preparation.

## 🙏 Acknowledgments

- [Linux Professional Institute (LPI)](https://www.lpi.org/) for certification programs
- React, TypeScript, Vite, and Vitest communities for excellent tools

---

**Good luck with your LPIC certification journey! 🐧🎓**
