import React from 'react'
import { Search, Bell } from 'lucide-react'

export default function Topbar(){
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="muted small">Welcome back — here's your summary</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-white/5 px-3 py-2 rounded-lg">
          <Search className="muted" size={16} />
          <input placeholder="Search" className="bg-transparent ml-2 outline-none text-sm" />
        </div>

        <div className="p-2 card-glass rounded-lg"><Bell size={18} /></div>
        <div className="p-2 card-glass rounded-full">A</div>
      </div>
    </div>
  )
}
