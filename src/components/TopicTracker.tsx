import React, { useState } from 'react';
import { LPICLevel, Topic } from '../types';

interface TopicTrackerProps {
  levels: LPICLevel[];
  onToggleTopic: (levelId: string, topicId: string) => void;
  onUpdateNotes: (levelId: string, topicId: string, notes: string) => void;
  onUpdateStudyTime: (levelId: string, topicId: string, minutes: number) => void;
}

const TopicTracker: React.FC<TopicTrackerProps> = ({
  levels,
  onToggleTopic,
  onUpdateNotes,
  onUpdateStudyTime,
}) => {
  const [activeLevel, setActiveLevel] = useState<string>('lpic1');
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [timeInput, setTimeInput] = useState<string>('');

  const currentLevel = levels.find((l) => l.id === activeLevel)!;
  const completedCount = currentLevel.topics.filter((t) => t.completed).length;
  const totalCount = currentLevel.topics.length;

  const handleAddTime = (topicId: string) => {
    const minutes = parseInt(timeInput);
    if (minutes > 0) {
      onUpdateStudyTime(activeLevel, topicId, minutes);
      setTimeInput('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Level Selector */}
      <div className="flex gap-3 flex-wrap">
        {levels.map((level) => {
          const levelCompleted = level.topics.filter((t) => t.completed).length;
          const levelTotal = level.topics.length;
          const isActive = activeLevel === level.id;
          return (
            <button
              key={level.id}
              onClick={() => setActiveLevel(level.id)}
              className={`px-5 py-3 rounded-xl font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="text-left">
                <div className="text-sm font-semibold">{level.name}</div>
                <div className={`text-xs ${isActive ? 'text-indigo-200' : 'text-gray-400'}`}>
                  {levelCompleted}/{levelTotal} topics
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Level Info */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{currentLevel.name}</h3>
            <p className="text-sm text-gray-500">Exam: {currentLevel.examCode}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-indigo-600">
              {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
            </p>
            <p className="text-xs text-gray-400">Complete</p>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
          ></div>
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-3">
        {currentLevel.topics.map((topic, index) => (
          <div
            key={topic.id}
            className={`bg-white rounded-xl shadow-sm border transition-all duration-200 ${
              topic.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-100'
            }`}
          >
            <div className="p-4 flex items-center gap-3">
              <button
                onClick={() => onToggleTopic(activeLevel, topic.id)}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  topic.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                {topic.completed && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-mono">#{index + 1}</span>
                  <h4
                    className={`font-medium truncate ${
                      topic.completed ? 'text-green-700 line-through' : 'text-gray-800'
                    }`}
                  >
                    {topic.name}
                  </h4>
                </div>
                <p className="text-sm text-gray-500 truncate">{topic.description}</p>
              </div>
              <button
                onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                className="text-gray-400 hover:text-indigo-600 p-1"
              >
                <svg
                  className={`w-5 h-5 transition-transform ${expandedTopic === topic.id ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Expanded Details */}
            {expandedTopic === topic.id && (
              <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1 block">Notes</label>
                    <textarea
                      value={topic.notes}
                      onChange={(e) => onUpdateNotes(activeLevel, topic.id, e.target.value)}
                      placeholder="Add your study notes here..."
                      className="w-full p-2 border border-gray-200 rounded-lg text-sm resize-none h-20 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1 block">
                      Study Time (minutes)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={timeInput}
                        onChange={(e) => setTimeInput(e.target.value)}
                        placeholder="Add minutes"
                        className="flex-1 p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                      />
                      <button
                        onClick={() => handleAddTime(topic.id)}
                        className="px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Total time spent: {topic.studyTime} min ({Math.floor(topic.studyTime / 60)}h{' '}
                      {topic.studyTime % 60}m)
                    </p>
                    {topic.lastStudied && (
                      <p className="text-xs text-gray-400">
                        Last studied: {new Date(topic.lastStudied).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicTracker;
