const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/auth.controller");
const {
  updateProfile,
  updateTeachSkills,
  updateLearnSkills,
  updateExperienceLevel,
} = require("../controllers/profile.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");

router.post("/register", registerUser);
router.patch(
  "/profile",
  verifyToken,
  upload.single("profileImage"),
  updateProfile,
);
router.patch("/teach-skills", verifyToken, updateTeachSkills);
router.put("/learn-skills", verifyToken, updateLearnSkills);
router.put("/experience-level", verifyToken, updateExperienceLevel);
module.exports = router;
