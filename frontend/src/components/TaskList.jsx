import { useEffect, useState } from "react";
import axios from "axios";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/tasks").then((res) => setTasks(res.data));
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-2xl shadow-xl mt-6 border border-gray-700">
      <h2 className="text-xl font-semibold text-white mb-5">📋 Task List</h2>
      <ul className="space-y-4">
        {tasks.map((t) => (
          <li
            key={t._id}
            className="flex justify-between items-center bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <div>
              <p className="font-medium text-white">{t.title}</p>
              <span className="text-sm text-gray-400">{t.deadline?.slice(0, 10)}</span>
            </div>
            <span
              className={`px-3 py-1 text-sm rounded-lg font-medium shadow-md ${
                t.status === "completed"
                  ? "bg-green-500/80 text-white"
                  : t.status === "in-progress"
                  ? "bg-blue-500/80 text-white"
                  : "bg-yellow-500/80 text-gray-900"
              }`}
            >
              {t.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
