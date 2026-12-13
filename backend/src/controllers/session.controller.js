const Session = require("../model/Session");
const User = require("../model/User");
const mongoose = require("mongoose");

// POST /api/sessions
const createSession = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, title, scheduledAt, durationMin, note } = req.body;

    if (!receiverId || !title || !scheduledAt || !durationMin) {
      return res.status(400).json({
        success: false,
        message: "receiverId, title, scheduledAt and durationMin are required.",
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
        message: "You cannot schedule a session with yourself.",
      });
    }

    const receiver = await User.findById(receiverId).select("_id");
    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found.",
      });
    }

    const start = new Date(scheduledAt);
    if (isNaN(start.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid date/time.",
      });
    }

    if (start.getTime() < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "Scheduled time must be in the future.",
      });
    }

    if (![1, 15, 30, 45, 60].includes(Number(durationMin))) {
      return res.status(400).json({
        success: false,
        message: "Duration must be 15, 30, 45 or 60 minutes.",
      });
    }

    // Overlap check (sender side)
    const end = new Date(start.getTime() + Number(durationMin) * 60000);
    const overlapping = await Session.findOne({
      status: { $in: ["invited", "accepted"] },
      $or: [{ sender: senderId }, { receiver: senderId }],
      $and: [
        { scheduledAt: { $lt: end } },
        {
          $expr: {
            $gt: [
              {
                $add: ["$scheduledAt", { $multiply: ["$durationMin", 60000] }],
              },
              start,
            ],
          },
        },
      ],
    });

    if (overlapping) {
      return res.status(409).json({
        success: false,
        message: "You already have another session at that time.",
      });
    }

    const session = await Session.create({
      sender: senderId,
      receiver: receiverId,
      title: title.trim(),
      scheduledAt: start,
      durationMin: Number(durationMin),
      note: note ? note.trim() : "",
    });

    const populated = await session.populate([
      { path: "sender", select: "_id fullName profileImage" },
      { path: "receiver", select: "_id fullName profileImage" },
    ]);

    return res.status(201).json({
      success: true,
      message: "Session invitation sent successfully.",
      data: populated,
    });
  } catch (error) {
    console.log("Create Session Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// GET /api/sessions
const getMySessions = async (req, res) => {
  try {
    const userId = req.user.userId;

    const sessions = await Session.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .populate("sender", "_id fullName profileImage")
      .populate("receiver", "_id fullName profileImage")
      .sort({ scheduledAt: 1 });

    const now = new Date();

    const invitations = sessions.filter(
      (s) => s.status === "invited" && s.receiver._id.toString() === userId,
    );

    const upcoming = sessions.filter(
      (s) => s.status === "accepted" && new Date(s.scheduledAt) >= now,
    );

    const history = sessions.filter(
      (s) =>
        ["completed", "declined", "cancelled"].includes(s.status) ||
        (s.status === "accepted" && new Date(s.scheduledAt) < now),
    );

    return res.status(200).json({
      success: true,
      message: "Sessions fetched successfully.",
      data: { invitations, upcoming, history },
    });
  } catch (error) {
    console.log("Get My Sessions Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// PATCH /api/sessions/:id/accept
const acceptSession = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const session = await Session.findById(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found.",
      });
    }

    if (session.receiver.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Only the invited user can accept this session.",
      });
    }

    if (session.status !== "invited") {
      return res.status(400).json({
        success: false,
        message: "Only pending invitations can be accepted.",
      });
    }

    session.status = "accepted";
    await session.save();

    return res.status(200).json({
      success: true,
      message: "Session accepted.",
      data: session,
    });
  } catch (error) {
    console.log("Accept Session Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// PATCH /api/sessions/:id/decline
const declineSession = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const session = await Session.findById(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found.",
      });
    }

    if (session.receiver.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Only the invited user can decline this session.",
      });
    }

    if (session.status !== "invited") {
      return res.status(400).json({
        success: false,
        message: "Only pending invitations can be declined.",
      });
    }

    session.status = "declined";
    await session.save();

    return res.status(200).json({
      success: true,
      message: "Session declined.",
      data: session,
    });
  } catch (error) {
    console.log("Decline Session Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// DELETE /api/sessions/:id
const cancelSession = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const session = await Session.findById(id);
    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found.",
      });
    }

    if (
      session.sender.toString() !== userId &&
      session.receiver.toString() !== userId
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this session.",
      });
    }

    if (["completed", "cancelled", "declined"].includes(session.status)) {
      return res.status(400).json({
        success: false,
        message: "This session can no longer be cancelled.",
      });
    }

    session.status = "cancelled";
    await session.save();

    return res.status(200).json({
      success: true,
      message: "Session cancelled.",
      data: session,
    });
  } catch (error) {
    console.log("Cancel Session Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const completeSession = async (req, res) => {
  try {
    const { id } = req.params;
    const session = await Session.findById(id);

    if (session) {
      session.status = "completed";
      await session.save();
    }
    return res
      .status(200)
      .json({ success: true, message: "Session completed" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  createSession,
  getMySessions,
  acceptSession,
  declineSession,
  cancelSession,
  completeSession,
};
