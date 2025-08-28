import React from 'react'

export default function ProjectCard({project}){
  return (
    <div className="card-glass p-4 rounded-2xl">
      <div className="flex justify-between items-start">
        <h4 className="font-semibold">{project.name}</h4>
        <div className="text-xs muted">{project.progress}%</div>
      </div>
      <p className="small muted mt-2">{project.members?.length || 0} members</p>
      <div className="h-2 bg-white/5 rounded-full mt-4 overflow-hidden">
        <div style={{width:`${project.progress}%`}} className="h-full bg-accent"></div>
      </div>
    </div>
  )
}
