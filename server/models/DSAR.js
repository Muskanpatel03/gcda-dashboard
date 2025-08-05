const mongoose = require("mongoose");

const DSARSchema = new mongoose.Schema(
  {
    user: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
    assignedTo: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DSAR", DSARSchema);
