const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");
const {
  sendMessage,
  getChatHistory,
  getConversations,
} = require("../controllers/message.controller");

router.post("/", verifyToken, sendMessage);
router.get("/conversations", verifyToken, getConversations); // MUST be before /:userId
router.get("/:userId", verifyToken, getChatHistory);

module.exports = router;
