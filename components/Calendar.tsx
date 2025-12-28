
import React, { useState, useMemo } from 'react';
import AppleIcon from './icons/AppleIcon';

interface CalendarProps {
  completedDays: Set<string>;
}

const Calendar: React.FC<CalendarProps> = ({ completedDays }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const { month, year, daysInMonth, firstDayOfMonth } = useMemo(() => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    return { month, year, daysInMonth, firstDayOfMonth };
  }, [currentDate]);

  const today = new Date();
  const todayDateString = today.toISOString().split('T')[0];
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  
  const blanks = Array(firstDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-xs p-4 mt-4 bg-white/50 rounded-lg">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-medium text-neutral-700">
          {year}年 {month + 1}月
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {weekDays.map(day => (
          <div key={day} className="text-neutral-400 font-semibold">{day}</div>
        ))}
        {blanks.map((_, i) => <div key={`blank-${i}`}></div>)}
        {days.map(day => {
          const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isCompleted = completedDays.has(dateString);
          const isToday = dateString === todayDateString;
          
          return (
            <div
              key={day}
              className={`w-9 h-9 flex items-center justify-center rounded-full relative ${isToday ? 'bg-neutral-200/80' : ''}`}
            >
              <span className={`${isCompleted ? 'opacity-20' : 'text-neutral-600'}`}>{day}</span>
              {isCompleted && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <AppleIcon />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
