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
      query.fullName = {
        $regex: search,
        $options: "i",
      };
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

module.exports = { getAllUser, getUserProfile };
