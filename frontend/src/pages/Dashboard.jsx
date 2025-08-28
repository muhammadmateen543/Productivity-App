import React from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import OverviewCards from '../components/OverviewCards'
import ProductivityChart from '../components/ProductivityChart'
import TasksPanel from '../components/TasksPanel'
import RemindersPanel from '../components/RemindersPanel'
import CalendarPanel from '../components/CalendarPanel'
import AddTaskButton from '../components/AddTaskButton'

export default function Dashboard(){
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 overflow-auto p-6">
        <Topbar />
        <div className="mt-6">
          <OverviewCards />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-6">
          {/* LEFT SIDE (Analytics first, then Tasks) */}
          <div className="col-span-2 space-y-6">
            <div className="card-glass p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-4">Analytics</h3>
              <div style={{height:260}}>
                <ProductivityChart />
              </div>
            </div>

            <div className="card-glass p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Tasks</h3>
                <TaskActions />
              </div>
              <TasksPanel />
            </div>
          </div>

          {/* RIGHT SIDE (Calendar + Reminders) */}
          <div className="space-y-6">
            <div className="card-glass p-6 rounded-2xl">
              <CalendarPanel />
            </div>

            <div className="card-glass p-6 rounded-2xl">
              <RemindersPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* small component for top-right actions in Tasks area */
function TaskActions(){
  return (
    <div className="flex items-center gap-3">
      <AddTaskButton />
    </div>
  )
}
