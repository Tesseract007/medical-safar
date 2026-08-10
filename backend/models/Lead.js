const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, index: true },
    verified: { type: Boolean, default: false },
    consent: { type: Boolean, required: true, default: false },
    source: { type: String, default: "Timed Popup Modal" },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
