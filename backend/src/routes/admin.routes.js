const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const verifyAdmin = require("../middleware/admin.middleware");

const {
  getAllUsers,
  deleteUser,
  getDashboardStatistics,
  getAllUsersByCat,
  getWeeklyRegistrations,
  getRecentActivities,
} = require("../controllers/admin.controller");

router.get("/users", verifyToken, verifyAdmin, getAllUsers);
router.get("/userCat", verifyToken, verifyAdmin, getAllUsersByCat);
router.get("/dashboard", verifyToken, verifyAdmin, getDashboardStatistics);
router.get("/recent-activities", verifyToken, verifyAdmin, getRecentActivities);
router.get(
  "/dashboard/weekly-registrations",
  verifyToken,
  verifyAdmin,
  getWeeklyRegistrations,
);
router.delete("/users/:id", verifyToken, verifyAdmin, deleteUser);

module.exports = router;
