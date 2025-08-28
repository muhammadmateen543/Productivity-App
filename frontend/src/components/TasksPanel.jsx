import React, { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../utils/api";
import AddTaskButton from "./AddTaskButton";
import { CheckCircle2, RotateCcw, Trash2, PlusCircle } from "lucide-react";

export default function TasksPanel() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function onCreate(task) {
    try {
      await createTask(task);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  async function onToggleDone(t) {
    try {
      const newStatus = t.status === "done" ? "todo" : "done";
      await updateTask(t._id, { ...t, status: newStatus });
      load();
    } catch (err) {
      console.error(err);
    }
  }

  async function onDelete(id) {
    if (!confirm("Delete task?")) return;
    await deleteTask(id);
    load();
  }

  if (loading) return <div className="text-gray-400">Loading tasks…</div>;

  return (
    <div className="space-y-4">

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t._id}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-600/80 to-purple-600/80 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            {/* Task Info */}
            <div>
              <div
                className={`font-semibold text-lg ${
                  t.status === "done"
                    ? "line-through text-gray-200"
                    : "text-white"
                }`}
              >
                {t.title}
              </div>
              <div className="text-sm text-gray-200">
                Due: {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "-"}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {t.status === "done" ? (
                <button
                  onClick={() => onToggleDone(t)}
                  className="p-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition"
                  title="Mark as To Do"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onToggleDone(t)}
                  className="p-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
                  title="Mark as Done"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => onDelete(t._id)}
                className="p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                title="Delete Task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
