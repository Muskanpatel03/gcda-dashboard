const express = require('express');
const router = express.Router();
const AuditLog = require('../models/AuditLog');
const logAudit = require('../utils/logAudit'); // For future use if needed

// @desc   Get all audit logs
// @route  GET /api/audit
// @access Admin only (you can later add role-based middleware)
router.get('/', async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ timestamp: -1 }); // newest first
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// @desc   Create a new audit log (Manual use, or testing)
// @route  POST /api/audit
// @access Admin or system use
router.post('/', async (req, res) => {
  const { user, role, action, module } = req.body;

  if (!user || !action || !module) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const newLog = new AuditLog({
      user,
      role: role || 'Unknown',
      action,
      module,
    });

    await newLog.save();
    res.status(201).json(newLog);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create audit log', error });
  }
});

module.exports = router;
