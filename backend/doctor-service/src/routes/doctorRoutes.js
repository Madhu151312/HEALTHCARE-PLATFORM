const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const { testConnection } = require("../controllers/dbController");
const {
  createDoctor,
  getDoctors,
  getDoctor,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");
router.get("/health", (req, res) => {
  res.json({
    service: "doctor-service",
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

router.post("/doctors", auth, createDoctor);

router.get("/doctors", auth, getDoctors);

router.get("/doctors/:id", auth, getDoctor);

router.put("/doctors/:id", auth, updateDoctor);

router.delete("/doctors/:id", auth, deleteDoctor);

module.exports = router;
