const mongoose = require('mongoose');

const OverviewSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // e.g., completedTasks
  title: { type: String, required: true },             // e.g., "Completed Task"
  value: { type: Number, default: 0 },                 // numeric value
  label: { type: String, default: '' }                 // optional small label or unit
}, { timestamps: true });

module.exports = mongoose.model('Overview', OverviewSchema);
