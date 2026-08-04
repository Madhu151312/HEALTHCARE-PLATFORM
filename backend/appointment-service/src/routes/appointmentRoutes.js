const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const { testConnection } = require("../controllers/dbController");
const {
  createAppointment,
  getAppointments,
  getAppointment,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointmentController");
router.get("/health", (req, res) => {
  res.json({
    service: "appointment-service",
    status: "UP",
  });
});

router.get("/db-test", testConnection);

router.get("/profile", auth, (req, res) => {
  res.json({
    message: "JWT Verified",
    user: req.user,
  });
});

router.post("/appointments", auth, createAppointment);

router.get("/appointments", auth, getAppointments);

router.get("/appointments/:id", auth, getAppointment);

router.put("/appointments/:id", auth, updateAppointment);

router.delete("/appointments/:id", auth, deleteAppointment);

module.exports = router;
