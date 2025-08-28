import React, { useState } from 'react'

export default function AddTaskButton({ onCreate }){
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title:'', description:'', dueDate:'', priority:'medium' })

  const submit = async (e) => {
    e.preventDefault()
    if(!form.title) return alert('Title required')
    try{
      await (onCreate ? onCreate(form) : fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/tasks`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) }))
      setOpen(false)
      setForm({ title:'', description:'', dueDate:'', priority:'medium' })
    }catch(err){ console.error(err) }
  }

  return (
    <>
      <button onClick={()=>setOpen(true)} className="px-4 py-2 bg-accent text-white rounded">+ Add Task</button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={()=>setOpen(false)} />
          <form onSubmit={submit} className="relative z-10 bg-[#0f172a] p-6 rounded-2xl w-[420px] card-glass">
            <h3 className="text-lg font-semibold mb-4">Create Task</h3>
            <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="w-full p-3 mb-3 bg-transparent border border-white/6 rounded" />
            <input value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} type="date" className="w-full p-3 mb-3 bg-transparent border border-white/6 rounded" />
            <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" className="w-full p-3 mb-3 bg-transparent border border-white/6 rounded" rows="3" />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={()=>setOpen(false)} className="px-4 py-2 rounded bg-white/5">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded bg-accent text-white">Create</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
