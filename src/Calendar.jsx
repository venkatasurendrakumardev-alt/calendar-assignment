import React from "react";
import "./Calendar.css";

export default function Calendar({ date }) {
  const inputDate = new Date(date);

  // Validate passed date
  if (isNaN(inputDate.getTime())) {
    return <div className="calendar-container">Invalid date</div>;
  }

  const selectedYear = inputDate.getFullYear();
  const selectedMonth = inputDate.getMonth();
  const selectedDay = inputDate.getDate();

  const monthLabel = inputDate.toLocaleString("default", { month: "long" });

  // Determine first weekday of the month (0 = Sunday)
  const firstWeekdayOfMonth = new Date(
    selectedYear,
    selectedMonth,
    1
  ).getDay();

  // Total number of days in month
  const totalDaysInMonth = new Date(
    selectedYear,
    selectedMonth + 1,
    0
  ).getDate();

  const weekdayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const calendarRows = [];
  let currentWeek = [];

  // Add empty cells before the first day of month
  for (let i = 0; i < firstWeekdayOfMonth; i++) {
    currentWeek.push(null);
  }

  // Fill actual dates
  for (let dayValue = 1; dayValue <= totalDaysInMonth; dayValue++) {
    currentWeek.push(dayValue);

    if (currentWeek.length === 7) {
      calendarRows.push(currentWeek);
      currentWeek = [];
    }
  }

  // Fill trailing empty cells
  while (currentWeek.length < 7) {
    currentWeek.push(null);
  }
  calendarRows.push(currentWeek);

  return (
    <div className="calendar-container" data-testid="calendar">
      {/* Header (Month + Year) */}
      <div className="calendar-header" data-testid="calendar-header">
        {monthLabel} {selectedYear}
      </div>

      {/* Weekday Labels */}
      <div className="calendar-row bold">
        {weekdayLabels.map((weekday) => (
          <div key={weekday} className="calendar-cell">
            {weekday}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      {calendarRows.map((week, rowIndex) => (
        <div key={rowIndex} className="calendar-row">
          {week.map((dayValue, cellIndex) => (
            <div
              key={cellIndex}
              className={`calendar-cell ${
                dayValue === selectedDay ? "selected" : ""
              }`}
            >
              {dayValue || ""}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
