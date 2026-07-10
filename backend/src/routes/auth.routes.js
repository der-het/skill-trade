const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require("../controllers/auth.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", verifyToken, getCurrentUser);
module.exports = router;
