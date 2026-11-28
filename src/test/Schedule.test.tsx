import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Schedule from '../components/Schedule';
import { ScheduleItem } from '../types';

const mockSchedule: ScheduleItem[] = [
  {
    id: '1',
    time: '09:00',
    endTime: '10:00',
    activity: 'Study Networking',
    level: 'lpic1',
    topicId: '101-1',
    completed: false,
    date: '2024-01-15',
  },
  {
    id: '2',
    time: '10:00',
    endTime: '11:00',
    activity: 'Practice Commands',
    level: 'lpic1',
    topicId: '101-2',
    completed: true,
    date: '2024-01-15',
  },
  {
    id: '3',
    time: '14:00',
    endTime: '15:00',
    activity: 'Kernel Study',
    level: 'lpic2',
    topicId: '201-1',
    completed: false,
    date: '2024-01-16',
  },
];

describe('Schedule Component', () => {
  const defaultProps = {
    schedule: mockSchedule,
    selectedDate: '2024-01-15',
    onAddSchedule: vi.fn(),
    onToggleSchedule: vi.fn(),
    onDeleteSchedule: vi.fn(),
  };

  it('should render schedule title', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText(/Daily Schedule/i)).toBeInTheDocument();
  });

  it('should display the selected date', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText(/Monday, January 15/i)).toBeInTheDocument();
  });

  it('should show only items for selected date', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText('Study Networking')).toBeInTheDocument();
    expect(screen.getByText('Practice Commands')).toBeInTheDocument();
    expect(screen.queryByText('Kernel Study')).not.toBeInTheDocument();
  });

  it('should display completion count', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText('1/2')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('should show Add button', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText('Add')).toBeInTheDocument();
  });

  it('should show form when Add is clicked', async () => {
    const user = userEvent.setup();
    render(<Schedule {...defaultProps} />);

    await user.click(screen.getByText('Add'));

    expect(screen.getByText('Add Schedule Item')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/e.g., Study/i)).toBeInTheDocument();
  });

  it('should call onAddSchedule when form is submitted', async () => {
    const user = userEvent.setup();
    const onAddSchedule = vi.fn();
    render(<Schedule {...defaultProps} onAddSchedule={onAddSchedule} />);

    await user.click(screen.getByText('Add'));

    const activityInput = screen.getByPlaceholderText(/e.g., Study/i);
    await user.type(activityInput, 'New Study Session');

    const submitButton = screen.getByText('Add to Schedule');
    await user.click(submitButton);

    expect(onAddSchedule).toHaveBeenCalledWith(
      expect.objectContaining({
        activity: 'New Study Session',
        date: '2024-01-15',
        completed: false,
      })
    );
  });

  it('should not submit form with empty activity', async () => {
    const user = userEvent.setup();
    const onAddSchedule = vi.fn();
    render(<Schedule {...defaultProps} onAddSchedule={onAddSchedule} />);

    await user.click(screen.getByText('Add'));

    const submitButton = screen.getByText('Add to Schedule');
    await user.click(submitButton);

    expect(onAddSchedule).not.toHaveBeenCalled();
  });

  it('should call onToggleSchedule when checkbox is clicked', async () => {
    const user = userEvent.setup();
    const onToggleSchedule = vi.fn();
    render(<Schedule {...defaultProps} onToggleSchedule={onToggleSchedule} />);

    const checkboxes = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg') !== null && btn.closest('.bg-white')
    );

    // Click the first toggle button (for "Study Networking")
    await user.click(checkboxes[0]);

    expect(onToggleSchedule).toHaveBeenCalledWith('1');
  });

  it('should call onDeleteSchedule when delete button is clicked', async () => {
    const user = userEvent.setup();
    const onDeleteSchedule = vi.fn();
    render(<Schedule {...defaultProps} onDeleteSchedule={onDeleteSchedule} />);

    const deleteButtons = screen.getAllByRole('button').filter(
      (btn) => btn.querySelector('svg path[d*="M19 7"]') !== null
    );

    await user.click(deleteButtons[0]);

    expect(onDeleteSchedule).toHaveBeenCalledWith('1');
  });

  it('should show empty state when no schedule items', () => {
    render(
      <Schedule
        schedule={[]}
        selectedDate="2024-01-15"
        onAddSchedule={vi.fn()}
        onToggleSchedule={vi.fn()}
        onDeleteSchedule={vi.fn()}
      />
    );

    expect(screen.getByText(/No schedule items for this day/i)).toBeInTheDocument();
  });

  it('should display quick templates', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText(/Quick Templates/i)).toBeInTheDocument();
    expect(screen.getByText('Morning Review & Flashcards')).toBeInTheDocument();
    expect(screen.getByText('Deep Study Session')).toBeInTheDocument();
  });

  it('should call onAddSchedule when template is clicked', async () => {
    const user = userEvent.setup();
    const onAddSchedule = vi.fn();
    render(<Schedule {...defaultProps} onAddSchedule={onAddSchedule} />);

    const templateButton = screen.getByText('Morning Review & Flashcards');
    await user.click(templateButton);

    expect(onAddSchedule).toHaveBeenCalledWith(
      expect.objectContaining({
        activity: 'Morning Review & Flashcards',
        time: '08:00',
        endTime: '09:00',
        level: 'general',
        date: '2024-01-15',
      })
    );
  });

  it('should show level badges correctly', () => {
    render(<Schedule {...defaultProps} />);
    expect(screen.getByText('LPIC-1')).toBeInTheDocument();
  });

  it('should close form when Cancel is clicked', async () => {
    const user = userEvent.setup();
    render(<Schedule {...defaultProps} />);

    await user.click(screen.getByText('Add'));
    expect(screen.getByText('Add Schedule Item')).toBeInTheDocument();

    await user.click(screen.getByText('Cancel'));
    expect(screen.queryByText('Add Schedule Item')).not.toBeInTheDocument();
  });

  it('should sort schedule items by time', () => {
    const unsortedSchedule: ScheduleItem[] = [
      {
        id: '1',
        time: '14:00',
        endTime: '15:00',
        activity: 'Afternoon Study',
        level: 'lpic1',
        topicId: '',
        completed: false,
        date: '2024-01-15',
      },
      {
        id: '2',
        time: '09:00',
        endTime: '10:00',
        activity: 'Morning Study',
        level: 'lpic1',
        topicId: '',
        completed: false,
        date: '2024-01-15',
      },
    ];

    render(
      <Schedule
        schedule={unsortedSchedule}
        selectedDate="2024-01-15"
        onAddSchedule={vi.fn()}
        onToggleSchedule={vi.fn()}
        onDeleteSchedule={vi.fn()}
      />
    );

    const items = screen.getAllByText(/Study/i);
    // Morning should appear before Afternoon in DOM
    const morningIndex = Array.from(items).findIndex((el) =>
      el.textContent?.includes('Morning')
    );
    const afternoonIndex = Array.from(items).findIndex((el) =>
      el.textContent?.includes('Afternoon')
    );
    expect(morningIndex).toBeLessThan(afternoonIndex);
  });
});
