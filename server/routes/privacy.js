const express = require("express");
const router = express.Router();
const PrivacyRequest = require("../models/PrivacyRequest");
const verifyToken = require("../middleware/authMiddleware");

// GET all requests
router.get("/", verifyToken, async (req, res) => {
  const requests = await PrivacyRequest.find().sort({ submittedAt: -1 });
  res.json(requests);
});

// Submit a new request
router.post("/", async (req, res) => {
  const { name, email, type, notes } = req.body;
  const request = new PrivacyRequest({ name, email, type, notes });
  await request.save();
  res.json(request);
});

// Update status
router.put("/:id", verifyToken, async (req, res) => {
  const { status } = req.body;
  const updated = await PrivacyRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(updated);
});

module.exports = router;
