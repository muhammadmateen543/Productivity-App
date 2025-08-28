const Overview = require('../models/Overview');

exports.getOverview = async (req, res) => {
  try {
    const items = await Overview.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createOverview = async (req, res) => {
  try {
    const item = new Overview(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateOverview = async (req, res) => {
  try {
    const updated = await Overview.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteOverview = async (req, res) => {
  try {
    await Overview.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
