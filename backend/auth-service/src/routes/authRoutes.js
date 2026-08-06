const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const { register, login } = require("../controllers/authController");

const { testConnection } = require("../controllers/dbController");

router.get("/health", (req, res) => {
  res.json({
    service: "auth-service",
    status: "UP",
  });
});

router.get("/db-test", testConnection);

router.post("/register", register);

router.post("/login", login);

router.get("/profile", auth, (req, res) => {
  res.json(req.user);
});

module.exports = router;
