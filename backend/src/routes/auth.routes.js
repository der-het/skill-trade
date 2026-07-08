const express = require("express");
const router = express.Router();
const {
  registerUser,
  updateProfile,
} = require("../controllers/auth.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");

router.post("/register", registerUser);
router.patch(
  "/profile",
  verifyToken,
  upload.single("profileImage"),
  updateProfile,
);
module.exports = router;
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YTRiZmYyZWM5MDQ0OTU5ZTQ3YWJlYWQiLCJlbWFpbCI6ImhldEBnbWFpbC5jb20iLCJpYXQiOjE3ODMzNjU0MjIsImV4cCI6MTc4MzM2OTAyMn0.gC0zctBPYXcEQMtXgSJ2PKz8vpATppjyIH-NmRh0L6o
