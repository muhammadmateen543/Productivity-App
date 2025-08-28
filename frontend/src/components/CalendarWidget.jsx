// frontend/src/components/CalendarWidget.jsx
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarWidget = () => {
  const [date, setDate] = useState(new Date());

  return (
    <div className="bg-[#1E1E2F] text-white rounded-2xl shadow-md p-4 h-full">
      <h2 className="text-lg font-semibold mb-3">Calendar</h2>
      <Calendar
        onChange={setDate}
        value={date}
        className="custom-calendar w-full rounded-xl"
      />
    </div>
  );
};

export default CalendarWidget;
