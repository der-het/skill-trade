const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select(
      "_id fullName email phone city role onboardingCompleted experienceLevel createdAt profileImage",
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

const getAllUsersByCat = async (req, res) => {
  try {
    const { search, role, experienceLevel, onboardingCompleted, city } =
      req.query;

    const filter = {};

    // Search
    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }

    // Role
    if (role) {
      filter.role = role;
    }

    // Experience
    if (experienceLevel) {
      filter.experienceLevel = experienceLevel;
    }

    // Onboarding
    if (onboardingCompleted !== undefined && onboardingCompleted !== "") {
      filter.onboardingCompleted = onboardingCompleted === "true";
    }

    // City
    if (city) {
      filter.city = {
        $regex: city,
        $options: "i",
      };
    }

    const users = await User.find(filter)
      .select(
        "_id fullName email phone city role experienceLevel onboardingCompleted profileImage createdAt",
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Get Users Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch users.",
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

const getWeeklyRegistrations = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();

    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const users = await User.find({
      createdAt: {
        $gte: sevenDaysAgo,
      },
    }).select("createdAt");

    const registrations = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();

      date.setDate(date.getDate() - i);

      registrations.push({
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        date: date.toDateString(),
        count: 0,
      });
    }

    users.forEach((user) => {
      const userDate = new Date(user.createdAt).toDateString();

      const day = registrations.find((item) => item.date === userDate);

      if (day) {
        day.count++;
      }
    });

    const chartData = registrations.map(({ day, count }) => ({
      day,
      count,
    }));

    return res.status(200).json({
      success: true,
      data: chartData,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getRecentActivities = async (req, res) => {
  try {
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("fullName createdAt");

    const recentRequests = await SkillRequest.find()
      .populate("sender", "fullName")
      .populate("receiver", "fullName")
      .sort({ createdAt: -1 })
      .limit(5);

    const activities = [];

    // User registrations
    recentUsers.forEach((user) => {
      activities.push({
        type: "register",
        icon: "👤",
        title: user.fullName,
        description: "Registered a new account",
        createdAt: user.createdAt,
      });
    });

    // Skill requests
    recentRequests.forEach((request) => {
      let description = "";

      switch (request.status) {
        case "Pending":
          description = "Sent a skill request";
          break;

        case "Accepted":
          description = "Accepted a skill request";
          break;

        case "Completed":
          description = "Completed a skill exchange";
          break;

        default:
          description = "Updated a skill request";
      }

      activities.push({
        type: request.status.toLowerCase(),
        icon:
          request.status === "Pending"
            ? "📩"
            : request.status === "Accepted"
              ? "🤝"
              : "🎯",
        title: request.sender?.fullName || "Unknown User",
        description,
        createdAt: request.createdAt,
      });
    });

    activities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({
      success: true,
      data: activities.slice(0, 4),
    });
  } catch (error) {
    console.error("Recent Activities Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  getDashboardStatistics,
  getAllUsersByCat,
  getWeeklyRegistrations,
  getRecentActivities,
};
