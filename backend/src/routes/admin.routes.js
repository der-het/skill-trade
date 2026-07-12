const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const verifyAdmin = require("../middleware/admin.middleware");

const { getAllUsers } = require("../controllers/admin.controller");

router.get("/users", verifyToken, verifyAdmin, getAllUsers);

module.exports = router;
