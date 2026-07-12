const express = require("express");
const router = express.Router();
const {
  getAllUser,
  getUserProfile,
} = require("../controllers/user.controller");
const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getAllUser);
router.get("/:id", verifyToken, getUserProfile);

module.exports = router;
