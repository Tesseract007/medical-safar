const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
    },
    homeState: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST", "EWS"],
    },
    targetBranch: {
      type: String,
      enum: ["MBBS", "BDS", "BAMS"],
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
    tier: {
      type: String,
      enum: ["Free", "White Coat"],
      default: "Free",
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    latestNeetScore: {
      type: Number,
    },
    predictedRank: {
      type: Number,
    },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },
    shortlist: [
      {
        collegeId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "College",
          required: true,
        },
        order: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
