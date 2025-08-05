const express = require("express");
const router = express.Router();
const Device = require("../models/Device");
const Threat = require("../models/Threat");
const verifyToken = require("../middleware/authMiddleware");

// Get all devices
router.get("/devices", verifyToken, async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
});

// Add mock device
router.post("/devices", async (req, res) => {
  const { hostname, ip, status } = req.body;
  const device = new Device({ hostname, ip, status });
  await device.save();
  res.json(device);
});

// Get threats
router.get("/threats", verifyToken, async (req, res) => {
  const threats = await Threat.find().populate("deviceId");
  res.json(threats);
});

// Add mock threat
router.post("/threats", async (req, res) => {
  const { deviceId, type, severity } = req.body;
  const threat = new Threat({ deviceId, type, severity });
  await threat.save();
  res.json(threat);
});

module.exports = router;
