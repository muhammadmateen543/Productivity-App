import React from "react";
import { Bell, Clock } from "lucide-react";

export default function Reminders() {
  const reminders = [
    { text: "Submit project report", time: "Today, 5:00 PM" },
    { text: "Team standup meeting", time: "Tomorrow, 10:00 AM" },
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg p-6 mt-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Reminders
        </h2>
      </div>

      <ul className="space-y-4">
        {reminders.map((r, i) => (
          <li
            key={i}
            className="flex items-center justify-between bg-white/20 hover:bg-white/30 transition rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-yellow-300" />
              <span className="font-medium">{r.text}</span>
            </div>
            <span className="text-sm text-gray-200">{r.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
