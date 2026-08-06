const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const { testConnection } = require("../controllers/dbController");

router.get("/health", (req, res) => {
  res.json({
    service: "patient-service",
    status: "UP",
  });
});

const {
  createPatient,
  getPatients,
  getPatient,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");

router.get("/db-test", testConnection);

router.get("/profile", auth, (req, res) => {
  res.json({
    message: "JWT Verified",
    user: req.user,
  });
});

router.post("/patients", auth, createPatient);

router.get("/patients", auth, getPatients);

router.get("/patients/:id", auth, getPatient);

router.put("/patients/:id", auth, updatePatient);

router.delete("/patients/:id", auth, deletePatient);

module.exports = router;
