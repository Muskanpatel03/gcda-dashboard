const express = require("express");
const PDFDocument = require("pdfkit");
const Threat = require("../models/Threat");
const Alert = require("../models/Alert");
const AuditLog = require("../models/AuditLog");
const DsarRequest = require("../models/DsarRequest");

const router = express.Router();

// @route GET /api/report/download
router.get("/download", async (req, res) => {
  try {
    const threats = await Threat.find();
    const alerts = await Alert.find();
    const audits = await AuditLog.find();
    const dsars = await DsarRequest.find();

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=gcda-report.pdf");

    doc.pipe(res);

    doc.fontSize(20).text("GCDA Final Report", { align: "center" });
    doc.moveDown();

    doc.fontSize(14).text("🛡️ Threats", { underline: true });
    threats.forEach((t) =>
      doc.text(`${t.deviceId} | ${t.type} | ${t.severity}`)
    );
    doc.moveDown();

    doc.text("🚨 Alerts", { underline: true });
    alerts.forEach((a) => doc.text(`${a.source} | ${a.message}`));
    doc.moveDown();

    doc.text("📋 Audit Logs", { underline: true });
    audits.forEach((log) =>
      doc.text(`${log.action} by ${log.user} at ${log.timestamp}`)
    );
    doc.moveDown();

    doc.text("🔐 DSAR Requests", { underline: true });
    dsars.forEach((d) =>
      doc.text(`${d.name} | ${d.email} | ${d.type}`)
    );

    doc.end();
  } catch (err) {
    res.status(500).json({ msg: "Report generation failed", error: err.message });
  }
});

module.exports = router;
