const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const { testConnection } = require("../controllers/dbController");
const {
  createBill,
  getBills,
  getBill,
  updateBill,
  deleteBill,
} = require("../controllers/billingController");
router.get("/health", (req, res) => {
  res.json({
    service: "billing-service",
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

router.post("/bills", auth, createBill);

router.get("/bills", auth, getBills);

router.get("/bills/:id", auth, getBill);

router.put("/bills/:id", auth, updateBill);

router.delete("/bills/:id", auth, deleteBill);

module.exports = router;
