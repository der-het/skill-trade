const express = require("express");
const router = express.Router();
const {
  getAllUser,
  getUserProfile,
  addFavoriteUser,
  removeFavoriteUser,
} = require("../controllers/user.controller");
const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getAllUser);
router.get("/:id", verifyToken, getUserProfile);
router.post("/:id/favorite", verifyToken, addFavoriteUser);
router.delete("/:id/favorite", verifyToken, removeFavoriteUser);
module.exports = router;
