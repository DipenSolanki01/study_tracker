import React, { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { lpicLevels } from './data/lpicTopics';
import { LPICLevel, ScheduleItem } from './types';
import Dashboard from './components/Dashboard';
import TopicTracker from './components/TopicTracker';
import Schedule from './components/Schedule';

type TabType = 'dashboard' | 'topics' | 'schedule' | 'notes';

function App() {
  const [levels, setLevels] = useLocalStorage<LPICLevel[]>('lpic-levels', lpicLevels);
  const [schedule, setSchedule] = useLocalStorage<ScheduleItem[]>('lpic-schedule', []);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [dailyNotes, setDailyNotes] = useLocalStorage<Record<string, string>>('lpic-daily-notes', {});

  const todayProgress = useMemo(() => {
    const topicsCompleted = levels.reduce(
      (acc, level) =>
        acc +
        level.topics.filter(
          (t) => t.lastStudied && t.lastStudied.startsWith(selectedDate)
        ).length,
      0
    );
    const studyMinutes = levels.reduce(
      (acc, level) =>
        acc +
        level.topics
          .filter((t) => t.lastStudied && t.lastStudied.startsWith(selectedDate))
          .reduce((a, t) => a + t.studyTime, 0),
      0
    );
    return { topicsCompleted, studyMinutes };
  }, [levels, selectedDate]);

  const handleToggleTopic = (levelId: string, topicId: string) => {
    setLevels((prev) =>
      prev.map((level) => {
        if (level.id !== levelId) return level;
        return {
          ...level,
          topics: level.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            return {
              ...topic,
              completed: !topic.completed,
              lastStudied: !topic.completed ? new Date().toISOString() : topic.lastStudied,
            };
          }),
        };
      })
    );
  };

  const handleUpdateNotes = (levelId: string, topicId: string, notes: string) => {
    setLevels((prev) =>
      prev.map((level) => {
        if (level.id !== levelId) return level;
        return {
          ...level,
          topics: level.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            return { ...topic, notes };
          }),
        };
      })
    );
  };

  const handleUpdateStudyTime = (levelId: string, topicId: string, minutes: number) => {
    setLevels((prev) =>
      prev.map((level) => {
        if (level.id !== levelId) return level;
        return {
          ...level,
          topics: level.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            return {
              ...topic,
              studyTime: topic.studyTime + minutes,
              lastStudied: new Date().toISOString(),
            };
          }),
        };
      })
    );
  };

  const handleAddSchedule = (item: Omit<ScheduleItem, 'id'>) => {
    const newItem: ScheduleItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setSchedule((prev) => [...prev, newItem]);
  };

  const handleToggleSchedule = (id: string) => {
    setSchedule((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedule((prev) => prev.filter((item) => item.id !== id));
  };

  const changeDate = (days: number) => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + days);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const tabs = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: '📊' },
    { id: 'topics' as TabType, label: 'Topics', icon: '📚' },
    { id: 'schedule' as TabType, label: 'Schedule', icon: '📅' },
    { id: 'notes' as TabType, label: 'Daily Notes', icon: '📝' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🐧</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">LPIC Study Tracker</h1>
                <p className="text-xs text-gray-500">Level 1 • Level 2 • Level 3</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeDate(-1)}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
              />
              <button
                onClick={() => changeDate(1)}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <Dashboard levels={levels} selectedDate={selectedDate} todayProgress={todayProgress} />
        )}
        {activeTab === 'topics' && (
          <TopicTracker
            levels={levels}
            onToggleTopic={handleToggleTopic}
            onUpdateNotes={handleUpdateNotes}
            onUpdateStudyTime={handleUpdateStudyTime}
          />
        )}
        {activeTab === 'schedule' && (
          <Schedule
            schedule={schedule}
            selectedDate={selectedDate}
            onAddSchedule={handleAddSchedule}
            onToggleSchedule={handleToggleSchedule}
            onDeleteSchedule={handleDeleteSchedule}
          />
        )}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">📝 Daily Study Notes</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(selectedDate).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <textarea
                value={dailyNotes[selectedDate] || ''}
                onChange={(e) =>
                  setDailyNotes((prev) => ({ ...prev, [selectedDate]: e.target.value }))
                }
                placeholder="Write your daily study notes, reflections, key concepts learned, areas to review..."
                className="w-full p-4 border border-gray-200 rounded-xl text-sm resize-none h-64 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
              />
              <p className="text-xs text-gray-400 mt-2">
                Notes are automatically saved and persist between sessions.
              </p>
            </div>

            {/* Study Tips */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100">
              <h4 className="font-semibold text-amber-800 mb-3">💡 LPIC Study Tips</h4>
              <ul className="space-y-2 text-sm text-amber-700">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Set up a Linux VM (VirtualBox/VMware) for hands-on practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Use <code className="bg-amber-100 px-1 rounded">man</code> pages and <code className="bg-amber-100 px-1 rounded">--help</code> flags to learn commands</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Practice with real exam-style questions from LPI's official resources</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Focus on understanding concepts, not just memorizing answers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Review weak areas daily - spaced repetition is key</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Join the LPI community forums for discussion and support</span>
                </li>
              </ul>
            </div>

            {/* Recent Notes */}
            {Object.keys(dailyNotes).filter(k => dailyNotes[k].trim()).length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-3">📖 Recent Notes</h4>
                <div className="space-y-3">
                  {Object.entries(dailyNotes)
                    .filter(([_, notes]) => notes.trim())
                    .sort(([a], [b]) => b.localeCompare(a))
                    .slice(0, 5)
                    .map(([date, notes]) => (
                      <div
                        key={date}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => setSelectedDate(date)}
                      >
                        <p className="text-xs text-gray-500 font-medium">
                          {new Date(date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                        <p className="text-sm text-gray-700 mt-1 line-clamp-2">{notes}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-8">
        <div className="max-w-6xl mx-auto px-4 py-4 text-center">
          <p className="text-sm text-gray-500">
            🐧 LPIC Study Tracker • Track your Linux certification journey • All data stored locally
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
