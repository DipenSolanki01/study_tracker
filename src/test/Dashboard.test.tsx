import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Dashboard from '../components/Dashboard';
import { LPICLevel } from '../types';

const mockLevels: LPICLevel[] = [
  {
    id: 'lpic1',
    name: 'LPIC Level 1',
    examCode: '101-500 & 102-500',
    topics: [
      {
        id: '101-1',
        name: 'System Architecture',
        description: 'Test topic 1',
        completed: true,
        notes: '',
        lastStudied: '2024-01-15T10:00:00Z',
        studyTime: 60,
      },
      {
        id: '101-2',
        name: 'Linux Command Line',
        description: 'Test topic 2',
        completed: false,
        notes: '',
        lastStudied: null,
        studyTime: 30,
      },
      {
        id: '101-3',
        name: 'GNU Commands',
        description: 'Test topic 3',
        completed: true,
        notes: '',
        lastStudied: '2024-01-15T10:00:00Z',
        studyTime: 45,
      },
    ],
  },
  {
    id: 'lpic2',
    name: 'LPIC Level 2',
    examCode: '201-450 & 202-450',
    topics: [
      {
        id: '201-1',
        name: 'Linux Kernel',
        description: 'Test topic 4',
        completed: false,
        notes: '',
        lastStudied: null,
        studyTime: 0,
      },
      {
        id: '201-2',
        name: 'System Startup',
        description: 'Test topic 5',
        completed: true,
        notes: '',
        lastStudied: '2024-01-15T10:00:00Z',
        studyTime: 90,
      },
    ],
  },
];

describe('Dashboard Component', () => {
  it('should render dashboard title', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText(/Dashboard Overview/i)).toBeInTheDocument();
  });

  it('should display the selected date', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText(/January 15, 2024/i)).toBeInTheDocument();
  });

  it('should calculate overall progress correctly', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    // 3 completed out of 5 total = 60%
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('should display completed topics count', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText('3/5')).toBeInTheDocument();
  });

  it('should display remaining topics', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText('2 topics remaining')).toBeInTheDocument();
  });

  it('should display today study time', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText('105')).toBeInTheDocument();
    expect(screen.getByText(/min/i)).toBeInTheDocument();
  });

  it('should display total study time in hours', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    // Total: 60 + 30 + 45 + 0 + 90 = 225 minutes = 3 hours
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText(/hrs/i)).toBeInTheDocument();
  });

  it('should display level progress for each level', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText('LPIC Level 1')).toBeInTheDocument();
    expect(screen.getByText('LPIC Level 2')).toBeInTheDocument();
  });

  it('should calculate level-specific progress correctly', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    // Level 1: 2/3 = 67%
    expect(screen.getByText('2/3 (67%)')).toBeInTheDocument();
    // Level 2: 1/2 = 50%
    expect(screen.getByText('1/2 (50%)')).toBeInTheDocument();
  });

  it('should render with empty levels', () => {
    render(
      <Dashboard
        levels={[]}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 0, studyMinutes: 0 }}
      />
    );

    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByText('0/0')).toBeInTheDocument();
  });

  it('should display today topics completed', () => {
    render(
      <Dashboard
        levels={mockLevels}
        selectedDate="2024-01-15"
        todayProgress={{ topicsCompleted: 2, studyMinutes: 105 }}
      />
    );

    expect(screen.getByText('2 topics today')).toBeInTheDocument();
  });
});
