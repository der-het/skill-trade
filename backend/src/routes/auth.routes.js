const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getCurrentUser,
  changePassword,
} = require("../controllers/auth.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", verifyToken, getCurrentUser);
router.patch("/change-password", verifyToken, changePassword);
module.exports = router;
