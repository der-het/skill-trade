const express = require("express");
const User = require("../model/User");
const getAllUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { search, city, experienceLevel, teachSkills, learnSkills } =
      req.query;
    const query = {
      _id: { $ne: userId },
      onboardingCompleted: true,
    };
    if (search) {
      query.$or = [
        {
          fullName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          teachSkills: {
            $regex: search,
            $options: "i",
          },
        },
        {
          learnSkills: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Filter by city
    if (city) {
      query.city = city;
    }

    // Filter by experience level
    if (experienceLevel) {
      query.experienceLevel = experienceLevel;
    }

    if (teachSkills) {
      query.teachSkills = teachSkills;
    }

    if (learnSkills) {
      query.learnSkills = learnSkills;
    }
    const users = await User.find(query).select(
      "_id fullName profileImage city bio teachSkills learnSkills experienceLevel",
    );

    res.status(200).json({
      success: true,
      count: users.length,
      message: "users found ",
      data: users,
    });
  } catch (error) {
    console.log("Get All Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select(
      "_id fullName profileImage city bio teachSkills learnSkills experienceLevel",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully.",
      data: user,
    });
  } catch (error) {
    console.log("Get User Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const addFavoriteUser = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { id } = req.params;

    // Prevent adding yourself
    if (currentUserId === id) {
      return res.status(400).json({
        success: false,
        message: "You cannot add yourself to favorites.",
      });
    }

    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "Current user not found.",
      });
    }

    const targetUser = await User.findById(id);

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Already in favorites
    if (currentUser.favorites.includes(id)) {
      return res.status(400).json({
        success: false,
        message: "User already added to favorites.",
      });
    }

    currentUser.favorites.push(id);

    await currentUser.save();

    return res.status(200).json({
      success: true,
      message: "User added to favorites successfully.",
    });
  } catch (error) {
    console.log("Add Favorite User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const removeFavoriteUser = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { id } = req.params;

    const currentUser = await User.findById(currentUserId);

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "Current user not found.",
      });
    }

    const targetUser = await User.findById(id);

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (!currentUser.favorites.includes(id)) {
      return res.status(400).json({
        success: false,
        message: "User is not in favorites.",
      });
    }

    currentUser.favorites.pull(id);

    await currentUser.save();

    return res.status(200).json({
      success: true,
      message: "User removed from favorites successfully.",
    });
  } catch (error) {
    console.log("Remove Favorite User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getFavoriteUsers = async (req, res) => {
  try {
    const currentUserId = req.user.userId;

    const currentUser = await User.findById(currentUserId).populate({
      path: "favorites",
      select:
        "_id fullName profileImage city bio teachSkills learnSkills experienceLevel",
    });

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "Current user not found.",
      });
    }

    return res.status(200).json({
      success: true,
      count: currentUser.favorites.length,
      message: "Favorite users fetched successfully.",
      data: currentUser.favorites,
    });
  } catch (error) {
    console.log("Get Favorite Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getAllUser,
  getUserProfile,
  addFavoriteUser,
  removeFavoriteUser,
  getFavoriteUsers,
};
