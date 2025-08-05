const express = require("express");
const router = express.Router();
const Vulnerability = require("../models/Vulnerability");
const verifyToken = require("../middleware/authMiddleware");

// Get all vulnerabilities
router.get("/", verifyToken, async (req, res) => {
  const data = await Vulnerability.find().sort({ createdAt: -1 });
  res.json(data);
});

// Upload vulnerability (mock / manual entry for now)
router.post("/", verifyToken, async (req, res) => {
  const { cveId, description, severity, publishedDate, asset } = req.body;
  const newVuln = new Vulnerability({ cveId, description, severity, publishedDate, asset });
  await newVuln.save();
  res.json(newVuln);
});

module.exports = router;
