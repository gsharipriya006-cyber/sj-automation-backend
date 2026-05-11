const mongoose = require('mongoose');
module.exports = mongoose.model('Career', new mongoose.Schema({
  position: String, name: String, email: String, phone: String,
  experience: String, message: String, resumeUrl: String
}, { timestamps: true }));
