const mongoose = require("mongoose");

const DeviceSchema = new mongoose.Schema({
  hostname: String,
  ip: String,
  status: { type: String, enum: ["Healthy", "Compromised", "Unknown"], default: "Unknown" },
  lastSeen: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Device", DeviceSchema);
