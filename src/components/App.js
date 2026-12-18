import React, {Component, useState} from "react";
import '../styles/App.css';

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const App = () => {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [isEditingYear, setIsEditingYear] = useState(false);
  const [yearInput, setYearInput] = useState(today.getFullYear());
 const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const weeks = [];
  let currentDay = 1;

  for (let row = 0; row < 6; row++) {
    const week = [];
    for (let col = 0; col < 7; col++) {
      if ((row === 0 && col < firstDayOfMonth) || currentDay > daysInMonth) {
        week.push("");
      } else {
        week.push(currentDay);
        currentDay++;
      }
    }
    weeks.push(week);
    if (currentDay > daysInMonth) break;
  }

  // Month & Year Navigation Handlers
  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1);
    } else {
      setMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  };

  const handlePrevYear = () => {
    setYear((prev) => prev - 1);
  };

  const handleNextYear = () => {
    setYear((prev) => prev + 1);
  };

  // Double-click Year Editing Handlers
  const handleYearDoubleClick = () => {
    setYearInput(year);
    setIsEditingYear(true);
  };

  const handleYearKeyDown = (e) => {
    if (e.key === "Enter") {
      const parsed = parseInt(yearInput, 10);
      if (!isNaN(parsed) && parsed > 0) {
        setYear(parsed);
      }
      setIsEditingYear(false);
    }
  };

  const handleYearBlur = () => {
    const parsed = parseInt(yearInput, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setYear(parsed);
    }
    setIsEditingYear(false);
  };

  return (
    <div id="main">
      <h1 id="heading">Calendar</h1>

      <div>
        <select
          id="month"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {MONTHS.map((m, idx) => (
            <option key={m} value={idx}>
              {m}
            </option>
          ))}
        </select>

        {isEditingYear ? (
          <input
            id="year-text-box"
            type="number"
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
            onKeyDown={handleYearKeyDown}
            onBlur={handleYearBlur}
            autoFocus
          />
        ) : (
          <span id="year" onDoubleClick={handleYearDoubleClick}>
            {year}
          </span>
        )}
      </div>

      <hr />

      <table id="days-table" border="1">
        <thead>
          <tr>
            {DAYS_OF_WEEK.map((day) => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, rIdx) => (
            <tr key={rIdx}>
              {week.map((day, cIdx) => (
                <td key={cIdx} id={day ? `day-${day}` : undefined}>
                  {day}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <div>
        <button id="previous-year" onClick={handlePrevYear}>
          &lt;&lt;
        </button>
        <button id="previous-month" onClick={handlePrevMonth}>
          &lt;
        </button>
        <button id="next-month" onClick={handleNextMonth}>
          &gt;
        </button>
        <button id="next-year" onClick={handleNextYear}>
          &gt;&gt;
        </button>
      </div>
    </div>
  );
}

export default App;
