const AuditLog = require("../models/AuditLog");

/**
 * Logs an admin/analyst action to the AuditLogs collection.
 * 
 * @param {Object} params
 * @param {string} params.user - Name or email of the user performing the action
 * @param {string} params.role - Role of the user (Admin, Analyst)
 * @param {string} params.module - Affected module (e.g. 'DSAR Management')
 * @param {string} params.action - Description of the action (e.g. 'Created user XYZ')
 * @param {string} [params.details] - Optional: any extra context
 */
const logAction = async ({ user, role, module, action, details = "" }) => {
  try {
    const log = new AuditLog({ user, role, module, action, details });
    await log.save();
  } catch (err) {
    console.error("Failed to save audit log:", err.message);
  }
};

module.exports = logAction;
