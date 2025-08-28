import React, { useEffect, useState } from 'react'
import { getReminders, createReminder, updateReminder, deleteReminder } from '../utils/api'

export default function RemindersPanel(){
  const [list, setList] = useState([])
  useEffect(()=>{ load() },[])
  async function load(){ try{ const r=await getReminders(); setList(r.data) }catch(e){console.error(e)} }

  async function add(){ 
    const title = prompt('Reminder title')
    if(!title) return
    const time = new Date().toISOString()
    await createReminder({ title, time })
    load()
  }

  async function toggleDone(id, done){
    await updateReminder(id, { done: !done })
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold">Reminders</h4>
        <button className="text-sm px-3 py-1 rounded bg-accent text-white" onClick={add}>+ Add</button>
      </div>

      <ul className="space-y-3">
        {list.map(r => (
          <li key={r._id} className="flex items-center justify-between">
            <div>
              <div className="font-medium">{r.title}</div>
              <div className="small muted">{new Date(r.time).toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>toggleDone(r._id, r.done)} className={`px-3 py-1 rounded ${r.done ? 'bg-green-600 text-white' : 'bg-white/5'}`}>{r.done ? 'Done' : 'Mark'}</button>
              <button onClick={()=>{ if(confirm('Delete?')){ deleteReminder(r._id).then(()=>load()) }}} className="text-sm text-red-500">Del</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
