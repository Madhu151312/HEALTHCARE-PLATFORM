const notificationModel = require("../models/notificationModel");

exports.createNotification = async (req, res) => {
  try {
    const notification = await notificationModel.createNotification(req.body);
    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await notificationModel.getAllNotifications();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getNotification = async (req, res) => {
  try {
    const notification = await notificationModel.getNotificationById(
      req.params.id,
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found",
      });
    }

    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateNotification = async (req, res) => {
  try {
    const notification = await notificationModel.updateNotification(
      req.params.id,
      req.body,
    );

    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteNotification = async (req, res) => {
  try {
    await notificationModel.deleteNotification(req.params.id);

    res.json({
      message: "Notification deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
