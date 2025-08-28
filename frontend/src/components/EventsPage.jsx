import { useEffect, useState } from "react";
import { getEvents, deleteEvent } from "../api/api";

const EventsPage = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents()
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await deleteEvent(id);
    setEvents(events.filter(e => e._id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Events</h2>
      <div className="space-y-3">
        {events.map(event => (
          <div key={event._id} className="bg-blue-200 p-4 rounded-xl shadow-lg flex justify-between">
            <div>
              <h3 className="font-bold">{event.title}</h3>
              <p>{new Date(event.date).toLocaleDateString()}</p>
            </div>
            <button 
              onClick={() => handleDelete(event._id)} 
              className="bg-red-500 text-white px-3 py-1 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
