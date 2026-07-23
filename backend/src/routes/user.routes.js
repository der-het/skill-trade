const express = require("express");
const router = express.Router();
const {
  getAllUser,
  getUserProfile,
  addFavoriteUser,
  removeFavoriteUser,
  getFavoriteUsers,
} = require("../controllers/user.controller");
const verifyToken = require("../middleware/auth.middleware");

router.get("/", verifyToken, getAllUser);
router.get("/favorites", verifyToken, getFavoriteUsers);
router.get("/:id", verifyToken, getUserProfile);
router.post("/:id/favorite", verifyToken, addFavoriteUser);
router.delete("/:id/favorite", verifyToken, removeFavoriteUser);

module.exports = router;
