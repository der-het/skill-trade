const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const {
  sendSkillRequest,
  cancelSkillRequest,
  getSentRequests,
  getReceivedRequests,
  acceptSkillRequest,
  rejectSkillRequest,
  completeSkillExchange,
  getContactDetails,
} = require("../controllers/request.controller");

router.post("/", verifyToken, sendSkillRequest);
router.get("/sent", verifyToken, getSentRequests);
router.get("/received", verifyToken, getReceivedRequests);
router.get("/:id/contact", verifyToken, getContactDetails);
router.patch("/:id/accept", verifyToken, acceptSkillRequest);
router.patch("/:id/reject", verifyToken, rejectSkillRequest);
router.patch("/:id/complete", verifyToken, completeSkillExchange);
router.delete("/:id", verifyToken, cancelSkillRequest);

module.exports = router;
