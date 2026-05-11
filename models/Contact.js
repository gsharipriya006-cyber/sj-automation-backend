const mongoose = require('mongoose');
module.exports = mongoose.model('Contact', new mongoose.Schema({
  name: String, email: String, phone: String,
  subject: String, message: String,
  productInterest: String,
  status: { type: String, enum: ['new','read','replied'], default: 'new' }
}, { timestamps: true }));
