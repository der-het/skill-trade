const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    durationMin: {
      type: Number,
      enum: [1, 15, 30, 45, 60],
      required: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    status: {
      type: String,
      enum: ["invited", "accepted", "declined", "cancelled", "completed"],
      default: "invited",
    },
  },
  { timestamps: true },
);

sessionSchema.index({ sender: 1, scheduledAt: -1 });
sessionSchema.index({ receiver: 1, scheduledAt: -1 });

module.exports = mongoose.model("Session", sessionSchema);
