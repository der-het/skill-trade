const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs/promises");
const path = require("path");
const dotenv = require("dotenv").config();

const registerUser = async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;

    // user is already exists ot not
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      if (existingUser.phone === phone) {
        return res.status(400).json({
          message: "Phone number already exists",
        });
      }
    }
    // make  the password unreadable the admin can not see the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({
      fullName,
      email,
      phone,
      password: hashedPassword,
    });

    // Save the user to the database
    await newUser.save();

    // Generate a JWT token
    const token = jwt.sign(
      { userId: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    res
      .status(201)
      .json({ success: true, message: "User registered successfully", token });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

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

module.exports = {
  registerUser,
  updateProfile,
};
