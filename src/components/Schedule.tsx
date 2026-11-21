import React, { useState } from 'react';
import { ScheduleItem } from '../types';

interface ScheduleProps {
  schedule: ScheduleItem[];
  selectedDate: string;
  onAddSchedule: (item: Omit<ScheduleItem, 'id'>) => void;
  onToggleSchedule: (id: string) => void;
  onDeleteSchedule: (id: string) => void;
}

const Schedule: React.FC<ScheduleProps> = ({
  schedule,
  selectedDate,
  onAddSchedule,
  onToggleSchedule,
  onDeleteSchedule,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    time: '09:00',
    endTime: '10:00',
    activity: '',
    level: 'lpic1',
    topicId: '',
  });

  const todaySchedule = schedule.filter((s) => s.date === selectedDate);
  const completedCount = todaySchedule.filter((s) => s.completed).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.activity.trim()) {
      onAddSchedule({
        time: formData.time,
        endTime: formData.endTime,
        activity: formData.activity,
        level: formData.level,
        topicId: formData.topicId,
        completed: false,
        date: selectedDate,
      });
      setFormData({ time: '09:00', endTime: '10:00', activity: '', level: 'lpic1', topicId: '' });
      setShowForm(false);
    }
  };

  const sortedSchedule = [...todaySchedule].sort((a, b) => a.time.localeCompare(b.time));

  const levelLabels: Record<string, string> = {
    lpic1: 'LPIC-1',
    lpic2: 'LPIC-2',
    lpic3: 'LPIC-3',
    general: 'General',
  };

  const levelColors: Record<string, string> = {
    lpic1: 'bg-blue-100 text-blue-700',
    lpic2: 'bg-green-100 text-green-700',
    lpic3: 'bg-purple-100 text-purple-700',
    general: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800">📅 Daily Schedule</h3>
            <p className="text-sm text-gray-500">
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-2xl font-bold text-indigo-600">
                {completedCount}/{todaySchedule.length}
              </p>
              <p className="text-xs text-gray-400">Completed</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-indigo-100">
          <h4 className="font-semibold text-gray-800 mb-3">Add Schedule Item</h4>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Start Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">End Time</label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Activity</label>
              <input
                type="text"
                value={formData.activity}
                onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                placeholder="e.g., Study Networking Fundamentals"
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Level</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
              >
                <option value="lpic1">LPIC Level 1</option>
                <option value="lpic2">LPIC Level 2</option>
                <option value="lpic3">LPIC Level 3</option>
                <option value="general">General / Other</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Add to Schedule
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Schedule Timeline */}
      {sortedSchedule.length === 0 ? (
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
          <span className="text-4xl mb-3 block">📋</span>
          <p className="text-gray-500">No schedule items for this day</p>
          <p className="text-sm text-gray-400 mt-1">Click "Add" to plan your study session</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedSchedule.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-xl p-4 shadow-sm border transition-all duration-200 ${
                item.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onToggleSchedule(item.id)}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    item.completed
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-indigo-400'
                  }`}
                >
                  {item.completed && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-mono text-gray-500">
                      {item.time} - {item.endTime}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        levelColors[item.level] || levelColors.general
                      }`}
                    >
                      {levelLabels[item.level] || item.level}
                    </span>
                  </div>
                  <p
                    className={`font-medium mt-0.5 ${
                      item.completed ? 'text-green-700 line-through' : 'text-gray-800'
                    }`}
                  >
                    {item.activity}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteSchedule(item.id)}
                  className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Templates */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h4 className="font-semibold text-gray-800 mb-3">⚡ Quick Templates</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            { time: '08:00', endTime: '09:00', activity: 'Morning Review & Flashcards', level: 'general' },
            { time: '09:00', endTime: '11:00', activity: 'Deep Study Session', level: 'lpic1' },
            { time: '11:00', endTime: '11:30', activity: 'Practice Commands (Hands-on)', level: 'lpic1' },
            { time: '14:00', endTime: '15:30', activity: 'Exam Practice Questions', level: 'lpic2' },
            { time: '16:00', endTime: '17:00', activity: 'Lab Practice / VM Exercises', level: 'general' },
            { time: '20:00', endTime: '20:30', activity: 'Evening Review & Notes', level: 'general' },
          ].map((template, idx) => (
            <button
              key={idx}
              onClick={() => {
                onAddSchedule({
                  ...template,
                  topicId: '',
                  completed: false,
                  date: selectedDate,
                });
              }}
              className="text-left p-3 rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all text-sm"
            >
              <span className="text-xs text-gray-400 font-mono">
                {template.time} - {template.endTime}
              </span>
              <p className="font-medium text-gray-700">{template.activity}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
