const AuditLog = require('../models/AuditLog');

const logAction = async (user, module, action, role = 'Unknown') => {
  try {
    await AuditLog.create({
      user,
      role,
      module,
      action,
      timestamp: new Date(),
    });
    console.log(`Audit log saved for ${user} - ${action}`);
  } catch (err) {
    console.error('Audit logging failed:', err.message);
  }
};

module.exports = logAction;
