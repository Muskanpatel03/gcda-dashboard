// server/utils/logAudit.js
const AuditLog = require('../models/AuditLog');

const logAudit = async (user, role, module, action, ipAddress = '127.0.0.1') => {
  try {
    const log = new AuditLog({
      user,
      role,
      module,
      action,
      timestamp: new Date(),
      ipAddress,
    });
    await log.save();
  } catch (error) {
    console.error("Audit log error:", error);
  }
};

module.exports = logAudit;
