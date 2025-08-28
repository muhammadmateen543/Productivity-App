import React, { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { getOverview } from '../utils/api'

export default function ProductivityChart(){
  const [data, setData] = useState([])

  useEffect(()=>{
    // Build chart data from overview or tasks; here we use a simple call to overview for demo
    getOverview().then(res=>{
      const d = [
        {name:'Mon', value: res.data[0]?.value || 40},
        {name:'Tue', value: res.data[1]?.value || 50},
        {name:'Wed', value: res.data[2]?.value || 60},
        {name:'Thu', value: res.data[3]?.value || 70},
        {name:'Fri', value: res.data[0]?.value || 80}
      ]
      setData(d)
    }).catch(()=>{})
  },[])

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)"/>
        <XAxis dataKey="name" stroke="rgba(230,238,246,0.6)"/>
        <YAxis stroke="rgba(230,238,246,0.6)"/>
        <Tooltip wrapperStyle={{background:'#0b1220', borderRadius:8}}/>
        <Line type="monotone" dataKey="value" stroke="#C474FF" strokeWidth={3}/>
      </LineChart>
    </ResponsiveContainer>
  )
}
