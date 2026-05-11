const mongoose = require('mongoose');
module.exports = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin','editor'], default: 'editor' },
  otp: String, otpExpires: Date
}, { timestamps: true }));
