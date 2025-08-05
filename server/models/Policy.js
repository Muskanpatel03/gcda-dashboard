const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
  title: String,
  status: String,
  pdf: String, // Just the filename
});

module.exports = mongoose.model('Policy', policySchema);
