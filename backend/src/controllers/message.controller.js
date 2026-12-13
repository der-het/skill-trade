const Message = require("../model/Message");
const User = require("../model/User");
const SkillRequest = require("../model/SkillRequest"); // Added for accepted requests
const mongoose = require("mongoose");

const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, text } = req.body;

    if (!receiverId || !text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Receiver ID and message text are required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid receiver ID.",
      });
    }

    if (senderId === receiverId) {
      return res.status(400).json({
        success: false,
        message: "You cannot send a message to yourself.",
      });
    }

    const receiver = await User.findById(receiverId).select("_id");

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found.",
      });
    }

    const message = await Message.create({
      sender: senderId,
      receiver: receiverId,
      text: text.trim(),
    });

    const populated = await message.populate([
      { path: "sender", select: "_id fullName profileImage" },
      { path: "receiver", select: "_id fullName profileImage" },
    ]);

    // Emit Socket.io event to receiver
    const io = req.app.get("io");
    if (io) {
      io.to(receiverId).emit("newMessage", populated);
    }

    return res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      data: populated,
    });
  } catch (error) {
    console.log("Send Message Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { userId: partnerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(partnerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const partner = await User.findById(partnerId).select(
      "_id fullName profileImage",
    );

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: partnerId },
        { sender: partnerId, receiver: userId },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("sender", "_id fullName profileImage")
      .populate("receiver", "_id fullName profileImage");

    return res.status(200).json({
      success: true,
      message: "Chat history fetched successfully.",
      data: {
        partner,
        messages,
      },
    });
  } catch (error) {
    console.log("Get Chat History Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // 1. Get users you have actually messaged
    const messageConversations = await Message.aggregate([
      {
        $match: {
          $or: [{ sender: userObjectId }, { receiver: userObjectId }],
        },
      },
      {
        $addFields: {
          partner: {
            $cond: [{ $eq: ["$sender", userObjectId] }, "$receiver", "$sender"],
          },
          isUnreadForMe: {
            $and: [
              { $eq: ["$receiver", userObjectId] },
              { $eq: ["$readAt", null] },
            ],
          },
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$partner",
          lastMessage: { $first: "$text" },
          lastMessageAt: { $first: "$createdAt" },
          lastSender: { $first: "$sender" },
          unreadCount: { $sum: { $cond: ["$isUnreadForMe", 1, 0] } },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "partner",
        },
      },
      { $unwind: "$partner" },
      {
        $project: {
          _id: 0,
          partner: {
            _id: "$partner._id",
            fullName: "$partner.fullName",
            profileImage: "$partner.profileImage",
          },
          lastMessage: 1,
          lastMessageAt: 1,
          lastSender: 1,
          unreadCount: 1,
        },
      },
    ]);

    // 2. Get accepted/completed skill requests
    const acceptedRequests = await SkillRequest.find({
      $or: [{ sender: userId }, { receiver: userId }],
      status: { $in: ["Accepted", "Completed"] },
    })
      .populate("sender", "_id fullName profileImage")
      .populate("receiver", "_id fullName profileImage");

    // 3. Merge them together using a Map to prevent duplicates
    const conversationsMap = new Map();

    // Add existing message threads first
    messageConversations.forEach((conv) => {
      conversationsMap.set(conv.partner._id.toString(), conv);
    });

    // Add accepted requests (if they don't have a message thread yet)
    acceptedRequests.forEach((reqDoc) => {
      const partner =
        reqDoc.sender._id.toString() === userId
          ? reqDoc.receiver
          : reqDoc.sender;

      if (partner && !conversationsMap.has(partner._id.toString())) {
        conversationsMap.set(partner._id.toString(), {
          partner: {
            _id: partner._id,
            fullName: partner.fullName,
            profileImage: partner.profileImage,
          },
          lastMessage: "Tap to start chatting! 👋",
          lastMessageAt: reqDoc.updatedAt,
          lastSender: reqDoc.receiver._id, // placeholder
          unreadCount: 0,
        });
      }
    });

    // Convert back to array and sort by time
    const finalConversations = Array.from(conversationsMap.values()).sort(
      (a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt),
    );

    return res.status(200).json({
      success: true,
      count: finalConversations.length,
      message: "Conversations fetched successfully.",
      data: finalConversations,
    });
  } catch (error) {
    console.log("Get Conversations Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  sendMessage,
  getChatHistory,
  getConversations,
};
