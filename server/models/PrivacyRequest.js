const mongoose = require("mongoose");

const PrivacyRequestSchema = new mongoose.Schema({
  name: String,
  email: String,
  type: {
    type: String,
    enum: ["Access", "Delete", "Consent Withdraw", "Other"],
    default: "Access"
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed", "Rejected"],
    default: "Pending"
  },
  submittedAt: { type: Date, default: Date.now },
  notes: String
});

module.exports = mongoose.model("PrivacyRequest", PrivacyRequestSchema);
