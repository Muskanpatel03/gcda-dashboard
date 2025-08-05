const mongoose = require("mongoose");

const ThreatSchema = new mongoose.Schema({
  deviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Device" },
  type: String,
  severity: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Threat", ThreatSchema);
