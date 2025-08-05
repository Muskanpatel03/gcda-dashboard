const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  source: String,
  type: String,
  severity: String,
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Alert', alertSchema);
