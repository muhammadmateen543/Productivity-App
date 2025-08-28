import Notification from "../models/Notification.js";

export const createNotification = async (req, res) => {
  try {
    const notif = await Notification.create(req.body);
    res.json(notif);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find({ user: req.user });
    res.json(notifs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
