import React from 'react';
import { LPICLevel } from '../types';

interface DashboardProps {
  levels: LPICLevel[];
  selectedDate: string;
  todayProgress: { topicsCompleted: number; studyMinutes: number };
}

const Dashboard: React.FC<DashboardProps> = ({ levels, selectedDate, todayProgress }) => {
  const totalTopics = levels.reduce((acc, level) => acc + level.topics.length, 0);
  const completedTopics = levels.reduce(
    (acc, level) => acc + level.topics.filter((t) => t.completed).length,
    0
  );
  const totalStudyTime = levels.reduce(
    (acc, level) => acc + level.topics.reduce((a, t) => a + t.studyTime, 0),
    0
  );
  const overallPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const getLevelProgress = (level: LPICLevel) => {
    const completed = level.topics.filter((t) => t.completed).length;
    const total = level.topics.length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getStreak = () => {
    // Simple streak calculation based on today's progress
    if (todayProgress.studyMinutes > 0) return 1;
    return 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2">📊 Dashboard Overview</h2>
        <p className="text-indigo-100">
          {new Date(selectedDate).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Overall Progress</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">{overallPercent}%</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Topics Completed</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {completedTopics}/{totalTopics}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            {totalTopics - completedTopics} topics remaining
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Today's Study Time</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {todayProgress.studyMinutes}
                <span className="text-lg text-gray-500"> min</span>
              </p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">⏱️</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            {todayProgress.topicsCompleted} topics today
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Study Time</p>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {Math.floor(totalStudyTime / 60)}
                <span className="text-lg text-gray-500"> hrs</span>
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">📚</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Streak: {getStreak()} day{getStreak() !== 1 ? 's' : ''} 🔥
          </p>
        </div>
      </div>

      {/* Level Progress */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Level Progress</h3>
        <div className="space-y-4">
          {levels.map((level) => {
            const progress = getLevelProgress(level);
            const completed = level.topics.filter((t) => t.completed).length;
            const total = level.topics.length;
            const colors = {
              lpic1: 'from-blue-500 to-blue-600',
              lpic2: 'from-green-500 to-green-600',
              lpic3: 'from-purple-500 to-purple-600',
            };
            const bgColors = {
              lpic1: 'bg-blue-100',
              lpic2: 'bg-green-100',
              lpic3: 'bg-purple-100',
            };
            return (
              <div key={level.id} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg ${bgColors[level.id as keyof typeof bgColors]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-lg font-bold text-gray-700">
                    {level.id === 'lpic1' ? '1' : level.id === 'lpic2' ? '2' : '3'}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{level.name}</span>
                    <span className="text-sm text-gray-500">
                      {completed}/{total} ({progress}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`bg-gradient-to-r ${colors[level.id as keyof typeof colors]} h-2.5 rounded-full transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
