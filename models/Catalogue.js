const mongoose = require('mongoose');
module.exports = mongoose.model('Catalogue', new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: { type: String, enum: ['image','video','pdf'], default: 'image' },
  fileUrl: { type: String, required: true },
  thumbnail: String
}, { timestamps: true }));
