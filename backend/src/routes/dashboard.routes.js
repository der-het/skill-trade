const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const {
  getDashboardStatistics,
} = require("../controllers/dashboard.controller");

router.get("/stats", verifyToken, getDashboardStatistics);

module.exports = router;
