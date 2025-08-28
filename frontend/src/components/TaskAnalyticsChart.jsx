import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { day: "Mon", tasks: 5 },
  { day: "Tue", tasks: 8 },
  { day: "Wed", tasks: 6 },
  { day: "Thu", tasks: 10 },
  { day: "Fri", tasks: 7 },
  { day: "Sat", tasks: 4 },
  { day: "Sun", tasks: 9 },
];

export default function TaskAnalyticsChart() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6">
      <h2 className="text-lg font-semibold mb-4">Task Analytics</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip />
          <Line type="monotone" dataKey="tasks" stroke="#7C3AED" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
