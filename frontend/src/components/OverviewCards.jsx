import React, { useEffect, useState } from 'react'
import { getOverview } from '../utils/api'

export default function OverviewCards() {
  const [items, setItems] = useState([])

  useEffect(() => { load() }, [])

  const load = async () => {
    try {
      const res = await getOverview()
      setItems(res.data)
    } catch (err) { console.error(err) }
  }

  // 🎨 Array of Tailwind background color classes
  const bgColors = [
    "bg-gradient-to-r from-indigo-500 to-purple-600 text-white",
    "bg-gradient-to-r from-pink-500 to-red-500 text-white",
    "bg-gradient-to-r from-green-500 to-emerald-600 text-white",
    "bg-gradient-to-r from-yellow-400 to-orange-500 text-black",
    "bg-gradient-to-r from-blue-500 to-cyan-400 text-white",
    "bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white"
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((it, idx) => (
        <div 
          key={it._id} 
          className={`p-5 rounded-2xl flex flex-col shadow-md hover:scale-105 transition-transform duration-200 ${bgColors[idx % bgColors.length]}`}
        >
          <div className="text-sm opacity-80">{it.title}</div>
          <div className="text-3xl font-bold mt-3">{it.value}</div>
          <div className="mt-auto text-xs opacity-70">Updated just now</div>
        </div>
      ))}
    </div>
  )
}
