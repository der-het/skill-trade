const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest");

const sendSkillRequest = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, teachSkill, learnSkill, message = "" } = req.body;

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
      teachSkill,
      learnSkill,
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
    console.log("Logged in User:", receiverId);
    console.log("Received Requests:", requests);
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

const rejectSkillRequest = async (req, res) => {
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

    // Only receiver can reject
    if (skillRequest.receiver.toString() !== receiverId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to reject this request.",
      });
    }

    // Only pending requests can be rejected
    if (skillRequest.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending requests can be rejected.",
      });
    }

    skillRequest.status = "Rejected";

    await skillRequest.save();

    return res.status(200).json({
      success: true,
      message: "Skill request rejected successfully.",
      data: skillRequest,
    });
  } catch (error) {
    console.log("Reject Skill Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const completeSkillExchange = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const skillRequest = await SkillRequest.findById(id);

    if (!skillRequest) {
      return res.status(404).json({
        success: false,
        message: "Skill request not found.",
      });
    }

    // Only sender or receiver can complete
    if (
      skillRequest.sender.toString() !== userId &&
      skillRequest.receiver.toString() !== userId
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to complete this exchange.",
      });
    }

    // Only accepted requests can be completed
    if (skillRequest.status !== "Accepted") {
      return res.status(400).json({
        success: false,
        message: "Only accepted requests can be completed.",
      });
    }

    skillRequest.status = "Completed";

    await skillRequest.save();

    return res.status(200).json({
      success: true,
      message: "Skill exchange completed successfully.",
      data: skillRequest,
    });
  } catch (error) {
    console.log("Complete Skill Exchange Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getContactDetails = async (req, res) => {
  try {
    const currentUserId = req.user.userId;
    const { id } = req.params;

    const skillRequest = await SkillRequest.findById(id)
      .populate("sender", "fullName phone")
      .populate("receiver", "fullName phone teachSkills learnSkills");

    if (!skillRequest) {
      return res.status(404).json({
        success: false,
        message: "Skill request not found.",
      });
    }

    // Only sender or receiver can access
    if (
      skillRequest.sender._id.toString() !== currentUserId &&
      skillRequest.receiver._id.toString() !== currentUserId
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to access this contact.",
      });
    }

    // Request must be accepted or completed
    if (
      skillRequest.status !== "Accepted" &&
      skillRequest.status !== "Completed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Contact details are available only after the request is accepted.",
      });
    }

    // Determine the other user
    const otherUser =
      skillRequest.sender._id.toString() === currentUserId
        ? skillRequest.receiver
        : skillRequest.sender;

    const currentUser =
      skillRequest.sender._id.toString() === currentUserId
        ? skillRequest.sender
        : skillRequest.receiver;

    // Temporary message
    const message = `👋 Hi ${otherUser.fullName}!

Our SkillTrade request has been accepted. 🎉

I'm excited to start our skill exchange.

📚 I'll teach: ${skillRequest.teachSkill}
🎯 I'd like to learn: ${skillRequest.learnSkill}

Let me know when you're free so we can schedule our first session.

Looking forward to learning together! 🚀

— Sent via SkillTrade ❤️`;

    const whatsappLink = `https://wa.me/91${otherUser.phone}?text=${encodeURIComponent(
      message,
    )}`;

    return res.status(200).json({
      success: true,
      message: "Contact details fetched successfully.",
      data: {
        fullName: otherUser.fullName,
        phone: otherUser.phone,
        whatsappLink,
      },
    });
  } catch (error) {
    console.log("Get Contact Details Error:", error);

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
  rejectSkillRequest,
  completeSkillExchange,
  getContactDetails,
};
