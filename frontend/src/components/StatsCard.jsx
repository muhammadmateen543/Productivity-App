import React from 'react'

export default function StatsCard({title, value}) {
  return (
    <div className="card-glass p-5 rounded-2xl">
      <div className="text-sm muted">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      <div className="small muted mt-3">+4% since last week</div>
    </div>
  )
}
