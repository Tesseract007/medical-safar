const mongoose = require("mongoose");

const CutoffSchema = new mongoose.Schema(
  {
    collegeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["General", "OBC", "SC", "ST", "EWS", "General-PH", "OBC-PH", "SC-PH", "ST-PH"],
    },
    quota: {
      type: String,
      required: true,
      enum: ["AIQ", "State", "Management", "NRI"],
    },
    round: {
      type: Number,
      required: true,
    },
    closingRank: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cutoff", CutoffSchema);
