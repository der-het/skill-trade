const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs/promises");
const path = require("path");
const { Await } = require("react-router-dom");
const SkillRequest = require("../model/SkillRequest");
const dotenv = require("dotenv").config();

const updateProfile = async (req, res) => {
  try {
    // Get authenticated user's ID from JWT middleware
    const userId = req.user.userId;

    // Get text fields
    const { bio, city } = req.body;

    // Get uploaded image path (if any)
    const newImagePath = req.file ? req.file.path : null;

    // Find the user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Delete old profile image if a new one is uploaded
    if (newImagePath && user.profileImage) {
      try {
        await fs.unlink(path.resolve(user.profileImage));
      } catch (err) {
        // enoent is use for to delete tha file or not exits it still be working
        if (err.code !== "ENOENT") {
          console.error(err);
        }
      }
    }

    // Update fields
    if (bio !== undefined) {
      user.bio = bio;
    }

    if (city !== undefined) {
      user.city = city;
    }

    if (newImagePath) {
      user.profileImage = newImagePath;
    }

    // Save changes
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        bio: user.bio,
        city: user.city,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateTeachSkills = async (req, res) => {
  try {
    const userId = req.user.userId; // jwt send id
    const { teachSkills } = req.body; // get arrey of skills
    const user = await User.findById(userId); //get the userid

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }
    user.teachSkills = teachSkills;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        bio: user.bio,
        city: user.city,
        profileImage: user.profileImage,
        teachSkills: user.teachSkills,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const updateLearnSkills = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { learnSkills } = req.body;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }
    user.learnSkills = learnSkills;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        bio: user.bio,
        city: user.city,
        profileImage: user.profileImage,
        teachSkills: user.teachSkills,
        learnSkills: user.learnSkills,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const updateExperienceLevel = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { experienceLevel } = req.body;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    user.experienceLevel = experienceLevel;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        bio: user.bio,
        city: user.city,
        profileImage: user.profileImage,
        teachSkills: user.teachSkills,
        learnSkills: user.learnSkills,
        experienceLevel: user.experienceLevel,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const completeOnboarding = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (!user.onboardingCompleted) {
      user.onboardingCompleted = true;
      await user.save();
      return res.status(200).json({
        success: true,
        message: "Onboarding completed successfully.",
        user,
      });
    } else {
      console.log("on Boarding is completed");
      return res.status(200).json({
        success: true,
        message: "Onboarding already completed.",
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const deleteOwnAccount = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Delete all skill requests related to the user
    await SkillRequest.deleteMany({
      $or: [{ sender: userId }, { receiver: userId }],
    });

    // Delete user
    await User.findByIdAndDelete(userId);

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully.",
    });
  } catch (error) {
    console.log("Delete Account Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const updateSettingsProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { fullName, phone, city, bio } = req.body;

    const newImagePath = req.file ? req.file.path : null;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Delete old profile image if new image uploaded
    if (newImagePath && user.profileImage) {
      try {
        await fs.unlink(path.resolve(user.profileImage));
      } catch (err) {
        if (err.code !== "ENOENT") {
          console.error(err);
        }
      }
    }

    // Update fields
    if (fullName !== undefined) {
      user.fullName = fullName;
    }

    if (phone !== undefined) {
      user.phone = phone;
    }

    if (city !== undefined) {
      user.city = city;
    }

    if (bio !== undefined) {
      user.bio = bio;
    }

    if (newImagePath) {
      user.profileImage = newImagePath;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        city: user.city,
        bio: user.bio,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    console.error("Update Settings Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const addTeachSkill = async (req, res) => {
  try {
    const { skill } = req.body;

    if (!skill || !skill.trim()) {
      return res.status(400).json({
        success: false,
        message: "Skill is required",
      });
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const formattedSkill = skill.trim().toLowerCase();

    // Prevent duplicate skills
    if (user.teachSkills.includes(formattedSkill)) {
      return res.status(400).json({
        success: false,
        message: "Skill already exists",
      });
    }

    user.teachSkills.push(formattedSkill);

    await user.save();

    res.status(200).json({
      success: true,
      message: "Skill added successfully",
      teachSkills: user.teachSkills,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  updateProfile,
  updateTeachSkills,
  updateLearnSkills,
  updateExperienceLevel,
  completeOnboarding,
  deleteOwnAccount,
  updateSettingsProfile,
  addTeachSkill,
};
