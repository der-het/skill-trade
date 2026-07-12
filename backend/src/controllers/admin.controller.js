const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest");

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

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Prevent deleting another admin
    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin account cannot be deleted.",
      });
    }

    // Remove user from everyone's favorites
    await User.updateMany(
      {
        favorites: id,
      },
      {
        $pull: {
          favorites: id,
        },
      },
    );

    // Delete all requests
    await SkillRequest.deleteMany({
      $or: [{ sender: id }, { receiver: id }],
    });

    // Delete user
    await User.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.log("Delete User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getDashboardStatistics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user",
    });

    const totalAdmins = await User.countDocuments({
      role: "admin",
    });

    const completedOnboarding = await User.countDocuments({
      onboardingCompleted: true,
    });

    const pendingOnboarding = await User.countDocuments({
      onboardingCompleted: false,
    });

    const totalSkillRequests = await SkillRequest.countDocuments();

    const pendingRequests = await SkillRequest.countDocuments({
      status: "Pending",
    });

    const acceptedRequests = await SkillRequest.countDocuments({
      status: "Accepted",
    });

    const rejectedRequests = await SkillRequest.countDocuments({
      status: "Rejected",
    });

    const completedExchanges = await SkillRequest.countDocuments({
      status: "Completed",
    });

    return res.status(200).json({
      success: true,
      message: "Admin dashboard statistics fetched successfully.",
      data: {
        totalUsers,
        totalAdmins,
        completedOnboarding,
        pendingOnboarding,
        totalSkillRequests,
        pendingRequests,
        acceptedRequests,
        rejectedRequests,
        completedExchanges,
      },
    });
  } catch (error) {
    console.log("Admin Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  getDashboardStatistics,
};
