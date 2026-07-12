const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const verifyAdmin = require("../middleware/admin.middleware");

const {
  getAllUsers,
  deleteUser,
  getDashboardStatistics,
} = require("../controllers/admin.controller");

router.get("/users", verifyToken, verifyAdmin, getAllUsers);
router.get("/dashboard", verifyToken, verifyAdmin, getDashboardStatistics);
router.delete("/users/:id", verifyToken, verifyAdmin, deleteUser);

module.exports = router;
