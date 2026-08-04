const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const { testConnection } = require("../controllers/dbController");

router.get("/health", (req, res) => {
  res.json({
    service: "notification-service",
    status: "UP",
  });
});

const {
  createNotification,
  getNotifications,
  getNotification,
  updateNotification,
  deleteNotification,
} = require("../controllers/notificationController");

router.get("/db-test", testConnection);

router.get("/profile", auth, (req, res) => {
  res.json({
    message: "JWT Verified",
    user: req.user,
  });
});

router.post("/notifications", auth, createNotification);

router.get("/notifications", auth, getNotifications);

router.get("/notifications/:id", auth, getNotification);

router.put("/notifications/:id", auth, updateNotification);

router.delete("/notifications/:id", auth, deleteNotification);

module.exports = router;
