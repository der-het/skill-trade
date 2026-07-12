const User = require("../model/User");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select(
      "_id fullName email phone city role onboardingCompleted experienceLevel createdAt",
    );

    return res.status(200).json({
      success: true,
      count: users.length,
      message: "Users fetched successfully.",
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

module.exports = {
  getAllUsers,
};
