export interface Topic {
  id: string;
  name: string;
  description: string;
  completed: boolean;
  notes: string;
  lastStudied: string | null;
  studyTime: number; // minutes
}

export interface LPICLevel {
  id: string;
  name: string;
  examCode: string;
  topics: Topic[];
}

export interface ScheduleItem {
  id: string;
  time: string;
  endTime: string;
  activity: string;
  level: string;
  topicId: string;
  completed: boolean;
  date: string;
}

export interface DailyProgress {
  date: string;
  topicsCompleted: number;
  studyMinutes: number;
  scheduleItemsCompleted: number;
  notes: string;
}

export interface AppState {
  levels: LPICLevel[];
  schedule: ScheduleItem[];
  dailyProgress: DailyProgress[];
  selectedDate: string;
}
