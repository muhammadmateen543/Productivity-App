import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // First day and last day calculations
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const prevDays = firstDay.getDay();
  const totalDays = lastDay.getDate();

  const dates = [];
  for (let i = 0; i < prevDays; i++) dates.push(null);
  for (let i = 1; i <= totalDays; i++) dates.push(i);

  const handlePrev = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNext = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className="flex-1 p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Calendar</h1>
        <div className="flex items-center gap-3">
          <button onClick={handlePrev} className="p-2 bg-white/10 rounded-lg hover:bg-white/20">
            <ChevronLeft size={18} />
          </button>
          <div className="text-lg font-medium text-white">
            {currentDate.toLocaleString("default", { month: "long" })} {currentDate.getFullYear()}
          </div>
          <button onClick={handleNext} className="p-2 bg-white/10 rounded-lg hover:bg-white/20">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="card-glass rounded-2xl p-6">
        <div className="grid grid-cols-7 gap-2 mb-4 text-sm font-medium text-accent">
          {days.map((day) => (
            <div key={day} className="text-center">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {dates.map((date, idx) => (
            <div
              key={idx}
              className={`h-12 flex items-center justify-center rounded-lg transition ${
                date
                  ? "bg-white/5 hover:bg-accent/20 text-white"
                  : "bg-transparent"
              }`}
            >
              {date}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
