const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest");

const sendSkillRequest = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, message } = req.body;

    // Can't send request to yourself
    if (senderId === receiverId) {
      return res.status(400).json({
        success: false,
        message: "You cannot send a request to yourself.",
      });
    }

    // Check receiver exists
    const receiver = await User.findById(receiverId);

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found.",
      });
    }

    // Receiver must complete onboarding
    if (!receiver.onboardingCompleted) {
      return res.status(400).json({
        success: false,
        message: "Receiver has not completed onboarding.",
      });
    }

    // Duplicate pending request
    const existingRequest = await SkillRequest.findOne({
      sender: senderId,
      receiver: receiverId,
      status: "Pending",
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: "Skill request already sent.",
      });
    }

    const skillRequest = await SkillRequest.create({
      sender: senderId,
      receiver: receiverId,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Skill request sent successfully.",
      data: skillRequest,
    });
  } catch (error) {
    console.log("Send Skill Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const cancelSkillRequest = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { id } = req.params;

    const skillRequest = await SkillRequest.findById(id);

    if (!skillRequest) {
      return res.status(404).json({
        success: false,
        message: "Skill request not found.",
      });
    }

    // Only sender can cancel
    if (skillRequest.sender.toString() !== senderId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this request.",
      });
    }

    // Only pending requests can be cancelled
    if (skillRequest.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending requests can be cancelled.",
      });
    }

    await skillRequest.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Skill request cancelled successfully.",
    });
  } catch (error) {
    console.log("Cancel Skill Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getSentRequests = async (req, res) => {
  try {
    const senderId = req.user.userId;

    const requests = await SkillRequest.find({
      sender: senderId,
    })
      .populate(
        "receiver",
        "_id fullName profileImage city teachSkills learnSkills experienceLevel",
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: requests.length,
      message: "Sent requests fetched successfully.",
      data: requests,
    });
  } catch (error) {
    console.log("Get Sent Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getReceivedRequests = async (req, res) => {
  try {
    const receiverId = req.user.userId;

    const requests = await SkillRequest.find({
      receiver: receiverId,
    })
      .populate(
        "sender",
        "_id fullName profileImage city teachSkills learnSkills experienceLevel",
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: requests.length,
      message: "Received requests fetched successfully.",
      data: requests,
    });
  } catch (error) {
    console.log("Get Received Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const acceptSkillRequest = async (req, res) => {
  try {
    const receiverId = req.user.userId;
    const { id } = req.params;

    const skillRequest = await SkillRequest.findById(id);

    if (!skillRequest) {
      return res.status(404).json({
        success: false,
        message: "Skill request not found.",
      });
    }

    // Only receiver can accept
    if (skillRequest.receiver.toString() !== receiverId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to accept this request.",
      });
    }

    // Only pending requests can be accepted
    if (skillRequest.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending requests can be accepted.",
      });
    }

    skillRequest.status = "Accepted";

    await skillRequest.save();

    return res.status(200).json({
      success: true,
      message: "Skill request accepted successfully.",
      data: skillRequest,
    });
  } catch (error) {
    console.log("Accept Skill Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  sendSkillRequest,
  cancelSkillRequest,
  getSentRequests,
  getReceivedRequests,
  acceptSkillRequest,
};
