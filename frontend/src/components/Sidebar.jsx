import React from 'react'
import { Home, Layers, Calendar, Bell, Settings } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const linkClass =
    "flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition"

  const activeClass =
    "bg-white/10 text-accent font-semibold"

  return (
    <aside className="w-72 p-6 flex flex-col">
      <div className="mb-8">
        <div className="text-2xl font-bold">ProdDash</div>
        <div className="muted text-sm">Productivity Dashboard</div>
      </div>

      <nav className="space-y-2">
        <NavLink to="/" end className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}><Home size={18}/> Overview</NavLink>
        <NavLink to="/calendar" className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}><Calendar size={18}/> Calendar</NavLink>
        <NavLink to="/reminders" className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}><Bell size={18}/> Reminders</NavLink>
        <NavLink to="/settings" className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}><Settings size={18}/> Settings</NavLink>
      </nav>

      <div className="mt-auto">
        <div className="card-glass p-4 rounded-2xl">
          <div className="text-sm font-medium">Upgrade</div>
          <div className="text-xs muted mt-2">Get Pro analytics</div>
          <button className="mt-4 w-full py-2 rounded bg-accent text-white">Upgrade</button>
        </div>
      </div>
    </aside>
  )
}
