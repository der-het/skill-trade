const express = require("express");
const router = express.Router();
const {
  updateProfile,
  updateTeachSkills,
  updateLearnSkills,
  updateExperienceLevel,
  completeOnboarding,
  deleteOwnAccount,
  updateSettingsProfile,
  addTeachSkill,
} = require("../controllers/profile.controller");
const verifyToken = require("../middleware/auth.middleware");
const upload = require("../config/multer");
router.patch(
  "/Profile-photo",
  verifyToken,
  upload.single("profileImage"),
  updateProfile,
);
router.patch("/teach-skills", verifyToken, updateTeachSkills);
router.patch(
  "/settings",
  verifyToken,
  upload.single("profileImage"),
  updateSettingsProfile,
);
router.patch("/learn-skills", verifyToken, updateLearnSkills);
router.post("/teach-skill", verifyToken, addTeachSkill);
router.patch("/experience-level", verifyToken, updateExperienceLevel);
router.patch("/complete-onboarding", verifyToken, completeOnboarding);
router.delete("/", verifyToken, deleteOwnAccount);
module.exports = router;
