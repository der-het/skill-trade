const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest");

const getDashboardStatistics = async (req, res) => {
  try {
    const userId = req.user.userId;

    const currentUser = await User.findById(userId);

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const sentRequests = await SkillRequest.countDocuments({
      sender: userId,
    });

    const receivedRequests = await SkillRequest.countDocuments({
      receiver: userId,
    });

    const acceptedRequests = await SkillRequest.countDocuments({
      $or: [
        { sender: userId, status: "Accepted" },
        { receiver: userId, status: "Accepted" },
      ],
    });

    const completedExchanges = await SkillRequest.countDocuments({
      $or: [
        { sender: userId, status: "Completed" },
        { receiver: userId, status: "Completed" },
      ],
    });

    return res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully.",
      data: {
        favorites: currentUser.favorites.length,
        sentRequests,
        receivedRequests,
        acceptedRequests,
        completedExchanges,
      },
    });
  } catch (error) {
    console.log("Dashboard Statistics Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getDashboardStatistics,
};
