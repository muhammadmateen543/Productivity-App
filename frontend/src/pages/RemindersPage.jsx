import { useEffect, useState } from "react";
import { getReminders, deleteReminder } from "../utils/api";

const RemindersPage = () => {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    getReminders()
      .then(res => setReminders(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await deleteReminder(id);
    setReminders(reminders.filter(r => r._id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6 text-white">Reminders</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reminders.map(reminder => (
          <div
            key={reminder._id}
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-5 rounded-2xl shadow-lg flex justify-between items-center transition-transform transform hover:scale-105"
          >
            <div>
              <h3 className="font-bold text-lg text-white">{reminder.title}</h3>
              <p className="text-gray-100">{reminder.time}</p>
            </div>
            <button
              onClick={() => handleDelete(reminder._id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RemindersPage;
