import { useState, useCallback } from 'react';

interface DateSelectorProps {
  onDateChange?: (date: string) => void;
  defaultDate?: string;
}

export const DateSelector = ({ onDateChange, defaultDate }: DateSelectorProps) => {
  const [selectedDate, setSelectedDate] = useState<string>(
    defaultDate || new Date().toISOString().split('T')[0]
  );

  const handleDateChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newDate = event.target.value;
      setSelectedDate(newDate);
      onDateChange?.(newDate);
    },
    [onDateChange]
  );

  const handleToday = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
    onDateChange?.(today);
  }, [onDateChange]);

  const handleClear = useCallback(() => {
    setSelectedDate('');
    onDateChange?.('');
  }, [onDateChange]);

  return (
    <div className="date-selector">
      <h2>Date Selector</h2>
      <div className="date-selector-controls">
        <input
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          aria-label="Select a date"
        />
        <button onClick={handleToday}>Today</button>
        <button onClick={handleClear}>Clear</button>
      </div>
      {selectedDate && (
        <p className="date-selector-display">
          Selected date: <strong>{selectedDate}</strong>
        </p>
      )}
    </div>
  );
};
