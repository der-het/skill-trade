const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const {
  sendSkillRequest,
  cancelSkillRequest,
  getSentRequests,
} = require("../controllers/request.controller");

router.post("/", verifyToken, sendSkillRequest);
router.get("/sent", verifyToken, getSentRequests);
router.delete(" /:id", verifyToken, cancelSkillRequest);
module.exports = router;
