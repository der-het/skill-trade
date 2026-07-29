const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");

const { getTopTeachSkills } = require("../controllers/skill.controller");

router.get("/top-teach", verifyToken, getTopTeachSkills);

module.exports = router;
