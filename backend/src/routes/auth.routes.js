const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/auth.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");

router.post("/register", registerUser);
router.post("/login", loginUser);
module.exports = router;
