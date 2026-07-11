const express = require("express");
const router = express.Router();
const { getAllUser } = require("../controllers/user.controller");
const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getAllUser);

module.exports = router;
