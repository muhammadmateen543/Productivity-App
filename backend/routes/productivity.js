import express from "express";
const router = express.Router();

// sample data (in real case you will fetch from DB)
const tasks = [
  { id: 1, title: "Design Homepage", completed: true },
  { id: 2, title: "Setup Backend", completed: false },
  { id: 3, title: "Integrate Charts", completed: false },
];

const chartData = [
  { day: "Mon", productivity: 65 },
  { day: "Tue", productivity: 72 },
  { day: "Wed", productivity: 58 },
  { day: "Thu", productivity: 80 },
  { day: "Fri", productivity: 90 },
];

router.get("/tasks", (req, res) => {
  res.json(tasks);
});

router.get("/chart", (req, res) => {
  res.json(chartData);
});

export default router;
