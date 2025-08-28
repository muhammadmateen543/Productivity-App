import React, { useEffect, useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { getEvents, createEvent, deleteEvent } from '../utils/api'
import './calendar-custom.css'

export default function CalendarPanel() {
  const [value, setValue] = useState(new Date())
  const [events, setEvents] = useState([])

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const r = await getEvents()
      setEvents(r.data)
    } catch (e) { console.error(e) }
  }

  async function add() {
    const title = prompt('Event title')
    if (!title) return
    const date = value.toISOString()
    await createEvent({ title, date })
    load()
  }

  async function remove(id) {
    if (!window.confirm("Are you sure you want to remove this event?")) return
    await deleteEvent(id)
    load()
  }

  return (
    <div className="bg-dark p-4 rounded-xl shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-white">Calendar</h4>
        <button
          onClick={add}
          className="text-sm px-3 py-1 rounded bg-accent text-white hover:opacity-90"
        >
          + Event
        </button>
      </div>

      <Calendar
        onChange={setValue}
        value={value}
        className="custom-calendar rounded-xl"
      />

      <div className="mt-4 space-y-2">
        {events.slice(0, 5).map(ev => (
          <div key={ev._id} className="flex items-center justify-between bg-gray-800 p-2 rounded-lg">
            <div>
              <div className="font-medium text-white">{ev.title}</div>
              <div className="text-xs text-gray-400">{new Date(ev.date).toLocaleString()}</div>
            </div>
            <button
              onClick={() => remove(ev._id)}
              className="text-xs px-2 py-1 rounded bg-red-500 text-white hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
