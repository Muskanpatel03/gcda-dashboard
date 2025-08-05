// server/models/AuditLog.js
const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  user: String,
  role: String,
  module: String,
  action: String,
  timestamp: {
    type: Date,
    default: Date.now
  },
  ipAddress: String,
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
