const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const {
  createSession,
  getMySessions,
  acceptSession,
  declineSession,
  cancelSession,
  completeSession,
} = require("../controllers/session.controller");

router.post("/", verifyToken, createSession);
router.get("/", verifyToken, getMySessions);
router.patch("/:id/accept", verifyToken, acceptSession);
router.patch("/:id/decline", verifyToken, declineSession);
router.delete("/:id", verifyToken, cancelSession);
router.patch("/:id/complete", verifyToken, completeSession);

module.exports = router;
