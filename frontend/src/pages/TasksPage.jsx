import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../utils/api";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks()
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Tasks</h2>
      <ul className="space-y-3">
        {tasks.map(task => (
          <li key={task._id} className="flex justify-between items-center bg-white shadow rounded-lg p-4">
            <div>
              <h3 className="font-bold">{task.title}</h3>
              <p className="text-gray-600">{task.description}</p>
            </div>
            <button 
              onClick={() => handleDelete(task._id)} 
              className="bg-red-500 text-white px-3 py-1 rounded-lg"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksPage;
