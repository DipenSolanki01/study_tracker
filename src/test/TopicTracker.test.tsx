import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TopicTracker from '../components/TopicTracker';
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
        completed: false,
        notes: '',
        lastStudied: null,
        studyTime: 0,
      },
      {
        id: '101-2',
        name: 'Linux Command Line',
        description: 'Test topic 2',
        completed: true,
        notes: 'Good progress',
        lastStudied: '2024-01-15T10:00:00Z',
        studyTime: 120,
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
        description: 'Test topic 3',
        completed: false,
        notes: '',
        lastStudied: null,
        studyTime: 0,
      },
    ],
  },
];

describe('TopicTracker Component', () => {
  const defaultProps = {
    levels: mockLevels,
    onToggleTopic: vi.fn(),
    onUpdateNotes: vi.fn(),
    onUpdateStudyTime: vi.fn(),
  };

  it('should render level selector buttons', () => {
    render(<TopicTracker {...defaultProps} />);
    expect(screen.getByText('LPIC Level 1')).toBeInTheDocument();
    expect(screen.getByText('LPIC Level 2')).toBeInTheDocument();
  });

  it('should show LPIC Level 1 topics by default', () => {
    render(<TopicTracker {...defaultProps} />);
    expect(screen.getByText('System Architecture')).toBeInTheDocument();
    expect(screen.getByText('Linux Command Line')).toBeInTheDocument();
  });

  it('should switch between levels', async () => {
    const user = userEvent.setup();
    render(<TopicTracker {...defaultProps} />);

    await user.click(screen.getByText('LPIC Level 2'));

    expect(screen.getByText('Linux Kernel')).toBeInTheDocument();
    expect(screen.queryByText('System Architecture')).not.toBeInTheDocument();
  });

  it('should display level progress', () => {
    render(<TopicTracker {...defaultProps} />);
    // Level 1: 1/2 completed = 50%
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('should display exam code', () => {
    render(<TopicTracker {...defaultProps} />);
    expect(screen.getByText(/101-500 & 102-500/i)).toBeInTheDocument();
  });

  it('should call onToggleTopic when checkbox is clicked', async () => {
    const user = userEvent.setup();
    const onToggleTopic = vi.fn();
    render(<TopicTracker {...defaultProps} onToggleTopic={onToggleTopic} />);

    const checkboxes = screen.getAllByRole('button').filter(
      (btn) => btn.closest('.bg-white') && btn.querySelector('svg') === null
    );

    await user.click(checkboxes[0]);

    expect(onToggleTopic).toHaveBeenCalledWith('lpic1', '101-1');
  });

  it('should expand topic details when clicked', async () => {
    const user = userEvent.setup();
    render(<TopicTracker {...defaultProps} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[0]);

    expect(screen.getByPlaceholderText(/Add your study notes here/i)).toBeInTheDocument();
  });

  it('should call onUpdateNotes when notes are changed', async () => {
    const user = userEvent.setup();
    const onUpdateNotes = vi.fn();
    render(<TopicTracker {...defaultProps} onUpdateNotes={onUpdateNotes} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[0]);

    const notesInput = screen.getByPlaceholderText(/Add your study notes here/i);
    await user.type(notesInput, 'Test notes');

    expect(onUpdateNotes).toHaveBeenCalled();
  });

  it('should call onUpdateStudyTime when time is added', async () => {
    const user = userEvent.setup();
    const onUpdateStudyTime = vi.fn();
    render(<TopicTracker {...defaultProps} onUpdateStudyTime={onUpdateStudyTime} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[0]);

    const timeInput = screen.getByPlaceholderText('Add minutes');
    await user.type(timeInput, '30');

    const addButton = screen.getByText('Add');
    await user.click(addButton);

    expect(onUpdateStudyTime).toHaveBeenCalledWith('lpic1', '101-1', 30);
  });

  it('should not add time if input is empty or invalid', async () => {
    const user = userEvent.setup();
    const onUpdateStudyTime = vi.fn();
    render(<TopicTracker {...defaultProps} onUpdateStudyTime={onUpdateStudyTime} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[0]);

    const addButton = screen.getByText('Add');
    await user.click(addButton);

    expect(onUpdateStudyTime).not.toHaveBeenCalled();
  });

  it('should display existing study time', async () => {
    const user = userEvent.setup();
    render(<TopicTracker {...defaultProps} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    // Click on the second topic (which has study time)
    await user.click(expandButtons[1]);

    expect(screen.getByText(/Total time spent: 120 min/i)).toBeInTheDocument();
  });

  it('should display last studied date', async () => {
    const user = userEvent.setup();
    render(<TopicTracker {...defaultProps} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[1]);

    expect(screen.getByText(/Last studied:/i)).toBeInTheDocument();
  });

  it('should show completed topics with strikethrough', () => {
    render(<TopicTracker {...defaultProps} />);

    const completedTopic = screen.getByText('Linux Command Line');
    expect(completedTopic).toHaveClass('line-through');
  });

  it('should show topic numbers', () => {
    render(<TopicTracker {...defaultProps} />);

    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('#2')).toBeInTheDocument();
  });

  it('should display topic descriptions', () => {
    render(<TopicTracker {...defaultProps} />);

    expect(screen.getByText('Test topic 1')).toBeInTheDocument();
    expect(screen.getByText('Test topic 2')).toBeInTheDocument();
  });

  it('should collapse expanded topic when clicked again', async () => {
    const user = userEvent.setup();
    render(<TopicTracker {...defaultProps} />);

    const expandButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null
    );

    await user.click(expandButtons[0]);
    expect(screen.getByPlaceholderText(/Add your study notes here/i)).toBeInTheDocument();

    await user.click(expandButtons[0]);
    expect(screen.queryByPlaceholderText(/Add your study notes here/i)).not.toBeInTheDocument();
  });
});
